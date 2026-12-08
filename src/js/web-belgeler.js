/* ============================================================
   Tarayıcı (web) sürümü için belge indirme — Electron'daki
   electron/main.js'nin export:* IPC handler'larının tarayıcıda
   çalışan karşılığı. Aynı mantık, aynı hücre/satır eşlemeleri —
   sadece dosya diyaloğu yerine normal tarayıcı indirmesi, Node
   fs yerine fetch() kullanılıyor. views.js, belgeAraci() ile
   Electron'dayken window.desktop'ı, web'deyken window.webBelgeler'i
   seçip aynı isimli metotları çağırıyor.
   ============================================================ */

function belgeAraci() {
  if (window.desktop && window.desktop.isElectron) return window.desktop;
  if (window.webBelgeler) return window.webBelgeler;
  return null;
}

function webDosyaIndir(blob, dosyaAdi) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = dosyaAdi;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return dosyaAdi;
}

async function webSablonYukle(dosyaAdi) {
  const resp = await fetch("templates/" + dosyaAdi);
  if (!resp.ok) throw new Error("Şablon dosyası bulunamadı: " + dosyaAdi);
  return await resp.arrayBuffer();
}

/* ---- Genel Excel (XLSX / SheetJS ile) ---- */
async function webExportExcel(defaultName, sheets) {
  if (typeof XLSX === "undefined") { alert("Excel kütüphanesi yüklenemedi — internet bağlantını kontrol et."); return null; }
  const wb = XLSX.utils.book_new();
  sheets.forEach((sheet, i) => {
    const ws = XLSX.utils.aoa_to_sheet(sheet.rows);
    if (sheet.colWidths) ws["!cols"] = sheet.colWidths.map(wch => ({ wch }));
    const name = (sheet.name || ("Sayfa" + (i + 1))).slice(0, 31).replace(/[\\/*?:[\]]/g, " ");
    XLSX.utils.book_append_sheet(wb, ws, name || ("Sayfa" + (i + 1)));
  });
  const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  webDosyaIndir(new Blob([buf], { type: "application/octet-stream" }), defaultName);
  return defaultName;
}

/* ---- Ders Programı (ExcelJS ile, stil/renk taşıyor) ---- */
async function webExportScheduleExcel(defaultName, teacherBlocks) {
  if (typeof ExcelJS === "undefined") { alert("Excel kütüphanesi yüklenemedi — internet bağlantını kontrol et."); return null; }
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Programlar");
  const dayHeaders = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"];
  const thin = { style: "thin", color: { argb: "FF999999" } };
  const borderAll = { top: thin, bottom: thin, left: thin, right: thin };
  ws.properties.defaultColWidth = 16;
  ws.getColumn(1).width = 3;
  const baseFontSize = 9;

  let r = 1;
  (teacherBlocks || []).forEach((block, bi) => {
    if (bi > 0) r += 2;
    r += 1;
    const titleCell = ws.getRow(r).getCell(2);
    titleCell.value = block.name;
    titleCell.font = { bold: true, size: 12 };
    r += 1;

    const headerRow = ws.getRow(r);
    headerRow.getCell(2).value = "Saat";
    dayHeaders.forEach((d, i) => { headerRow.getCell(3 + i).value = d; });
    for (let c = 2; c <= 7; c++) {
      const cell = headerRow.getCell(c);
      cell.font = { bold: true, size: baseFontSize };
      cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF4F6FA" } };
      cell.border = borderAll;
      cell.alignment = { vertical: "middle", horizontal: "left" };
    }
    headerRow.height = 16;
    r += 1;

    (block.rows || []).forEach(rowData => {
      const excelRow = ws.getRow(r);
      const hourCell = excelRow.getCell(2);
      hourCell.value = rowData.hour;
      hourCell.font = { size: baseFontSize };
      hourCell.alignment = { vertical: "middle", horizontal: "center" };
      hourCell.border = borderAll;
      (rowData.cells || []).forEach((cellData, i) => {
        const cell = excelRow.getCell(3 + i);
        cell.value = cellData.text || "";
        cell.alignment = { vertical: "middle", horizontal: "left", wrapText: true };
        cell.border = borderAll;
        cell.font = { size: baseFontSize, color: cellData.ink ? { argb: "FF" + cellData.ink } : undefined };
        if (cellData.bg) cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF" + cellData.bg } };
      });
      excelRow.height = 24;
      r += 1;
    });
  });

  const buf = await wb.xlsx.writeBuffer();
  webDosyaIndir(new Blob([buf], { type: "application/octet-stream" }), defaultName);
  return defaultName;
}

/* ---- Yıllık Plan (şablon tabanlı) ----
   electron/main.js'teki fillYillikPlanTakvimSayfasi/fillYillikPlanDersSayfasi
   ile birebir aynı — satır/sütun numaraları orijinal dosyadan hücre hücre
   okunarak çıkarıldı, burada değiştirilmedi. */
function webFillYillikPlanTakvimSayfasi(ws, payload) {
  const meta = payload.meta || {};
  const sinav = payload.sinav || {};
  ws.getCell("E3").value = meta.ogretimYili || "";
  ws.getCell("B7").value = sinav.d1s1 || "";
  ws.getCell("B8").value = sinav.d1s2 || "";
  ws.getCell("B9").value = sinav.d2s1 || "";
  ws.getCell("B10").value = sinav.d2s2 || "";

  const d1 = (payload.onemliGunler && payload.onemliGunler.d1) || [];
  const d2 = (payload.onemliGunler && payload.onemliGunler.d2) || [];
  const ONEMLI_GUN_SATIR_ESLESME = [
    [13, d1, 0], [14, d2, 0], [15, d1, 1], [16, d1, 3], [17, d1, 2], [18, d2, 2],
    [19, d2, 1], [20, d2, 3], [21, d1, 4], [22, d2, 4], [23, d1, 5], [24, d2, 5]
  ];
  ONEMLI_GUN_SATIR_ESLESME.forEach(([row, dizi, idx]) => {
    ws.getCell("B" + row).value = (dizi[idx] && dizi[idx].value) || "";
  });

  (payload.haftalar || []).forEach((h, i) => {
    const row = 29 + i;
    ws.getCell("B" + row).value = h.tarihAraligi || "";
    ws.getCell("C" + row).value = h.tatilMi ? "EVET" : "HAYIR";
    ws.getCell("D" + row).value = h.tatilMi ? (h.tatilAdi || "") : "";
  });
}
function webFillYillikPlanDersSayfasi(ws, payload) {
  const meta = payload.meta || {};
  ws.getCell("G4").value = ": " + (meta.ders || "");
  ws.getCell("U4").value = ": " + (meta.alanDal || "");
  ws.getCell("G5").value = ": " + (meta.dersSaati || "");
  ws.getCell("U5").value = ": " + (meta.sinif || "");

  function resetWeekRowMerges(row) {
    [[row, 4, row, 31], [row, 4, row, 11], [row, 12, row, 17], [row, 18, row, 22], [row, 23, row, 29], [row, 30, row, 31]]
      .forEach(([r1, c1, r2, c2]) => { try { ws.unMergeCells(r1, c1, r2, c2); } catch (e) {} });
  }
  (payload.haftalar || []).forEach((h, i) => {
    const row = 38 + i;
    resetWeekRowMerges(row);
    if (h.tatilMi) {
      ws.mergeCells(row, 4, row, 31);
      const cell = ws.getCell(row, 4);
      cell.value = h.tatilAdi || "TATİL";
      cell.alignment = { horizontal: "center", vertical: "center", wrapText: true };
    } else {
      ws.mergeCells(row, 4, row, 11);
      ws.getCell(row, 4).value = h.kazanimlar || "";
      ws.mergeCells(row, 12, row, 17);
      ws.getCell(row, 12).value = h.konular || "";
      ws.mergeCells(row, 18, row, 22);
      ws.getCell(row, 18).value = h.yontem || "";
      ws.mergeCells(row, 23, row, 29);
      ws.getCell(row, 23).value = h.arac || "";
      ws.mergeCells(row, 30, row, 31);
      ws.getCell(row, 30).value = h.degerlendirme || "";
    }
  });

  const IMZA_HUCRELERI = [[81, 1], [81, 12], [81, 22], [85, 1], [85, 12], [85, 22]];
  const teachers = payload.teachers || [];
  IMZA_HUCRELERI.forEach(([row, col], i) => {
    const t = teachers[i];
    ws.getCell(row, col).value = t ? t.ad : "";
    ws.getCell(row + 1, col).value = t ? t.brans : "";
    ws.getCell(row + 2, col).value = t ? t.unvan : "";
  });
  ws.getCell("A92").value = payload.mudurAdi || "";
}
/* ---- Yıllık Plan (Maarif Model — sıfırdan üretilen, şablona bağlı
   olmayan sayfa). Orijinal YILLIK_PLANLAR.xlsx şablonu sadece eski
   sistemin 19 dersine göre hazırlanmış sayfalar içeriyor; Maarif Model
   dersleri (9 alanlı ızgara + EKLER) o sayfalarda yer almadığı için
   burada aynı veriyle (extractYillikPlanForExcel) sıfırdan, ExcelJS ile
   biçimlendirilmiş bir sayfa üretiyoruz — ekrandaki/PDF'teki ile aynı
   içerik, tablo düzeni Excel'in kendi çalışma-sayfası mantığına uyarlanmış
   (imza bloğu burada sayfa-düzeni değil, sade bir liste olarak çıkar). */
async function webExportYillikPlanMaarifExcel(defaultName, payload) {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Yıllık Plan", { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 } });
  const meta = payload.meta || {};
  const sinav = payload.sinav || {};
  const og = payload.onemliGunler || { d1: [], d2: [] };
  const thin = { style: "thin", color: { argb: "FF999999" } };
  const borderAll = { top: thin, bottom: thin, left: thin, right: thin };
  const headerFill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF4F6FA" } };
  // Resmi MEB Maarif Model şablonuyla birebir aynı sütun sırası (bkz.
  // views.js'teki MAARIF_YILLIK_ALANLAR/MAARIF_HAM_ALAN_ADLARI) — Excel'de
  // ekran/PDF'teki gibi Öğrenme Çıktısı Grubu'nu tek sütunda birleştirmeye
  // gerek yok, iki ayrı alan (ogrenmeCiktilari/surecBilesenleri) iki ayrı
  // sütun olarak kalabilir. Farklılaştırma burada YOK — ayrı bir EKLER
  // bölümünde (aşağıda), sadece ünite başına bir kez.
  const MAARIF_ALANLAR = [
    ["dersSaatiNot", "Ders Saati"], ["uniteTema", "Öğrenme Birimi/Modül"], ["konu", "Konu (İçerik Çerçevesi)"],
    ["ogrenmeCiktilari", "Öğrenme Çıktısı"], ["surecBilesenleri", "Süreç Bileşenleri"],
    ["olcmeDegerlendirme", "Öğrenme Kanıtları (Ölçme Değerlendirme)"],
    ["egilimler", "Eğilimler"],
    ["sdb", "Sosyal-Duygusal Öğrenme Becerileri"], ["degerler", "Değerler"],
    ["okuryazarlik", "Okuryazarlık Becerileri"], ["beceriGrubu", "Becerilerarası İlişkiler"],
    ["belirliGunHafta", "Belirli Gün ve Haftalar"], ["uygulamaFaaliyetleri", "Uygulama Faaliyetleri/Etkinlikler"]
  ];
  const NCOLS = 1 + MAARIF_ALANLAR.length;
  const COL_WIDTHS = [14, 9, 20, 20, 24, 24, 24, 18, 20, 16, 18, 20, 18, 22];
  COL_WIDTHS.forEach((w, i) => { ws.getColumn(i + 1).width = w; });

  function cell(r, c, value, opts) {
    const cl = ws.getCell(r, c);
    cl.value = value;
    cl.font = Object.assign({ size: 10 }, (opts && opts.font) || {});
    cl.alignment = Object.assign({ vertical: "top", horizontal: "left", wrapText: true }, (opts && opts.alignment) || {});
    if (!opts || opts.border !== false) cl.border = borderAll;
    if (opts && opts.fill) cl.fill = headerFill;
    return cl;
  }
  function mergeRow(r, c1, c2) { try { ws.mergeCells(r, c1, r, c2); } catch (e) {} }

  let r = 1;
  mergeRow(r, 1, NCOLS);
  cell(r, 1, "YILLIK DERS PLANI", { font: { bold: true, size: 16 }, alignment: { horizontal: "center" }, border: false });
  r += 2;

  cell(r, 1, "EĞİTİM-ÖĞRETİM YILI", { font: { bold: true }, fill: true }); cell(r, 2, meta.ogretimYili || "-");
  cell(r, 3, "OKUL", { font: { bold: true }, fill: true }); cell(r, 4, meta.okulAdi || "-");
  cell(r, 5, "ALAN/DAL", { font: { bold: true }, fill: true }); cell(r, 6, meta.alanDal || "-");
  r += 1;
  cell(r, 1, "DERS", { font: { bold: true }, fill: true }); cell(r, 2, meta.ders || "-");
  cell(r, 3, "DERS SAATİ", { font: { bold: true }, fill: true }); cell(r, 4, meta.dersSaati || "-");
  cell(r, 5, "SINIF", { font: { bold: true }, fill: true }); cell(r, 6, meta.sinif || "-");
  r += 2;

  if (sinav.d1s1 || sinav.d1s2 || sinav.d2s1 || sinav.d2s2) {
    cell(r, 1, "1.Dönem 1.Sınav Tarihi", { font: { bold: true }, fill: true }); cell(r, 2, sinav.d1s1 || "-");
    cell(r, 3, "1.Dönem 2.Sınav Tarihi", { font: { bold: true }, fill: true }); cell(r, 4, sinav.d1s2 || "-");
    cell(r, 5, "2.Dönem 1.Sınav Tarihi", { font: { bold: true }, fill: true }); cell(r, 6, sinav.d2s1 || "-");
    cell(r, 7, "2.Dönem 2.Sınav Tarihi", { font: { bold: true }, fill: true }); cell(r, 8, sinav.d2s2 || "-");
    r += 2;
  }

  const d1 = og.d1 || [], d2 = og.d2 || [];
  if (d1.length || d2.length) {
    cell(r, 1, "1. DÖNEM ÖNEMLİ GÜN VE HAFTALAR", { font: { bold: true }, fill: true, border: false });
    cell(r, 4, "2. DÖNEM ÖNEMLİ GÜN VE HAFTALAR", { font: { bold: true }, fill: true, border: false });
    r += 1;
    const n = Math.max(d1.length, d2.length);
    for (let i = 0; i < n; i++) {
      if (d1[i]) { cell(r, 1, d1[i].label, { font: { bold: true } }); cell(r, 2, d1[i].value || "-"); }
      if (d2[i]) { cell(r, 4, d2[i].label, { font: { bold: true } }); cell(r, 5, d2[i].value || "-"); }
      r += 1;
    }
    r += 1;
  }

  cell(r, 1, "Hafta", { font: { bold: true }, fill: true });
  MAARIF_ALANLAR.forEach(([, label], i) => cell(r, 2 + i, label, { font: { bold: true }, fill: true }));
  r += 1;
  (payload.haftalar || []).forEach(h => {
    const haftaEtiketi = (h.no != null ? h.no + ". Hafta " : "") + "(" + (h.tarihAraligi || "") + ")";
    if (h.tatilMi) {
      cell(r, 1, haftaEtiketi);
      mergeRow(r, 2, NCOLS);
      cell(r, 2, h.tatilAdi || "TATİL", { alignment: { horizontal: "center", vertical: "middle" } });
    } else {
      cell(r, 1, haftaEtiketi);
      MAARIF_ALANLAR.forEach(([field], i) => cell(r, 2 + i, h[field] || ""));
    }
    r += 1;
  });
  r += 1;

  const ekler = payload.ekler || [];
  if (ekler.some(ek => ek.farklilastirma)) {
    mergeRow(r, 1, NCOLS);
    cell(r, 1, "EKLER — FARKLILAŞTIRMA", { font: { bold: true, size: 12 }, border: false });
    r += 1;
    ekler.forEach((ek, i) => {
      if (!ek.farklilastirma) return;
      mergeRow(r, 1, NCOLS);
      cell(r, 1, `EK ${i + 1} · ${(ek.tema || "").replace(/\n/g, " ")}`, { font: { bold: true }, border: false });
      r += 1;
      mergeRow(r, 1, NCOLS);
      cell(r, 1, "Ait olduğu hafta(lar): " + (ek.tarihler || []).join(" · "), { border: false });
      r += 1;
      mergeRow(r, 1, NCOLS);
      cell(r, 1, ek.farklilastirma || "");
      ws.getRow(r).height = 60;
      r += 2;
    });
  }

  if (payload.okulTemelliPlanlama) {
    mergeRow(r, 1, NCOLS);
    cell(r, 1, "Okul Temelli Planlama", { font: { bold: true, size: 12 }, border: false });
    r += 1;
    mergeRow(r, 1, NCOLS);
    cell(r, 1, payload.okulTemelliPlanlama);
    ws.getRow(r).height = 50;
    r += 2;
  }

  const teachers = payload.teachers || [];
  if (teachers.length) {
    mergeRow(r, 1, NCOLS);
    cell(r, 1, "İmza", { font: { bold: true, size: 12 }, border: false });
    r += 1;
    cell(r, 1, "Ad Soyad", { font: { bold: true }, fill: true });
    cell(r, 2, "Alan", { font: { bold: true }, fill: true });
    cell(r, 3, "Unvan", { font: { bold: true }, fill: true });
    r += 1;
    teachers.forEach(t => {
      cell(r, 1, t.ad || "");
      cell(r, 2, t.brans || "");
      cell(r, 3, t.unvan || "-");
      r += 1;
    });
    r += 1;
  }
  mergeRow(r, 1, NCOLS);
  cell(r, 1, "UYGUNDUR", { font: { bold: true }, alignment: { horizontal: "center" }, border: false });
  r += 1;
  mergeRow(r, 1, NCOLS);
  cell(r, 1, payload.mudurAdi || "", { font: { bold: true }, alignment: { horizontal: "center" }, border: false });
  r += 1;
  mergeRow(r, 1, NCOLS);
  cell(r, 1, "OKUL MÜDÜRÜ", { alignment: { horizontal: "center" }, border: false });

  const buf = await wb.xlsx.writeBuffer();
  webDosyaIndir(new Blob([buf], { type: "application/octet-stream" }), defaultName);
  return defaultName;
}
async function webExportYillikPlanExcel(defaultName, payload) {
  if (typeof ExcelJS === "undefined") { alert("Excel kütüphanesi yüklenemedi — internet bağlantını kontrol et."); return null; }
  if (payload.sistem === "maarif") return webExportYillikPlanMaarifExcel(defaultName, payload);
  if (!payload.kaynakSayfaAdi) throw new Error("Bu ders, orijinal Excel şablonundaki 19 dersten biri değil — henüz Excel'e aktarılamıyor.");
  const buf = await webSablonYukle("YILLIK_PLANLAR.xlsx");
  const twb = new ExcelJS.Workbook();
  await twb.xlsx.load(buf);
  const takvimWs = twb.getWorksheet("TAKVİM");
  const dersWs = twb.getWorksheet(payload.kaynakSayfaAdi);
  if (!takvimWs || !dersWs) throw new Error("Bu ders, orijinal Excel şablonundaki 19 dersten biri değil — henüz Excel'e aktarılamıyor.");
  twb.calcProperties.fullCalcOnLoad = true;
  twb.worksheets.slice().forEach(sh => { if (sh !== takvimWs && sh !== dersWs) twb.removeWorksheet(sh.id); });
  webFillYillikPlanTakvimSayfasi(takvimWs, payload);
  webFillYillikPlanDersSayfasi(dersWs, payload);
  const outBuf = await twb.xlsx.writeBuffer();
  webDosyaIndir(new Blob([outBuf], { type: "application/octet-stream" }), defaultName);
  return defaultName;
}

/* ---- Günlük Plan (şablon tabanlı) ---- */
function webFillGunlukPlanTakvimSayfasi(ws, payload) {
  const meta = payload.meta || {};
  ws.getCell("B4").value = meta.ogretimYili || "";
  (payload.haftalar || []).forEach((h, i) => {
    const row = 10 + i;
    ws.getCell("D" + row).value = h.tatilMi ? "EVET" : "HAYIR";
    ws.getCell("E" + row).value = h.tatilMi ? (h.tatilAdi || "") : "";
  });
}
function webFillGunlukPlanDersSayfasi(ws, payload) {
  const meta = payload.meta || {};
  ws.getCell("B3").value = meta.ders || "";
  ws.getCell("B4").value = meta.sinif || "";
  ws.getCell("B5").value = meta.ogretmen || "";
  ws.getCell("G3").value = meta.alanDal || "";
  ws.getCell("G4").value = meta.dersSaati || "";
  ws.getCell("G5").value = meta.dersGunu || "";

  (payload.haftalar || []).forEach((h, i) => {
    const row = 8 + i;
    try { ws.unMergeCells(row, 2, row, 9); } catch (e) {}
    if (h.tatilMi) {
      ws.mergeCells(row, 2, row, 9);
      const cell = ws.getCell(row, 2);
      cell.value = h.tatilAdi || "TATİL";
      cell.alignment = { horizontal: "center", vertical: "center", wrapText: true };
    } else {
      ws.getCell(row, 2).value = h.konu || "";
      ws.getCell(row, 3).value = h.kazanim || "";
      ws.getCell(row, 4).value = h.giris || "";
      ws.getCell(row, 5).value = h.gelisme || "";
      ws.getCell(row, 6).value = h.sonuc || "";
      ws.getCell(row, 7).value = h.yontem || "";
      ws.getCell(row, 8).value = h.arac || "";
      ws.getCell(row, 9).value = h.olcme || "";
    }
  });

  ws.getCell("A51").value = meta.ogretmen || "";
  ws.getCell("F51").value = payload.mudurAdi || "";
}
/* ---- Günlük Plan (Maarif Model — sıfırdan üretilen, şablona bağlı
   olmayan sayfa). İçerik (haftalar/ekler) extractGunlukPlanForExcel'de
   zaten eşleşen Yıllık Plan'dan canlı okunmuş olarak geliyor — burada
   sadece webExportYillikPlanMaarifExcel'le aynı mantıkla biçimlendirilmiş
   bir sayfaya dökülüyor (sınav tarihleri/önemli gün tabloları hariç,
   günlük planda bunların karşılığı yok). */
async function webExportGunlukPlanMaarifExcel(defaultName, payload) {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Günlük Plan", { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 } });
  const meta = payload.meta || {};
  const ekler = payload.ekler || [];
  const ekNoByUniteNo = new Map(ekler.map((ek, i) => [ek.uniteNo, i + 1]));
  const thin = { style: "thin", color: { argb: "FF999999" } };
  const borderAll = { top: thin, bottom: thin, left: thin, right: thin };
  const headerFill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF4F6FA" } };
  // NOT: Öğrenme Kanıtları (olcmeDegerlendirme) burada BİLEREK yok — Günlük
  // Plan'da ünite boyunca hep aynı metin, her hafta satırında tekrar tekrar
  // basılırdı (Excel'de PDF/ekrandaki gibi rowspan-benzeri birleştirme yok);
  // Yıllık Plan'daki gibi tam olarak aynı metni görmek isteyen zaten EKLER
  // bölümünden (aşağıda) ünite başına tek seferde okuyor.
  const MAARIF_ALANLAR = [
    ["dersSaatiNot", "Ders Saati"], ["uniteTema", "Öğrenme Birimi/Modül"], ["konu", "Konu (İçerik Çerçevesi)"],
    ["ogrenmeCiktilari", "Öğrenme Çıktısı"], ["surecBilesenleri", "Süreç Bileşenleri"],
    ["egilimler", "Eğilimler"],
    ["sdb", "Sosyal-Duygusal Öğrenme Becerileri"], ["degerler", "Değerler"],
    ["okuryazarlik", "Okuryazarlık Becerileri"], ["beceriGrubu", "Becerilerarası İlişkiler"],
    ["belirliGunHafta", "Belirli Gün ve Haftalar"], ["uygulamaFaaliyetleri", "Uygulama Faaliyetleri/Etkinlikler"]
  ];
  const NCOLS = 1 + MAARIF_ALANLAR.length;
  const COL_WIDTHS = [14, 9, 20, 20, 24, 24, 18, 20, 16, 18, 20, 18, 22];
  COL_WIDTHS.forEach((w, i) => { ws.getColumn(i + 1).width = w; });

  function cell(r, c, value, opts) {
    const cl = ws.getCell(r, c);
    cl.value = value;
    cl.font = Object.assign({ size: 10 }, (opts && opts.font) || {});
    cl.alignment = Object.assign({ vertical: "top", horizontal: "left", wrapText: true }, (opts && opts.alignment) || {});
    if (!opts || opts.border !== false) cl.border = borderAll;
    if (opts && opts.fill) cl.fill = headerFill;
    return cl;
  }
  function mergeRow(r, c1, c2) { try { ws.mergeCells(r, c1, r, c2); } catch (e) {} }

  let r = 1;
  mergeRow(r, 1, NCOLS);
  cell(r, 1, "GÜNLÜK DERS PLANI", { font: { bold: true, size: 16 }, alignment: { horizontal: "center" }, border: false });
  r += 2;

  cell(r, 1, "DERS", { font: { bold: true }, fill: true }); cell(r, 2, meta.ders || "-");
  cell(r, 3, "SINIF", { font: { bold: true }, fill: true }); cell(r, 4, meta.sinif || "-");
  cell(r, 5, "ÖĞRETMEN", { font: { bold: true }, fill: true }); cell(r, 6, meta.ogretmen || "-");
  r += 1;
  cell(r, 1, "ALAN/DAL", { font: { bold: true }, fill: true }); cell(r, 2, meta.alanDal || "-");
  cell(r, 3, "DERS SAATİ", { font: { bold: true }, fill: true }); cell(r, 4, meta.dersSaati || "-");
  cell(r, 5, "DERS GÜNÜ", { font: { bold: true }, fill: true }); cell(r, 6, meta.dersGunu || "-");
  r += 2;

  cell(r, 1, "Hafta", { font: { bold: true }, fill: true });
  MAARIF_ALANLAR.forEach(([, label], i) => cell(r, 2 + i, label, { font: { bold: true }, fill: true }));
  r += 1;
  (payload.haftalar || []).forEach(h => {
    const haftaEtiketi = (h.no != null ? h.no + ". Hafta " : "") + "(" + (h.tarihAraligi || "") + ")";
    if (h.tatilMi) {
      cell(r, 1, haftaEtiketi);
      mergeRow(r, 2, NCOLS);
      cell(r, 2, h.tatilAdi || "TATİL", { alignment: { horizontal: "center", vertical: "middle" } });
    } else {
      cell(r, 1, haftaEtiketi);
      MAARIF_ALANLAR.forEach(([field], i) => {
        let val = h[field] || "";
        if (field === "uniteTema" && h.uniteNo != null && ekNoByUniteNo.has(h.uniteNo)) val += ` (EK ${ekNoByUniteNo.get(h.uniteNo)})`;
        cell(r, 2 + i, val);
      });
    }
    r += 1;
  });
  r += 1;

  if (ekler.length) {
    mergeRow(r, 1, NCOLS);
    cell(r, 1, "EKLER — ÖĞRENME KANITLARI / FARKLILAŞTIRMA", { font: { bold: true, size: 12 }, border: false });
    r += 1;
    ekler.forEach((ek, i) => {
      mergeRow(r, 1, NCOLS);
      cell(r, 1, `EK ${i + 1} · ${(ek.tema || "").replace(/\n/g, " ")}`, { font: { bold: true }, border: false });
      r += 1;
      mergeRow(r, 1, NCOLS);
      cell(r, 1, "Ait olduğu hafta(lar): " + (ek.tarihler || []).join(" · "), { border: false });
      r += 1;
      mergeRow(r, 1, NCOLS);
      cell(r, 1, "Öğrenme Kanıtları (Ölçme Değerlendirme):", { font: { bold: true }, border: false });
      r += 1;
      mergeRow(r, 1, NCOLS);
      cell(r, 1, ek.olcmeDegerlendirme || "");
      ws.getRow(r).height = 60;
      r += 1;
      mergeRow(r, 1, NCOLS);
      cell(r, 1, "Farklılaştırma:", { font: { bold: true }, border: false });
      r += 1;
      mergeRow(r, 1, NCOLS);
      cell(r, 1, ek.farklilastirma || "");
      ws.getRow(r).height = 60;
      r += 2;
    });
  }

  mergeRow(r, 1, Math.ceil(NCOLS / 2));
  cell(r, 1, "…../…../..........", { border: false });
  mergeRow(r, Math.ceil(NCOLS / 2) + 1, NCOLS);
  cell(r, Math.ceil(NCOLS / 2) + 1, "UYGUNDUR", { font: { bold: true }, alignment: { horizontal: "right" }, border: false });
  r += 1;
  mergeRow(r, 1, Math.ceil(NCOLS / 2));
  cell(r, 1, meta.ogretmen || "", { font: { bold: true }, border: false });
  mergeRow(r, Math.ceil(NCOLS / 2) + 1, NCOLS);
  cell(r, Math.ceil(NCOLS / 2) + 1, payload.mudurAdi || "", { font: { bold: true }, alignment: { horizontal: "right" }, border: false });
  r += 1;
  mergeRow(r, 1, Math.ceil(NCOLS / 2));
  cell(r, 1, "Alan Şefi / Öğretmen", { border: false });
  mergeRow(r, Math.ceil(NCOLS / 2) + 1, NCOLS);
  cell(r, Math.ceil(NCOLS / 2) + 1, "Okul Müdürü", { alignment: { horizontal: "right" }, border: false });

  const buf = await wb.xlsx.writeBuffer();
  webDosyaIndir(new Blob([buf], { type: "application/octet-stream" }), defaultName);
  return defaultName;
}
async function webExportGunlukPlanExcel(defaultName, payload) {
  if (typeof ExcelJS === "undefined") { alert("Excel kütüphanesi yüklenemedi — internet bağlantını kontrol et."); return null; }
  if (payload.sistem === "maarif") return webExportGunlukPlanMaarifExcel(defaultName, payload);
  if (!payload.kaynakSayfaAdi) throw new Error("Bu ders, orijinal Excel şablonundaki 19 dersten biri değil — henüz Excel'e aktarılamıyor.");
  const buf = await webSablonYukle("GUNLUK_PLANLAR.xlsx");
  const twb = new ExcelJS.Workbook();
  await twb.xlsx.load(buf);
  const takvimWs = twb.getWorksheet("TAKVİM");
  const dersWs = twb.getWorksheet(payload.kaynakSayfaAdi);
  if (!takvimWs || !dersWs) throw new Error("Bu ders, orijinal Excel şablonundaki 19 dersten biri değil — henüz Excel'e aktarılamıyor.");
  twb.calcProperties.fullCalcOnLoad = true;
  twb.worksheets.slice().forEach(sh => { if (sh !== takvimWs && sh !== dersWs) twb.removeWorksheet(sh.id); });
  webFillGunlukPlanTakvimSayfasi(takvimWs, payload);
  webFillGunlukPlanDersSayfasi(dersWs, payload);
  const outBuf = await twb.xlsx.writeBuffer();
  webDosyaIndir(new Blob([outBuf], { type: "application/octet-stream" }), defaultName);
  return defaultName;
}

/* ---- Norm Kadro (sıfırdan, okulun resmi dosyasıyla birebir ölçü/stil) ---- */
async function webExportNormKadroExcel(defaultName, payload) {
  if (typeof ExcelJS === "undefined") { alert("Excel kütüphanesi yüklenemedi — internet bağlantını kontrol et."); return null; }
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Norm Kadro");
  const COLS = 8;
  ws.getColumn(1).width = 4;
  ws.getColumn(2).width = 9.001;
  ws.getColumn(3).width = 12;
  ws.getColumn(4).width = 38.85546875;
  ws.getColumn(5).width = 13;
  ws.getColumn(6).width = 12;
  ws.getColumn(7).width = 14;
  ws.getColumn(8).width = 24.140625;
  ws.pageSetup = {
    paperSize: 9, orientation: "portrait", fitToPage: false, scale: 65,
    margins: { left: 0.75, right: 0.75, top: 1, bottom: 1, header: 0.511811023622047, footer: 0.511811023622047 }
  };
  const thin = { style: "thin", color: { argb: "FF000000" } };
  const border = { top: thin, bottom: thin, left: thin, right: thin };

  function mergeSet(r1, c1, r2, c2, value, opts) {
    opts = opts || {};
    if (r1 !== r2 || c1 !== c2) ws.mergeCells(r1, c1, r2, c2);
    const cell = ws.getCell(r1, c1);
    cell.value = value === undefined ? "" : value;
    cell.font = Object.assign({ name: "Times New Roman", size: 10 }, opts.font || {});
    cell.alignment = Object.assign({ vertical: "center", horizontal: "left", wrapText: true }, opts.alignment || {});
    if (opts.border !== false) cell.border = border;
    return cell;
  }

  let r = 1;
  mergeSet(r, 1, r, COLS, payload.okulAdi || "", { font: { bold: true, size: 13 }, alignment: { horizontal: "center" }, border: false });
  ws.getRow(r).height = 21.75;
  r += 1;
  const alanBaslik = (payload.alanAdi || "").toLocaleUpperCase("tr-TR").replace(/\s*ALAN(I|İ)?\s*$/, "").trim();
  mergeSet(r, 1, r, COLS, alanBaslik + " ALANI \n" + (payload.ogretimYili || "") + " EĞİTİM-ÖĞRETİM YILI  NORM KADRO HESABI  ",
    { font: { bold: true, size: 11 }, alignment: { horizontal: "center" }, border: false });
  ws.getRow(r).height = 38.25;
  r += 1;
  ws.getRow(r).height = 26.25;
  r += 1;

  const headerRow = r;
  const basliklar = ["No", "SINIF", "ÖĞRENCİ\nSAYISI", "DERS ADI", "HAFTALIK\nSAAT", "GRUP\nSAYISI\n(Katsayı)", "TOPLAM\nDERS SAATİ", "AÇIKLAMA"];
  basliklar.forEach((b, i) => mergeSet(headerRow, i + 1, headerRow, i + 1, b, { font: { bold: true }, alignment: { horizontal: "center" } }));
  ws.getRow(headerRow).height = 43.5;
  r += 1;

  (payload.siniflar || []).forEach(sinif => {
    mergeSet(r, 1, r, COLS, "  " + sinif.sinif + " Sınıfı  ", { font: { bold: true }, border: { top: thin, bottom: thin, left: thin, right: false } });
    r += 1;
    const startRow = r;
    (sinif.dersler || []).forEach(d => {
      mergeSet(r, 1, r, 1, d.no, { alignment: { horizontal: "center" } });
      mergeSet(r, 2, r, 2, sinif.sinif, { alignment: { horizontal: "center" } });
      mergeSet(r, 4, r, 4, d.ders, { font: { bold: true } });
      mergeSet(r, 5, r, 5, d.saat, { alignment: { horizontal: "center" } });
      mergeSet(r, 6, r, 6, d.grup, { alignment: { horizontal: "center" } });
      mergeSet(r, 7, r, 7, d.toplam, { font: { bold: true }, alignment: { horizontal: "center" }, border: { top: thin, bottom: thin, left: thin, right: false } });
      r += 1;
    });
    if (r > startRow) mergeSet(startRow, 3, r - 1, 3, sinif.ogrenciSayisi != null ? sinif.ogrenciSayisi : "", { font: { bold: true }, alignment: { horizontal: "center" } });
  });
  mergeSet(r, 1, r, 6, "AMP MESLEKİ ALAN DERSLERİ TOPLAMI", { font: { bold: true }, border: { top: thin, bottom: thin, left: thin, right: false } });
  mergeSet(r, 7, r, 7, payload.ampToplam || 0, { font: { bold: true }, alignment: { horizontal: "center" } });
  r += 2;

  mergeSet(r, 1, r, COLS, "KOORDİNATÖRLÜK DERSLERİ  (AMP – 12. Sınıflar)", { font: { bold: true }, border: { top: thin, bottom: thin, left: thin, right: false } });
  r += 1;
  (payload.koordinatorluk || []).forEach(k => {
    mergeSet(r, 1, r, 1, k.no, { alignment: { horizontal: "center" } });
    mergeSet(r, 2, r, 2, k.sinif, { alignment: { horizontal: "center" } });
    mergeSet(r, 3, r, 3, k.ogrenciSayisi, { alignment: { horizontal: "center" } });
    mergeSet(r, 4, r, 4, k.dal, { font: { bold: true } });
    mergeSet(r, 5, r, 5, k.saat, { alignment: { horizontal: "center" } });
    mergeSet(r, 6, r, 6, k.grup, { alignment: { horizontal: "center" } });
    mergeSet(r, 7, r, 7, k.toplam, { font: { bold: true }, alignment: { horizontal: "center" } });
    r += 1;
  });
  mergeSet(r, 1, r, 6, "KOORDİNATÖRLÜK TOPLAMI", { font: { bold: true }, border: { top: thin, bottom: thin, left: thin, right: false } });
  mergeSet(r, 7, r, 7, payload.koordToplam || 0, { font: { bold: true }, alignment: { horizontal: "center" } });
  r += 2;

  mergeSet(r, 1, r, COLS, "ŞEFLİK DERS YÜKLERİ  ", { font: { bold: true }, border: { top: thin, bottom: thin, left: thin, right: false } });
  r += 1;
  (payload.seflik || []).forEach(s => {
    mergeSet(r, 1, r, 1, s.no, { alignment: { horizontal: "center" } });
    mergeSet(r, 2, r, 2, "—", { alignment: { horizontal: "center" } });
    mergeSet(r, 3, r, 3, "—", { alignment: { horizontal: "center" } });
    mergeSet(r, 4, r, 4, s.ders, { font: { bold: true } });
    mergeSet(r, 5, r, 5, s.saat, { alignment: { horizontal: "center" } });
    mergeSet(r, 6, r, 6, s.grup, { alignment: { horizontal: "center" } });
    mergeSet(r, 7, r, 7, s.toplam, { font: { bold: true }, alignment: { horizontal: "center" } });
    mergeSet(r, 8, r, 8, s.aciklama || "");
    r += 1;
  });
  mergeSet(r, 1, r, 6, "ŞEFLİK DERS YÜKLERİ TOPLAMI", { font: { bold: true }, border: { top: thin, bottom: thin, left: thin, right: false } });
  mergeSet(r, 7, r, 7, payload.seflikToplam || 0, { font: { bold: true }, alignment: { horizontal: "center" } });
  r += 3;

  mergeSet(r, 1, r, 4, "  GENEL TOPLAM DERS YÜKÜ  ", { font: { bold: true, size: 11 }, border: { top: thin, bottom: thin, left: thin, right: false } });
  mergeSet(r, 5, r, 5, payload.genelToplam || 0, { font: { bold: true, size: 14 }, alignment: { horizontal: "center" } });
  mergeSet(r, 6, r, 6, "SAAT", { font: { bold: true }, alignment: { horizontal: "center" }, border: false });
  mergeSet(r, 7, r, 7, "NORM KADRO:", { font: { bold: true }, alignment: { horizontal: "center" } });
  mergeSet(r, 8, r, 8, payload.normKadroSayisi || 0, { font: { bold: true, size: 11 }, alignment: { horizontal: "center" } });
  ws.getRow(r).height = 36;
  r += 2;
  ws.getRow(r).height = 108;
  r += 1;
  const alanSefiUnvani = (payload.alanAdi || "").replace(/\s*alan[ıi]?\s*$/i, "").trim() + " Alan Şefi";
  mergeSet(r, 5, r, 8, alanSefiUnvani, { font: { bold: true }, alignment: { horizontal: "center" }, border: false });
  ws.getRow(r).height = 18;
  r += 1;
  mergeSet(r, 5, r, 8, payload.alanSefiAdi || "", { font: { bold: true, size: 11 }, alignment: { horizontal: "center" }, border: false });
  ws.getRow(r).height = 19.5;

  const outBuf = await wb.xlsx.writeBuffer();
  webDosyaIndir(new Blob([outBuf], { type: "application/octet-stream" }), defaultName);
  return defaultName;
}

/* ---- Word (HTML tabanlı .doc, Electron'daki ile birebir aynı) ---- */
function webBuildWordHtml(innerHtml, landscape) {
  const pageSize = landscape ? "29.7cm 21cm" : "21cm 29.7cm";
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<!--[if gte mso 9]>
<xml>
<w:WordDocument>
<w:View>Print</w:View>
<w:Zoom>100</w:Zoom>
<w:DoNotOptimizeForBrowser/>
</w:WordDocument>
</xml>
<![endif]-->
<style>
  @page { size: ${pageSize}; margin: 2cm 1.8cm; }
  body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; color:#000; }
  h2 { font-family: Georgia, 'Times New Roman', serif; font-size: 15pt; color:#0E1B33; margin: 0 0 8pt; }
  h3 { font-family: Georgia, 'Times New Roman', serif; font-size: 12.5pt; color:#0E1B33; margin: 0 0 6pt; }
  table { border-collapse: collapse; width: 100%; font-size: 10.5pt; margin-bottom: 8pt; }
  th, td { border: 1px solid #666; padding: 4pt 6pt; text-align: left; vertical-align: top; }
  th { background: #EEF0F4; font-weight: 700; }
  .card { border: 1px solid #999; padding: 10pt; margin-bottom: 10pt; }
  .sched-print-page { padding-top: 60pt; padding-bottom: 60pt; }
  .sched-table { table-layout: fixed; }
  .sched-table th:first-child, .sched-table td:first-child { width: 40pt; }
  .small { font-size: 9.5pt; color:#333; }
  .print-doc-header { text-align: center; border-bottom: 2pt solid #000; padding-bottom: 8pt; margin-bottom: 14pt; }
  .print-doc-header .logo { height: 30pt; width: auto; max-width: 90pt; margin: 0 auto 3pt; display: block; }
  .print-doc-header .okul { font-weight: 700; font-size: 12.5pt; }
  .print-doc-header .alan { font-size: 10.5pt; color:#333; }
  .print-doc-header .tarih { font-size: 10pt; color:#333; }
  .print-doc-header .baslik { font-weight: 700; font-size: 11.5pt; margin-top: 5pt; }
  /* Ders Programı ızgarasının sınıf-seviyesi renk kodlaması — ekranda/PDF'te
     CSS değişkenleriyle (koyu/açık tema) verilir, Word bunları okuyamadığı
     için app.css'in @media print bloğundaki SABİT (!important) renklerin
     aynısı burada da birebir tekrar edilir, yoksa Word'de program tamamen
     renksiz/düz çıkar. */
  .sched-cell { border-radius: 4pt; padding: 2pt 4pt; }
  .sched-cell .c1 { font-weight: 600; }
  .sched-cell .c2 { color: #333; font-size: 8.5pt; }
  .sched-cell.filled.grade-cell-9 { background: #E8F1FC; } .sched-cell.filled.grade-cell-9 .c1 { color: #0D4A82; }
  .sched-cell.filled.grade-cell-10 { background: #EAF5E9; } .sched-cell.filled.grade-cell-10 .c1 { color: #1F6B2F; }
  .sched-cell.filled.grade-cell-11 { background: #FBEAF2; } .sched-cell.filled.grade-cell-11 .c1 { color: #7A2A4B; }
  .sched-cell.filled.grade-cell-12 { background: #FCF0DC; } .sched-cell.filled.grade-cell-12 .c1 { color: #7A4A08; }
  .sched-cell.filled.grade-cell-0 { background: #EEF0F4; } .sched-cell.filled.grade-cell-0 .c1 { color: #3C4356; }
  .sched-cell.filled.grade-cell-koord { background: #EDE3F5; } .sched-cell.filled.grade-cell-koord .c1 { color: #5B3A85; }
  .print-page-break { page-break-before: always; mso-break-type: page-break; }
  .no-print { display: none; }
  .print-only { display: block; }
  .print-only-cell { display: table-cell; }
  .print-only-inline { display: inline; }
  .print-no-break { page-break-inside: avoid; mso-break-type: avoid; }
  /* .pill (ör. Öğretmenler'deki Alan/Atölye Şefi rozeti, Norm Kadro'daki
     "öğr. sayısı girin" uyarısı) PDF'te app.css'in genel .pill kuralıyla
     renkli/yuvarlak basılıyordu ama Word'de hiç stillenmemişti — düz,
     biçimsiz metin olarak çıkıyordu (ekran/PDF ile Word tutarsızdı,
     gerçek Word HTML'i açılıp görüldü). app.css'teki açık (light) tema
     renkleriyle birebir aynı üç varyant burada da tanımlanıyor. */
  .pill { display: inline-block; padding: 1pt 6pt; border-radius: 8pt; font-weight: 700; font-size: 9pt; }
  .pill.ok { background: #E2F5EE; color: #075A45; }
  .pill.warn { background: #FCEAE6; color: #B3311F; }
  .pill.info { background: #FBEEDD; color: #8A4A10; }
  /* Maarif Model yıllık plan tablosu 9 sütun — ekrandaki/yazdırmadaki aynı
     küçük punto ve sabit sütun düzeni burada da uygulanmazsa Word her
     hücreyi 10.5pt'le, çok dar sütunlarda devasa kelime kelime satırlara
     sarıp satırları anlamsız derecede uzatıyor (neredeyse boş görünen
     koca bir sayfa). */
  .staj-devam-tablo { table-layout: fixed; font-size: 7pt; }
  .staj-devam-tablo th, .staj-devam-tablo td { padding: 1pt 2pt; }
  .staj-devam-tablo .pill { font-size: 7pt; padding: 0.5pt 3pt; }
  .staj-devam-isletme { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .staj-devam-tablo td .print-only-inline { display: block; overflow: hidden; white-space: nowrap; }
  .sn-roster-tablo { table-layout: fixed; }
  .sn-roster-tablo .pill { display: block; width: 100%; box-sizing: border-box; text-align: center; overflow-wrap: break-word; white-space: normal; }
  /* Performans Kriterleri/Ödevi belgesi dikey yazdırıldığında (app.css ile
     aynı kurulum, bkz. oradaki açıklama) Word'ün kendi stiline aynı
     colgroup+sabit punto uygulanmazsa sütunlar devasa genişlikte basılır. */
  .performans-kriter-tablosu { table-layout: fixed; font-size: 7pt; }
  .performans-kriter-tablosu th, .performans-kriter-tablosu td { padding: 2pt 3pt; word-wrap: break-word; }
  /* Makine Durum Tespit ve Eksiklik Belirleme Formu — bkz. app.css'teki
     @media print açıklaması (aynı 14 sütunluk tablo, aynı taşma/kırpılma
     sebebi; app.css ile burada aynı kurulum tutarlı tutuluyor). */
  .durum-tespit-tablo { table-layout: fixed; font-size: 7.5pt; }
  .durum-tespit-tablo th, .durum-tespit-tablo td { padding: 2pt 3pt; }
  .maarif-yillik-tablo { table-layout: fixed; font-size: 7.5pt; }
  .maarif-yillik-tablo td, .maarif-yillik-tablo th { padding: 2pt 3pt; }
  /* Uygulama Faaliyetleri/Etkinlikler artık ızgara sütunu değil, her ünite
     bloğunun altına tam genişlik satır olarak ekleniyor — bkz. app.css'teki
     aynı kuralın açıklaması (views.js renderYillikHaftaTablosuMaarif). */
  .maarif-yillik-tablo .maarif-uygulama-satiri td { background: #F4F6FA; font-size: 9pt; padding: 4pt 6pt; }
  .maarif-meta-tablo { table-layout: fixed; }
  /* Norm Kadro sınıf-bloğu tbody'leri — bkz. app.css'teki aynı kural
     (.norm-kadro-tablo .nk-sinif-blok) açıklaması; Word da sınıf başlığını
     kendi ders satırlarından koparmasın diye aynı kural burada da var. */
  .norm-kadro-tablo tbody.nk-sinif-blok { page-break-inside: avoid; mso-break-type: avoid; }
  /* Norm Kadro artık dikey (portrait) yazdırılıyor, tek sayfaya sığdırma
     çabası yok (kullanıcı isteği: 2 sayfa olabilir, önlü arkalı basılıp
     imzalanacak) — bkz. app.css'teki aynı kararın açıklaması. */
  .norm-kadro-tablo { table-layout: fixed; font-size: 7.5pt; }
  .norm-kadro-tablo th, .norm-kadro-tablo td { padding: 2pt 3pt; }
  .norm-kadro-tablo .pill { white-space: nowrap; font-size: 7.5pt; padding: 1pt 5pt; }
  .nk-genel-toplam { font-size: 8pt; }
  /* Ders Dağılım Çizelgesi — bkz. app.css'teki aynı kuralın (.ders-dagitim-tablo)
     açıklaması: GÜN×SAAT×ÖĞRETMEN ızgarası, her gün bloğu kendi tbody'sinde. */
  .ders-dagitim-tablo { table-layout: fixed; font-size: 6pt; line-height: 1.1; }
  .ders-dagitim-tablo th, .ders-dagitim-tablo td { padding: 0.75pt 1.5pt; text-align: center; vertical-align: top; }
  /* Öğretmen adı/unvanı (başlık) ve gün adı — bkz. app.css'teki aynı kuralın
     açıklaması (kullanıcı fotoğrafı: isimler/günler belirgin değildi). */
  .ders-dagitim-tablo th { font-size: 8pt; }
  .ders-dagitim-tablo .ddc-gun { font-weight: 700; font-size: 8.5pt; }
  .ders-dagitim-tablo .ddc-c1 { font-weight: 700; }
  .ders-dagitim-tablo .ddc-c2 { }
  .ders-dagitim-tablo tbody.ddc-gun-blok { page-break-inside: avoid; mso-break-type: avoid; }
  .ders-dagitim-tablo tr.ddc-ayrac td { border: none; padding: 0; height: 4pt; }
  input, textarea, select, button { display: none; }
</style>
</head>
<body>
${innerHtml}
</body>
</html>`;
}
async function webExportWord(defaultName, innerHtml, landscape) {
  const html = webBuildWordHtml(innerHtml, landscape);
  webDosyaIndir(new Blob([html], { type: "application/msword" }), defaultName);
  return defaultName;
}

/* ---- Dosya seçme diyalogları (Electron'daki dialog:open-* ipc'lerin
   tarayıcı karşılığı: gizli bir <input type="file">, seçilen File nesnesi
   Promise ile dönüyor; iptal edilirse null döner — Electron'daki
   "iptal edilirse null" davranışıyla aynı). */
function webOpenFileDialog(accept) {
  return new Promise(resolve => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = accept;
    input.style.display = "none";
    let yanitlandi = false;
    function temizle() {
      yanitlandi = true;
      if (input.parentNode) input.parentNode.removeChild(input);
    }
    input.addEventListener("change", () => {
      if (yanitlandi) return;
      const file = input.files && input.files[0];
      temizle();
      resolve(file || null);
    });
    input.addEventListener("cancel", () => {
      if (yanitlandi) return;
      temizle();
      resolve(null);
    });
    document.body.appendChild(input);
    input.click();
  });
}
function webOpenXlsxDialog() { return webOpenFileDialog(".xlsx,.xls"); }
function webOpenWordDialog() { return webOpenFileDialog(".doc,.docx"); }
function webOpenPdfDialog() { return webOpenFileDialog(".pdf"); }

/* ---- Excel içe aktarma (SheetJS ile, Electron'daki import:* ipc'lerin
   tarayıcı karşılığı — aynı parsePlanWorkbook/parseEnvanterWorkbook/
   parsePerformansWorkbook fonksiyonları, dosya yolu yerine hazır workbook
   nesnesi vererek çağrılıyor; bkz. xlsx-*-parser.js'teki filePathOrWb). ---- */
async function webReadWorkbook(file, opts) {
  if (typeof XLSX === "undefined") throw new Error("Excel kütüphanesi yüklenemedi — internet bağlantını kontrol et.");
  const buf = await file.arrayBuffer();
  return XLSX.read(buf, Object.assign({ type: "array" }, opts || {}));
}
async function webImportPlanXlsx(file) {
  const wb = await webReadWorkbook(file);
  return parsePlanWorkbook(wb, XLSX);
}
async function webImportEnvanterXlsx(file) {
  const wb = await webReadWorkbook(file, { cellDates: true });
  return parseEnvanterWorkbook(wb, XLSX);
}
async function webImportPerformansXlsx(file) {
  const wb = await webReadWorkbook(file, { cellDates: true });
  return parsePerformansWorkbook(wb, XLSX);
}
async function webImportNotOrtalamaXlsx(file) {
  const wb = await webReadWorkbook(file);
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
  let okulNoCol = 0, notCol = 1, basladi = 0;
  for (let r = 0; r < Math.min(rows.length, 5); r++) {
    const row = rows[r].map(c => String(c).trim().toLocaleLowerCase("tr-TR"));
    const oIdx = row.findIndex(c => c.includes("okul") && c.includes("no"));
    const nIdx = row.findIndex(c => c.includes("not") || c.includes("ortalama") || c.includes("puan"));
    if (oIdx >= 0 && nIdx >= 0) { okulNoCol = oIdx; notCol = nIdx; basladi = r + 1; break; }
  }
  const kayitlar = [];
  for (let r = basladi; r < rows.length; r++) {
    const okulNo = String(rows[r][okulNoCol] !== undefined ? rows[r][okulNoCol] : "").trim();
    const not_ = String(rows[r][notCol] !== undefined ? rows[r][notCol] : "").trim();
    if (!okulNo) continue;
    kayitlar.push({ okulNo, not: not_ });
  }
  return { kayitlar };
}

/* ---- Word içe aktarma (mammoth tarayıcı sürümüyle — Electron'daki
   extractWordRows/parseOgrenciWordRows'un aynısı, sadece mammoth.
   convertToHtml'e {path} yerine {arrayBuffer} veriliyor. Eski .doc
   formatı (word-extractor Node'a özgü) tarayıcıda desteklenmiyor. ---- */
function webCleanCellText(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/\s+/g, " ").trim();
}
function webHtmlTableRows(html) {
  const rows = [];
  const trRe = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let trM;
  while ((trM = trRe.exec(html))) {
    const cellRe = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi;
    const cells = [];
    let cM;
    while ((cM = cellRe.exec(trM[1]))) {
      cells.push(webCleanCellText(cM[1]));
    }
    if (cells.length) rows.push(cells);
  }
  return rows;
}
function webHtmlToRows(html) {
  const rows = [];
  const blockRe = /<table[^>]*>[\s\S]*?<\/table>|<p[^>]*>[\s\S]*?<\/p>/gi;
  let m;
  while ((m = blockRe.exec(html))) {
    const block = m[0];
    if (/^<table/i.test(block)) {
      webHtmlTableRows(block).forEach(r => rows.push(r));
    } else {
      const text = webCleanCellText(block);
      if (text) rows.push([text]);
    }
  }
  return rows;
}
function webRowsToTabText(rows) {
  return rows.map(r => r.join("\t")).join("\n");
}
async function webExtractWordRows(file) {
  if (!/\.docx$/i.test(file.name || "")) {
    throw new Error("Eski .doc formatı tarayıcıda desteklenmiyor — dosyayı Word'de açıp \"Farklı Kaydet\" ile .docx olarak kaydedip tekrar deneyin.");
  }
  if (typeof mammoth === "undefined") throw new Error("Word kütüphanesi yüklenemedi — internet bağlantını kontrol et.");
  const buf = await file.arrayBuffer();
  const { value: html } = await mammoth.convertToHtml({ arrayBuffer: buf });
  const rows = webHtmlToRows(html);
  if (rows.length) return rows;
  const { value: text } = await mammoth.extractRawText({ arrayBuffer: buf });
  return text.split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(l => l.split(/\t+/));
}
async function webImportWordTable(file) {
  const rows = await webExtractWordRows(file);
  return { text: webRowsToTabText(rows) };
}
const WEB_BASLIK_REGEX_WORD = /(AMP|MESEM)\s*-\s*(\d{1,2})\.\s*Sınıf\s*\/\s*([A-ZÇĞİÖŞÜ])\s*Şubesi\s*\(([^)]*)\)/i;
function webParseOgrenciWordRows(rows) {
  const sonuclar = [];
  let mevcut = null;
  let colIdx = null;
  rows.forEach(cells => {
    const joined = cells.join(" ");
    const baslikM = WEB_BASLIK_REGEX_WORD.exec(joined);
    if (baslikM) {
      if (mevcut && mevcut.ogrenciler.length) sonuclar.push(mevcut);
      const program = baslikM[1].toUpperCase();
      const grade = Number(baslikM[2]);
      const sube = baslikM[3].toUpperCase();
      const alanAdi = baslikM[4].trim();
      mevcut = { program, sinif: grade + "-" + sube, grade, sube, alanAdi, ogrenciler: [] };
      colIdx = null;
      return;
    }
    if (!mevcut) return;
    const norm = cells.map(c => c.toLocaleLowerCase("tr-TR").replace(/[.\s]+/g, ""));
    const oIdx = norm.findIndex(c => c.includes("öğrenci") && c.includes("no"));
    const adIdx = norm.findIndex(c => c === "adı" || c === "adi" || c === "ad");
    if (oIdx >= 0 && adIdx >= 0) {
      colIdx = {
        okulNo: oIdx,
        ad: adIdx,
        soyad: norm.findIndex(c => c.includes("soyad")),
        cinsiyet: norm.findIndex(c => c.includes("cinsiyet")),
        pansiyon: norm.findIndex(c => c.includes("pansiyon"))
      };
      return;
    }
    if (!colIdx) return;
    const okulNo = (cells[colIdx.okulNo] || "").trim();
    if (!/^\d+$/.test(okulNo)) return;
    const ad = (cells[colIdx.ad] || "").trim();
    const soyad = colIdx.soyad >= 0 ? (cells[colIdx.soyad] || "").trim() : "";
    if (!ad && !soyad) return;
    let cinsiyet = colIdx.cinsiyet >= 0 ? (cells[colIdx.cinsiyet] || "").trim() : "";
    cinsiyet = /^(Erkek|Kız)$/i.test(cinsiyet) ? cinsiyet[0].toUpperCase() + cinsiyet.slice(1).toLowerCase() : "";
    const pansiyon = colIdx.pansiyon >= 0 ? (cells[colIdx.pansiyon] || "").trim() : "";
    mevcut.ogrenciler.push({ okulNo, ad, soyad, cinsiyet, pansiyon });
  });
  if (mevcut && mevcut.ogrenciler.length) sonuclar.push(mevcut);
  return { siniflar: sonuclar };
}
async function webImportOgrenciWord(file) {
  const rows = await webExtractWordRows(file);
  return webParseOgrenciWordRows(rows);
}

/* ---- PDF içe aktarma (pdf.js ile — Electron'daki pdf-ogrenci-parser.js'in
   parsePage'i aynen kullanılıyor; pdf.js'in getTextContent() öğeleri de
   {str, transform:[...,x,y]} biçiminde olduğu için pdf-parse'ın pagerender
   kancasıyla aynı {str,x,y} şekline çevirmek yeterli). ---- */
let webPdfWorkerYapilandirildi = false;
function webPdfWorkerYapilandir() {
  if (webPdfWorkerYapilandirildi || typeof pdfjsLib === "undefined") return;
  pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
  webPdfWorkerYapilandirildi = true;
}
async function webImportOgrenciPdf(file) {
  if (typeof pdfjsLib === "undefined") throw new Error("PDF kütüphanesi yüklenemedi — internet bağlantını kontrol et.");
  webPdfWorkerYapilandir();
  const buf = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
  const sonuclar = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const items = textContent.items
      .filter(it => it.str && it.str.trim() !== "")
      .map(it => ({ str: it.str, x: it.transform[4], y: it.transform[5] }));
    const parsed = parsePage(items);
    if (parsed) sonuclar.push(parsed);
  }
  return { siniflar: sonuclar };
}

if (typeof window !== "undefined") {
  window.webBelgeler = {
    exportExcel: webExportExcel,
    exportScheduleExcel: webExportScheduleExcel,
    exportYillikPlanExcel: webExportYillikPlanExcel,
    exportGunlukPlanExcel: webExportGunlukPlanExcel,
    exportNormKadroExcel: webExportNormKadroExcel,
    exportWord: webExportWord,
    openXlsxDialog: webOpenXlsxDialog,
    openWordDialog: webOpenWordDialog,
    openPdfDialog: webOpenPdfDialog,
    importPlanXlsx: webImportPlanXlsx,
    importEnvanterXlsx: webImportEnvanterXlsx,
    importPerformansXlsx: webImportPerformansXlsx,
    importNotOrtalamaXlsx: webImportNotOrtalamaXlsx,
    importWordTable: webImportWordTable,
    importOgrenciWord: webImportOgrenciWord,
    importOgrenciPdf: webImportOgrenciPdf
  };
}
