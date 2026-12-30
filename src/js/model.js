/* ============================================================
   VERİ MODELİ
   ------------------------------------------------------------
   Kural kaynağı: Millî Eğitim Bakanlığı Ortaöğretim Kurumları
   Yönetmeliği, Madde 88 (Koordinatör öğretmen görevlendirilmesi):
   "Bir öğretmene aynı gün için 8 saatten fazla ek ders görevi
   verilmez." Bu nedenle bir öğretmene koordinatörlük (işletme
   ziyareti) günü ayrıca okul dersi eklenmez — o gün tamamen
   koordinatörlüğe ayrılır, sadece 8 saati ücretlendirilir.
   ============================================================ */

const LS_KEY = "aok-sistem-v31";
const VERSIONS_KEY = "aok-versions-v1";
const DAYS = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"];
/* Buradan (ogretimYiliBaslangicPazartesi/formatTrTarih) normaldeki yerleri
   views.js olurdu, ama normalizeState() sayfa açılışında <script> sırasına
   göre model.js'in en başında (views.js henüz yüklenmeden) çalışıyor — bu
   iki fonksiyon aşağıdaki Pazartesi geri-doldurma bloğunda kullanıldığı için
   burada tanımlanmaları şart (yoksa her zaman sessizce atlanıp Tarih sütunu
   hep boş kalıyordu — 2026'da tespit edilen hata, bkz. CLAUDE.md). */
function formatTrTarih(d) {
  return String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + d.getFullYear();
}
function ogretimYiliBaslangicPazartesi(ogretimYili) {
  const m = /^(\d{4})/.exec(ogretimYili || "");
  if (!m) return null;
  const yil = Number(m[1]);
  const eylul14 = new Date(yil, 8, 14);
  const jsGun = eylul14.getDay(); // 0=Pazar..6=Cumartesi
  const isoGun = jsGun === 0 ? 7 : jsGun; // 1=Pazartesi..7=Pazar
  const pzt = new Date(eylul14);
  pzt.setDate(eylul14.getDate() - (isoGun - 1));
  return pzt;
}
// Her haftanın Pazartesi tarihini, kendi "Tarih Aralığı" metninden (kullanıcının
// gerçek, orijinal Excel'inden gelen, güvenilir kaynak) türetir; sadece
// ayrıştırılamazsa öğretim yılı başlangıcından doğrusal (+7 gün × hafta no)
// hesaba düşülür. normalizeState() sayfa her açıldığında bunu çağırır — AMA
// TEK BAŞINA YETMEZ: views.js'teki updateTakvimYili (Akademik Takvim'de
// "Öğretim Yılı" alanı değiştirildiğinde haftaları yeniden kuran fonksiyon)
// de haftalariOlustur() ile 40 haftayı SIRF doğrusal (+7 gün) yeniden
// ürettikten SONRA bunu tekrar çağırmalı — yoksa "Öğretim Yılı" alanına
// dokunmak (aynı yılı yeniden yazmak dahil) Yarıyıl Tatili gibi GERÇEKTE 2
// takvim haftası süren ama ızgarada TEK hafta no'suyla temsil edilen
// haftalardan sonraki TÜM yılı yeniden 1 hafta GERİYE kaydırıp düzeltilen
// hatayı (bkz. CLAUDE.md) sessizce geri getirir (gerçek testte doğrulandı:
// updateTakvimYili eskiden SADECE tatilMi/tatilAdi'yi koruyup tarihAraligi'yi
// doğrusal üretilenle eziyordu).
function turetAkademikTakvimPazartesileri(s) {
  if (!(s.akademikTakvim && s.akademikTakvim.ogretimYili && Array.isArray(s.akademikTakvim.haftalar))) return;
  const ogretimYili = s.akademikTakvim.ogretimYili;
  const baslangic = typeof ogretimYiliBaslangicPazartesi === "function" ? ogretimYiliBaslangicPazartesi(ogretimYili) : null;
  const AY_ADLARI = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const ilkGunuTarihAraligindanCikar = (tarihAraligi) => {
    // "14-18 Eylül" (aynı ay, DD-DD Ay) ve "28 Eylül - 02 Ekim" (ay
    // değişimi, DD Ay - DD Ay) biçimlerinin ikisini de karşılar — ilk
    // denemede sadece ikincisi dikkate alınıp "DD-DD Ay"daki tire ayraçlı
    // ilk sayı grubu atlanmıştı (\s+ bekleniyordu, "-" geliyordu, hiç
    // eşleşmiyordu) — bu yüzden fonksiyon HİÇBİR hafta için çalışmıyor,
    // sessizce eski doğrusal hesaba düşülüyordu (gerçek testte bulundu).
    const m = /^(\d{1,2})(?:-\d{1,2})?\s+([A-Za-zÇĞİÖŞÜçğıöşü]+)/.exec(String(tarihAraligi || "").trim());
    if (!m) return null;
    const ayIndex = AY_ADLARI.indexOf(m[2]);
    if (ayIndex < 0) return null;
    const yillar = String(ogretimYili).split("-").map(y => parseInt(y, 10));
    if (yillar.length !== 2 || !Number.isFinite(yillar[0]) || !Number.isFinite(yillar[1])) return null;
    // Eylül(8)-Aralık(11) öğretim yılının İLK yılına, Ocak(0)-Ağustos(7) İKİNCİ yılına ait.
    const yil = ayIndex >= 8 ? yillar[0] : yillar[1];
    const d = new Date(yil, ayIndex, parseInt(m[1], 10));
    return isNaN(d.getTime()) ? null : d;
  };
  s.akademikTakvim.haftalar.forEach(h => {
    const turetilen = ilkGunuTarihAraligindanCikar(h.tarihAraligi);
    if (turetilen && turetilen.getDay() === 1) {
      h.pazartesi = formatTrTarih(turetilen);
    } else if (!h.pazartesi && baslangic) {
      const pzt = new Date(baslangic);
      pzt.setDate(pzt.getDate() + (h.no - 1) * 7);
      h.pazartesi = formatTrTarih(pzt);
    }
  });
}

const KOORD_COURSE_ID = "crs-koordinatorluk";
const KOORD_BLOCK_LEN = 8;  // Madde 88: günde en fazla 8 saat ücretli koordinatörlük
const GROUP_LABELS = { psc: "Pazartesi-Salı-Çarşamba", cpc: "Çarşamba-Perşembe-Cuma", mesem: "Pazartesi-Salı-Perşembe-Cuma (MESEM)" };

const DAL_LABELS = {
  ORTAK9: "9. Sınıf Ortak",
  MBO: "Makine Bakım Onarım",
  BMI: "Bilgisayarlı Makine İmalatı",
  HERDAL: "Tüm Dallar",
  SERT: "Sertifika / Seçmeli",
  ORTAK: "Kültür Dersi",
  IDARI: "İdari Görev"
};

const GRADE_COLORS = {
  9: { bg: "#E8F1FC", ink: "#0D4A82", label: "9. Sınıf" },
  10: { bg: "#EAF5E9", ink: "#1F6B2F", label: "10. Sınıf" },
  11: { bg: "#FBEAF2", ink: "#7A2A4B", label: "11. Sınıf" },
  12: { bg: "#FCF0DC", ink: "#7A4A08", label: "12. Sınıf" },
  0: { bg: "#EEF0F4", ink: "#3C4356", label: "İdari" }
};
function gradeColor(grade) {
  return GRADE_COLORS[grade] !== undefined ? GRADE_COLORS[grade] : GRADE_COLORS[0];
}

function uid(prefix) { return prefix + Math.random().toString(36).slice(2, 9); }

function defaultState() {
  return {
    hoursPerDay: 10,
    rooms: [
      { id: "r1", name: "CAD-CAM Laboratuvarı" },
      { id: "r2", name: "İmalat Yöntemleri Atölyesi" },
      { id: "r3", name: "İmalat İşlemleri Atölyesi" },
      { id: "r4", name: "Derslik" }
    ],
    teachers: [
      { id: "t1", name: "Ali Osman Koç", timeOff: {}, hoursMode: "min", hoursTarget: 20, unvan: "Alan Şefi" },
      { id: "t2", name: "Arzu Kırıcı", timeOff: {}, hoursMode: "min", hoursTarget: 20, unvan: "Laboratuvar Şefi" },
      { id: "t3", name: "Gökhan Arslan", timeOff: {}, hoursMode: "min", hoursTarget: 20, unvan: "İmalat Yöntemleri Atölye Şefi" },
      { id: "t4", name: "Şerif Yetim", timeOff: {}, hoursMode: "min", hoursTarget: 20, unvan: "İmalat İşlemleri Atölye Şefi" },
      { id: "t5", name: "Seyit Ömer Şeker", timeOff: {}, hoursMode: "min", hoursTarget: 20, unvan: "Alan Öğretmeni" },
      { id: "t6", name: "Levent Ergin", timeOff: {}, hoursMode: "exact", hoursTarget: 6, coordEligible: false, unvan: "Teknik Müdür Yardımcısı" }
    ],
    courses: [
      { id: "c9-1", code: "MGA", name: "Mesleki Gelişim Atölyesi", dal: "ORTAK9", grade: 9, hours: 2, blocks: [2] },
      { id: "c9-2", code: "TRS", name: "Teknik Resim", dal: "ORTAK9", grade: 9, hours: 2, blocks: [2] },
      { id: "c9-3", code: "TIİ", name: "Temel İmalat İşlemleri", dal: "ORTAK9", grade: 9, hours: 8, blocks: [8] },
      { id: "c10mbo-1", code: "İYT", name: "İmalat Yöntemleri", dal: "MBO", grade: 10, hours: 6, blocks: [6] },
      { id: "c10mbo-2", code: "BOM", name: "Bakım Onarım Meslek Resmi", dal: "MBO", grade: 10, hours: 3, blocks: [3] },
      { id: "c10mbo-3", code: "ÖLÇ", name: "Ölçme ve Kontrol", dal: "MBO", grade: 10, hours: 2, blocks: [2] },
      { id: "c10mbo-4", code: "MLZ", name: "Malzeme Bilgisi", dal: "MBO", grade: 10, hours: 2, blocks: [2] },
      { id: "c11mbo-1", code: "MBO", name: "Mekanik Bakım Onarım", dal: "MBO", grade: 11, hours: 6, blocks: [6] },
      { id: "c11mbo-2", code: "OKS", name: "Otomatik Kontrol Sistemleri", dal: "MBO", grade: 11, hours: 6, blocks: [6] },
      { id: "c11mbo-3", code: "MKZ", name: "Mekanizmalar", dal: "MBO", grade: 11, hours: 3, blocks: [3] },
      { id: "c11mbo-4", code: "TEL", name: "Temel Elektrik", dal: "MBO", grade: 11, hours: 2, blocks: [2] },
      { id: "sec-3", code: "SEÇ3", name: "Seçmeli Dersler (3 Saat)", dal: "SERT", grade: 12, hours: 3, blocks: [3] },
      { id: "sec-4", code: "SEÇ4", name: "Seçmeli Dersler (4 Saat)", dal: "SERT", grade: 12, hours: 4, blocks: [4] },
      { id: "pbo-10", code: "PBO", name: "Planlama Bakım Onarım (Alan Şefi)", dal: "IDARI", grade: 0, hours: 10, blocks: [10] },
      { id: "pbo-6", code: "PBO", name: "Planlama Bakım Onarım (Atölye Şefi)", dal: "IDARI", grade: 0, hours: 6, blocks: [6] }
    ],
    classes: [
      { id: "cl-9a", name: "9-A", grade: 9, dal: "ORTAK9", maxTeachersPerCourse: 2, assignments: [
        { id: "a-9a-1", courseId: "c9-2", eligibleTeacherIds: ["t1", "t5"], teacherCount: 2, roomIds: [] },
        { id: "a-9a-2", courseId: "c9-3", eligibleTeacherIds: ["t1", "t5"], teacherCount: 2, roomIds: [] },
        { id: "a-9a-3", courseId: "c9-1", eligibleTeacherIds: ["t1", "t5"], teacherCount: 2, roomIds: [] }
      ] },
      { id: "cl-9b", name: "9-B", grade: 9, dal: "ORTAK9", maxTeachersPerCourse: 2, excludeFromDistribution: true, assignments: [] },
      { id: "cl-10a", name: "10-A", grade: 10, dal: "MBO", maxTeachersPerCourse: 3, assignments: [
        { id: "a-10a-1", courseId: "c10mbo-1", eligibleTeacherIds: ["t3", "t2", "t4"], teacherCount: 3, roomIds: [] },
        { id: "a-10a-2", courseId: "c10mbo-2", eligibleTeacherIds: ["t3", "t6"], teacherCount: 2, roomIds: [] },
        { id: "a-10a-3", courseId: "c10mbo-3", eligibleTeacherIds: ["t3", "t2", "t4"], teacherCount: 3, roomIds: [] },
        { id: "a-10a-4", courseId: "c10mbo-4", eligibleTeacherIds: ["t3", "t2", "t4"], teacherCount: 3, roomIds: [] }
      ] },
      { id: "cl-10b", name: "10-B", grade: 10, dal: "MBO", maxTeachersPerCourse: 3, excludeFromDistribution: true, assignments: [] },
      { id: "cl-11a", name: "11-A", grade: 11, dal: "MBO", maxTeachersPerCourse: 2, assignments: [
        { id: "a-11a-1", courseId: "c11mbo-1", eligibleTeacherIds: ["t1", "t5"], teacherCount: 2, roomIds: [] },
        { id: "a-11a-2", courseId: "c11mbo-2", eligibleTeacherIds: ["t2", "t4"], teacherCount: 2, roomIds: [] },
        { id: "a-11a-3", courseId: "c11mbo-3", eligibleTeacherIds: ["t5", "t6"], teacherCount: 2, roomIds: [] },
        { id: "a-11a-4", courseId: "c11mbo-4", eligibleTeacherIds: ["t1", "t5"], teacherCount: 2, roomIds: [] }
      ] },
      { id: "cl-11b", name: "11-B", grade: 11, dal: "MBO", maxTeachersPerCourse: 2, excludeFromDistribution: true, assignments: [] },
      { id: "cl-12a", name: "12-A", grade: 12, dal: "MBO", schoolDays: [], maxTeachersPerCourse: 2, assignments: [
        { id: "a-12a-1", courseId: "sec-3", eligibleTeacherIds: ["t3", "t2"], teacherCount: 2, roomIds: [] },
        { id: "a-12a-2", courseId: "sec-4", eligibleTeacherIds: ["t2", "t4"], teacherCount: 2, roomIds: [] }
      ] },
      { id: "cl-12b", name: "12-B", grade: 12, dal: "BMI", schoolDays: [], maxTeachersPerCourse: 1, assignments: [
        { id: "a-12b-1", courseId: "sec-3", eligibleTeacherIds: ["t3"], teacherCount: 1, roomIds: [] },
        { id: "a-12b-2", courseId: "sec-4", eligibleTeacherIds: ["t3"], teacherCount: 1, roomIds: [] }
      ] },
      { id: "cl-idari", name: "İdari Görevler (Alan/Atölye Şefliği)", grade: 0, dal: "IDARI", schoolDays: [0, 1, 2, 3, 4], excludeFromDistribution: true, assignments: [
        { id: "a-idari-1", courseId: "pbo-10", eligibleTeacherIds: ["t1"], teacherCount: 1, roomIds: [] },
        { id: "a-idari-2", courseId: "pbo-6", eligibleTeacherIds: ["t2"], teacherCount: 1, roomIds: [] },
        { id: "a-idari-3", courseId: "pbo-6", eligibleTeacherIds: ["t4"], teacherCount: 1, roomIds: [] },
        { id: "a-idari-4", courseId: "pbo-6", eligibleTeacherIds: ["t3"], teacherCount: 1, roomIds: [] }
      ] }
    ],
    schedule: {},
    blockedSlots: {},
    teacherBlockedSlots: {},
    coordAssignments: [],
    isletmeler: [],
    isletmeTeacherAssign: {},
    students: [],
    stajdakiOgrenciler: [],
    dalYerlestirmeOgrencileri: [],
    dalYerlestirmeKontenjanlari: {},
    akademikTakvim: null,
    yillikPlanlar: [],
    gunlukPlanlar: [],
    normKadro: { ogrenciSayilari: {}, koordinatorlukSatirlari: [] },
    toplantilar: [],
    envanter: { makineler: [] },
    durumTespitFormlari: [],
    performansKayitlari: [],
    performansAgirliklari: { dersici: [10, 10, 10, 10, 10, 30, 10, 10], odev: [10, 10, 10, 10, 10, 30, 10, 10] },
    donemRaporlari: { dersKesim: [], yaziliTeslim: [] },
    sinavHavuzu: { sorular: [] },
    sinavKagitlari: [],
    calismaKagitlari: [],
    imzaSirkuleri: [],
    kalfalikUstalik: { kayitlar: [] },
    beceriSinavi: { kayitlar: [] },
    ogrenciListesi: [],
    seflikRaporlari: [],
    sinavNotlari: [],
    performansNotlari: [],
    donemArsivi: [],
    sinavTutanaklari: [],
    adayGelmediTutanaklari: [],
    beceriSinavKagitlari: [],
    kurumBilgileri: {
      okulAdi: "Soma Mesleki ve Teknik Anadolu Lisesi",
      sehir: "SOMA",
      alanAdi: "Makine Teknolojisi Alanı",
      mudurAdi: "Ahmet Açar",
      alanSefiAdi: "Ali Osman Koç",
      alanSefiUnvani: "Makine Teknolojisi Alan Şefi",
      logo: YILLIK_PLAN_OKUL_LOGO_VARSAYILAN,
      mebLogo: YILLIK_PLAN_MEB_LOGO_VARSAYILAN
    },
    dalTanimlari: [
      { id: "dal-mbo", ad: "Makine Bakım Onarım Dalı", subeler: ["A"], renkKey: "accent" },
      { id: "dal-bmi", ad: "Bilgisayarlı Makine İmalatı Dalı", subeler: ["B"], renkKey: "teal" }
    ],
    seflikHaftalikSaatOverride: null,
    stajDevamsizlikEsigi: null,
    bakimKartlari: [],
    isletmeBelirlemeTutanaklari: [],
    rehberlikFaaliyetRaporlari: [],
    sorumlulukSinavlari: []
  };
}

function emptyState() {
  return {
    hoursPerDay: 10,
    rooms: [],
    courses: [],
    teachers: [],
    classes: [],
    schedule: {},
    blockedSlots: {},
    teacherBlockedSlots: {},
    coordAssignments: [],
    isletmeler: [],
    isletmeTeacherAssign: {},
    students: [],
    stajdakiOgrenciler: [],
    dalYerlestirmeOgrencileri: [],
    dalYerlestirmeKontenjanlari: {},
    akademikTakvim: null,
    yillikPlanlar: [],
    gunlukPlanlar: [],
    normKadro: { ogrenciSayilari: {}, koordinatorlukSatirlari: [] },
    toplantilar: [],
    envanter: { makineler: [] },
    durumTespitFormlari: [],
    performansKayitlari: [],
    performansAgirliklari: { dersici: [10, 10, 10, 10, 10, 30, 10, 10], odev: [10, 10, 10, 10, 10, 30, 10, 10] },
    donemRaporlari: { dersKesim: [], yaziliTeslim: [] },
    sinavHavuzu: { sorular: [] },
    sinavKagitlari: [],
    calismaKagitlari: [],
    imzaSirkuleri: [],
    kalfalikUstalik: { kayitlar: [] },
    beceriSinavi: { kayitlar: [] },
    ogrenciListesi: [],
    seflikRaporlari: [],
    sinavNotlari: [],
    performansNotlari: [],
    donemArsivi: [],
    sinavTutanaklari: [],
    adayGelmediTutanaklari: [],
    beceriSinavKagitlari: [],
    kurumBilgileri: {
      okulAdi: "Soma Mesleki ve Teknik Anadolu Lisesi",
      sehir: "SOMA",
      alanAdi: "Makine Teknolojisi Alanı",
      mudurAdi: "Ahmet Açar",
      alanSefiAdi: "Ali Osman Koç",
      alanSefiUnvani: "Makine Teknolojisi Alan Şefi",
      logo: YILLIK_PLAN_OKUL_LOGO_VARSAYILAN,
      mebLogo: YILLIK_PLAN_MEB_LOGO_VARSAYILAN
    },
    dalTanimlari: [],
    seflikHaftalikSaatOverride: null,
    stajDevamsizlikEsigi: null,
    bakimKartlari: [],
    isletmeBelirlemeTutanaklari: [],
    rehberlikFaaliyetRaporlari: [],
    sorumlulukSinavlari: []
  };
}

/* Bir kerelik geçiş yardımcısı: eski tek-toplam puanı, "en büyük kalan"
   yöntemiyle ağırlık oranında kriterlere dağıtır (views.js'teki
   performansPuanlariDagit ile aynı algoritma). */
function performansMigrasyonDagit(toplam, weights) {
  const total = Math.max(0, Math.min(100, Math.round(Number(toplam) || 0)));
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  const exact = weights.map(w => total * w / totalWeight);
  const result = exact.map(Math.floor);
  let kalan = total - result.reduce((a, b) => a + b, 0);
  const siraliIndeksler = weights.map((w, i) => i).sort((a, b) => (exact[b] - result[b]) - (exact[a] - result[a]));
  for (let i = 0; i < kalan; i++) result[siraliIndeksler[i % siraliIndeksler.length]] += 1;
  return result;
}

function normalizeState(s) {
  s.hoursPerDay = 10;
  if (!s.schedule || typeof s.schedule !== "object") s.schedule = {};
  // Ders Programı — "Program 1/2/3..." adlı birden fazla ders dağıtım
  // denemesi tutulabilsin diye: öğretmen/sınıf/ders havuzu/koordinatörlük
  // HEP ORTAK kalır, sadece S.schedule'ın kendisi program başına ayrı
  // saklanır. S.schedule her zaman aktif programın canlı çalışma kopyasıdır;
  // save() her seferinde onu aktif programın içine senkronize eder.
  if (!Array.isArray(s.schedulePrograms) || s.schedulePrograms.length === 0) {
    const id = uid("prog");
    s.schedulePrograms = [{ id, name: "Program 1", schedule: JSON.parse(JSON.stringify(s.schedule)) }];
    s.activeScheduleProgramId = id;
  }
  if (!s.activeScheduleProgramId || !s.schedulePrograms.some(p => p.id === s.activeScheduleProgramId)) {
    s.activeScheduleProgramId = s.schedulePrograms[0].id;
  }
  if (!s.blockedSlots) s.blockedSlots = {};
  if (!s.teacherBlockedSlots) s.teacherBlockedSlots = {};
  if (!s.coordAssignments) s.coordAssignments = [];
  if (!s.isletmeler) s.isletmeler = [];
  s.isletmeler.forEach(isl => {
    if (!isl.kontenjanlar || typeof isl.kontenjanlar !== "object") isl.kontenjanlar = {};
    if (typeof isl.talep !== "string") isl.talep = "";
    if (typeof isl.adres !== "string") isl.adres = "";
    if (!isl.talepFormuSayilari || typeof isl.talepFormuSayilari !== "object") isl.talepFormuSayilari = {};
    // "BMİ" (noktalı İ) altında girilmiş eski kontenjan sayıları varsa
    // "BMI" (düz I) anahtarına taşı — bkz. öğrenci dal düzeltmesi yukarıda.
    if (isl.kontenjanlar["BMİ"] !== undefined) {
      if (isl.kontenjanlar["BMI"] === undefined) isl.kontenjanlar["BMI"] = isl.kontenjanlar["BMİ"];
      delete isl.kontenjanlar["BMİ"];
    }
  });
  if (!s.isletmeTeacherAssign) s.isletmeTeacherAssign = {};
  if (!Array.isArray(s.students)) s.students = [];
  s.students.forEach(st => {
    if (typeof st.not !== "string") st.not = st.not !== undefined && st.not !== null ? String(st.not) : "";
    if (typeof st.tercihler !== "string") st.tercihler = "";
    if (typeof st.istemiyor !== "string") st.istemiyor = "";
    if (typeof st.yerlestirmeSirasi !== "string") st.yerlestirmeSirasi = "";
    // Eskiden bazı öğrenci kayıtlarında "BMİ" (noktalı İ), S.classes'ta ise
    // "BMI" (düz I) yazılmıştı — aynı dal iki farklı anahtar altında
    // bölünüp işletme kontenjanı eşleşmesini bozuyordu.
    if (st.dal === "BMİ") st.dal = "BMI";
  });
  // Kullanıcı isteği (2026 Aralık): atölye/mesleki ana dersler GÜN İÇİNDE/
  // ARASINDA bölünmesin — öğrenciler alanımıza geldiğinde ardı ardına vakit
  // geçirsin, programı parçalanmasın. Bu 4 ders eskiden 2 eşit bloğa (ör.
  // Temel İmalat İşlemleri 8 saat → [4,4]) bölünmüş tanımlanmıştı, bu da
  // gerçek kayıtlı veride (ör. Ali Osman Koç'un haftalık programı) dersin
  // 2 FARKLI güne (Perşembe + Cuma) dağılmasına yol açtığı doğrulandı.
  // Artık TEK blok (course.hours ile aynı) olarak tanımlanıyor — yeni
  // kurulumlarda defaultState() zaten böyle, burada var olan kayıtlı
  // derslerde de aynı şekilde düzeltiliyor. Sadece toplam saat hâlâ
  // tutuyorsa (kullanıcı hours'u elle değiştirmemişse) dokunuluyor —
  // aksi halde olası bir özelleştirmeyi ezmemek için atlanıyor.
  if (Array.isArray(s.courses)) {
    const BOLUNMEYECEK_DERS_IDLERI = ["c9-3", "c10mbo-1", "c11mbo-1", "c11mbo-2"];
    s.courses.forEach(c => {
      if (BOLUNMEYECEK_DERS_IDLERI.includes(c.id) && Array.isArray(c.blocks) && c.blocks.length > 1 &&
          c.blocks.reduce((sum, b) => sum + b, 0) === c.hours) {
        c.blocks = [c.hours];
      }
    });
  }
  if (!Array.isArray(s.stajdakiOgrenciler)) s.stajdakiOgrenciler = [];
  s.stajdakiOgrenciler.forEach(st => {
    // Aynı "BMİ" (noktalı İ) / "BMI" (düz I) karışıklığı bu serbest metin
    // dal alanında da (sdo-dal input) oluşabiliyordu — bkz. yukarıdaki
    // S.students düzeltmesiyle aynı neden.
    if (st.dal === "BMİ") st.dal = "BMI";
    if (typeof st.sorumluOgretmenId !== "string") st.sorumluOgretmenId = "";
    // Devamsızlık'ta okul/işletme gününü otomatik belirlemek için — boş
    // bırakılırsa işletmenin Koordinatörlük gün grubu (tek anlamlıysa) esas
    // alınır, işletme birden fazla gruba aitse (bazı işletmeler hem
    // Pzt-Salı-Çar hem Çar-Per-Cum öğrencisi alıyor) bu alan hangi grubu
    // TAKİP ETTİĞİNİ netleştirir (bkz. stajTakipOtomatikDurum, views.js).
    if (typeof st.gunGrubu !== "string") st.gunGrubu = "";
    // Aynı işletmede hem okul-temelli (AMP — Anadolu Meslek Programı)
    // hem de işletme-temelli (MESEM — Mesleki Eğitim Merkezi) öğrenci
    // olabiliyor; ikisinin Dönem Not Fişi çıktısı AYRI alınmak isteniyor
    // (kullanıcı isteği, 2026 Aralık). Bağımsız, elle değiştirilebilir bir
    // alan — ama ilk migrasyonda kör "AMP" varsayımı yerine, zaten var olan
    // Gün Grubu bilgisinden (GROUP_LABELS'taki "mesem" grubu, bkz. yukarı —
    // işletme tek gruba aitse otomatik, değilse öğrencinin kendi seçimi)
    // akıllıca tahmin ediliyor; sonradan elle düzeltilebilir.
    if (st.program !== "AMP" && st.program !== "MESEM") {
      const isl = s.isletmeler.find(i => i.name === st.isletme);
      const islGruplari = (isl && isl.groups) || [];
      const efektifGrup = st.gunGrubu || (islGruplari.length === 1 ? islGruplari[0] : "");
      st.program = efektifGrup === "mesem" ? "MESEM" : "AMP";
    }
    if (!st.devamsizlik || typeof st.devamsizlik !== "object") st.devamsizlik = {};
    // İşletme Geçmişi (2026 Aralık, kullanıcı isteği — bkz. views.js'teki
    // stajTakipIsletmeSegmentleri/stajTakipIsletmeGecisiUygula): bir öğrenci
    // yıl içinde işletme değiştirirse (fesih + yeni işletmeye başlama),
    // başlangıç/bitiş tarihli segment listesi burada tutulur. Boş dizi =
    // "hiç değiştirmedi", st.isletme (tekil alan) geçerli — geriye dönük
    // UYUMLULUK için varsayılan boş dizidir, mevcut hiçbir öğrenciyi
    // etkilemez (views.js'teki segment fonksiyonları isletmeGecmisi boşsa
    // st.isletme'yi SINIRSIZ tek segment gibi ele alır).
    if (!Array.isArray(st.isletmeGecmisi)) st.isletmeGecmisi = [];
    // Devamsızlık verisinden BAĞIMSIZ, salt "sorumlu öğretmen bu ayı
    // gözden geçirdi mi" işareti (kullanıcı isteği, 2026 Aralık — bkz.
    // stajTakipDevamKontrolOnayla, views.js). {"YYYY-MM": {ogretmenId,
    // ogretmenAd, tarih}} şeklinde — "hangi öğretmen kontrol etti"
    // sorusuna cevap versin diye (2026 Aralık, ikinci güncelleme). Eski
    // kayıtlardaki ham `true` değeri de (stajTakipDevamKontrolBilgisi,
    // views.js) geriye dönük uyumlu okunur, migrasyon gerekmez.
    if (!st.devamKontrol || typeof st.devamKontrol !== "object") st.devamKontrol = {};
    if (!st.notFisi || typeof st.notFisi !== "object") st.notFisi = {};
    ["1", "2"].forEach(d => {
      if (!st.notFisi[d] || typeof st.notFisi[d] !== "object") st.notFisi[d] = {};
      const nf = st.notFisi[d];
      // (2026 Aralık, kullanıcı isteği: resmi Dönem Not Fişi'nde Temrin ve
      // İş-Hizmet her biri İKİ ayrı ölçüm — eski tek alanlı "temrin"/
      // "isHizmet" kayıtları (varsa, gerçek girilmiş not kaybolmasın diye)
      // birinci ölçüme (temrin1/isHizmet1) taşınıyor, ikincisi boş kalıyor.
      if (typeof nf.temrin === "string" && nf.temrin !== "" && typeof nf.temrin1 !== "string") nf.temrin1 = nf.temrin;
      if (typeof nf.isHizmet === "string" && nf.isHizmet !== "" && typeof nf.isHizmet1 !== "string") nf.isHizmet1 = nf.isHizmet;
      delete nf.temrin;
      delete nf.isHizmet;
      ["temrin1", "temrin2", "isHizmet1", "isHizmet2", "proje", "deney", "telafiPuani", "beceriYarismasiPuani"].forEach(f => {
        if (typeof nf[f] !== "string") nf[f] = "";
      });
      if (typeof nf.telafiYok !== "boolean") nf.telafiYok = false;
      if (typeof nf.beceriYok !== "boolean") nf.beceriYok = false;
    });
  });
  // Dal Yerleştirme: 10. sınıfa geçerken dal seçimi yapacak 9. sınıf
  // öğrencilerinin planlaması — "Staj Yerleştirme" (S.students) ile AYNI
  // desen, ama hedefi bir işletme değil S.dalTanimlari'ndaki bir dal.
  if (!Array.isArray(s.dalYerlestirmeOgrencileri)) s.dalYerlestirmeOgrencileri = [];
  s.dalYerlestirmeOgrencileri.forEach(st => {
    if (typeof st.not !== "string") st.not = "";
    if (typeof st.tercihler !== "string") st.tercihler = "";
    if (typeof st.atananDal !== "string") st.atananDal = "";
    if (typeof st.yerlestirmeSirasi !== "string") st.yerlestirmeSirasi = "";
  });
  if (!s.dalYerlestirmeKontenjanlari || typeof s.dalYerlestirmeKontenjanlari !== "object") s.dalYerlestirmeKontenjanlari = {};
  // Şeflik haftalık saat girişi normalde Ders Programı'ndaki "Planlama Bakım
  // Onarım (Alan Şefi)" dersinin zamanlayıcıda hangi güne/kaç saat
  // bloklandığından okunur (bkz. alanSefiGunlukSaatler, views.js) — ama bu
  // ders dağıtılmamışsa kullanıcı karmaşık zamanlayıcıya girmek zorunda
  // kalıyordu. Bu, doğrudan 5 günlük (Pzt-Cuma) bir sayı dizisi girilerek o
  // taramayı atlayan isteğe bağlı bir geçersiz kılmadır; boş/null ise eski
  // davranış (zamanlayıcıdan okuma) değişmeden sürer.
  if (s.seflikHaftalikSaatOverride !== null && !(Array.isArray(s.seflikHaftalikSaatOverride) && s.seflikHaftalikSaatOverride.length === 5)) {
    s.seflikHaftalikSaatOverride = null;
  }
  if (!Array.isArray(s.isletmeBelirlemeTutanaklari)) s.isletmeBelirlemeTutanaklari = [];
  s.isletmeBelirlemeTutanaklari.forEach(t => {
    if (!Array.isArray(t.isletmeler)) t.isletmeler = [];
    if (!Array.isArray(t.katilimcilar)) t.katilimcilar = [];
  });
  if (!Array.isArray(s.rehberlikFaaliyetRaporlari)) s.rehberlikFaaliyetRaporlari = [];
  s.rehberlikFaaliyetRaporlari.forEach(r => {
    if (!Array.isArray(r.haftalar)) r.haftalar = [];
    if (typeof r.veliToplantiSayisi !== "string") r.veliToplantiSayisi = "";
    if (typeof r.yonlendirilenKizSayisi !== "string") r.yonlendirilenKizSayisi = "";
    if (typeof r.yonlendirilenErkekSayisi !== "string") r.yonlendirilenErkekSayisi = "";
  });
  if (!Array.isArray(s.sorumlulukSinavlari)) s.sorumlulukSinavlari = [];
  s.sorumlulukSinavlari.forEach(sn => {
    if (!Array.isArray(sn.kriterler)) sn.kriterler = [];
    sn.kriterler.forEach(k => { if (!k.id) k.id = uid("ssk"); });
    ["dersAdi", "sinifSube", "okulNo", "ogrenciAdi", "sinavTarihi", "sinavSaati", "sinavKonusu", "sinavSuresi",
     "ogrenmeBirimi", "donem", "aracGerecler", "islemSirasi", "cevapAnahtari",
     "komisyonUyesi1", "komisyonUyesi2", "komisyonBaskani", "sonuc"].forEach(f => {
      if (typeof sn[f] !== "string") sn[f] = "";
    });
  });
  if (!Array.isArray(s.bakimKartlari)) s.bakimKartlari = [];
  s.bakimKartlari.forEach(k => {
    if (!k.durumlar || typeof k.durumlar !== "object") k.durumlar = {};
    if (!k.tarihler || typeof k.tarihler !== "object") k.tarihler = {};
    if (typeof k.aciklama !== "string") k.aciklama = "";
    if (typeof k.imzaOgretmeni !== "string") k.imzaOgretmeni = "";
    if (typeof k.ay !== "string") k.ay = "";
    if (typeof k.olusturmaTarihi !== "string") k.olusturmaTarihi = "";
  });
  if (typeof s.eskiSistemKaldirildi !== "boolean") s.eskiSistemKaldirildi = false;
  if (s.stajDevamsizlikEsigi === undefined) s.stajDevamsizlikEsigi = null;
  if (s.akademikTakvim === undefined) s.akademikTakvim = null;
  if (s.akademikTakvim && (!s.akademikTakvim.sinavTarihleri || typeof s.akademikTakvim.sinavTarihleri !== "object")) {
    s.akademikTakvim.sinavTarihleri = { d1s1: "", d1s2: "", d2s1: "", d2s2: "" };
  }
  if (s.akademikTakvim) {
    const st = s.akademikTakvim.sinavTarihleri;
    if (typeof st.d1pt !== "string") st.d1pt = "";
    if (typeof st.d2pt !== "string") st.d2pt = "";
  }
  if (s.akademikTakvim && (!s.akademikTakvim.onemliGunler || typeof s.akademikTakvim.onemliGunler !== "object")) {
    s.akademikTakvim.onemliGunler = { d1: [], d2: [] };
  }
  if (s.akademikTakvim) {
    const og = s.akademikTakvim.onemliGunler;
    if (!Array.isArray(og.d1)) og.d1 = [];
    if (!Array.isArray(og.d2)) og.d2 = [];
    while (og.d1.length < 6) og.d1.push("");
    while (og.d2.length < 6) og.d2.push("");
    // Varsayılan veri dosyasındaki bir hazırlama hatası yüzünden "1./2.
    // Yarıyıl Başlangıcı" alanları diğerleri gibi "GG.AA.YYYY" değil, ham
    // "YYYY-AA-GG SS:DD:SS" metni olarak gelmişti (Yıllık Plan belge
    // başlığında ve Önemli Gün ve Haftalar tablosunda çirkin/tutarsız
    // görünüyordu — gerçek PDF'te tespit edildi). Bir kereliğine düzeltiyoruz.
    const isoTarihDuzelt = v => {
      const m = typeof v === "string" && v.match(/^(\d{4})-(\d{2})-(\d{2}) \d{2}:\d{2}:\d{2}$/);
      return m ? `${m[3]}.${m[2]}.${m[1]}` : v;
    };
    og.d1 = og.d1.map(isoTarihDuzelt);
    og.d2 = og.d2.map(isoTarihDuzelt);
  }
  if (s.akademikTakvim && !Array.isArray(s.akademikTakvim.haftalar)) s.akademikTakvim.haftalar = [];
  // Kullanıcı isteği (2026 Aralık): haftalık tatil işaretlemesi (haftalar[]
  // .tatilMi) zaten var, ama bazen TEK BİR GÜN için istisna gerekiyor —
  // ör. "o gün öğrencileri staja göndermedik, okulda tuttuk" ya da MEB
  // ara tatili son anda bir gün uzattı/kısalttı — bütün bir haftayı tatil
  // yapmak doğru değil, sadece o tek tarihi "kapalı" işaretlemek lazım.
  // Devamsızlık'ta bu tarihler resmiTatil ile AYNI şekilde (kapalı, boş
  // hücre) davranır — bkz. stajTakipOtomatikDurum, views.js.
  if (s.akademikTakvim && !Array.isArray(s.akademikTakvim.ozelKapaliGunler)) s.akademikTakvim.ozelKapaliGunler = [];
  if (!Array.isArray(s.yillikPlanlar)) s.yillikPlanlar = [];
  if (!Array.isArray(s.gunlukPlanlar)) s.gunlukPlanlar = [];
  // Kullanıcının kendi YILLIK_PLANLAR.xlsx dosyasından bir kez ayrıştırılıp
  // uygulamaya gömülmüş varsayılan Çalışma Yılı + ders planları — sadece bu
  // alanlar daha önce hiç doldurulmamışsa (ilk açılışta) otomatik yüklenir;
  // kullanıcı isterse "Excel Yükle" ile kendi güncel dosyasıyla üzerine yazar.
  if (!s.seededYillikPlanIcerik) {
    s.seededYillikPlanIcerik = true;
    const varsayilan = (typeof YILLIK_PLAN_VARSAYILAN_ICERIK !== "undefined") ? YILLIK_PLAN_VARSAYILAN_ICERIK : null;
    if (varsayilan) {
      if (varsayilan.takvim && (!s.akademikTakvim || !s.akademikTakvim.ogretimYili)) {
        s.akademikTakvim = JSON.parse(JSON.stringify(varsayilan.takvim));
      }
      (varsayilan.yillikPlanlar || []).forEach(p => {
        const varMi = s.yillikPlanlar.some(x =>
          (x.ders || "").toLocaleLowerCase("tr-TR") === p.ders.toLocaleLowerCase("tr-TR") &&
          (x.sinif || "").toLocaleLowerCase("tr-TR") === p.sinif.toLocaleLowerCase("tr-TR"));
        if (!varMi) s.yillikPlanlar.push(Object.assign({ id: uid("yp") }, JSON.parse(JSON.stringify(p))));
      });
    }
  }
  s.yillikPlanlar.forEach(p => {
    if (!p.id) p.id = uid("yp");
    // Eski sürümde her yıllık plan kendi "haftalar" dizisini (tarihi de içeren,
    // bağımsız bir kopya) tutuyordu. Artık tarih/tatil bilgisi HER ZAMAN
    // S.akademikTakvim.haftalar'dan canlı okunuyor (Çalışma Yılı'nda bir
    // tarih değişince bütün ders sayfaları otomatik güncellensin diye);
    // her plan sadece o haftanın içeriğini (kazanım/konu/yöntem/araç/
    // değerlendirme) hafta NUMARASINA göre saklıyor. Eski verideki tarihi,
    // akademik takvimdeki aynı tarih aralığına sahip haftanın numarasıyla
    // eşleştirip içeriği oraya taşıyoruz; eşleşme bulunamazsa sıradaki
    // numarayı kullanırız — içerik hiçbir durumda kaybolmaz.
    if (!p.haftaIcerik || typeof p.haftaIcerik !== "object") {
      p.haftaIcerik = {};
      if (Array.isArray(p.haftalar)) {
        const takvimHaftalari = (s.akademikTakvim && Array.isArray(s.akademikTakvim.haftalar)) ? s.akademikTakvim.haftalar : [];
        p.haftalar.forEach((h, i) => {
          const hasContent = h.kazanimlar || h.konular || h.yontem || h.arac || h.degerlendirme;
          if (!hasContent) return;
          const eslesen = takvimHaftalari.find(tk => tk.tarihAraligi && tk.tarihAraligi === h.tarih);
          const no = eslesen ? eslesen.no : (i + 1);
          p.haftaIcerik[no] = {
            kazanimlar: h.kazanimlar || "", konular: h.konular || "",
            yontem: h.yontem || "", arac: h.arac || "", degerlendirme: h.degerlendirme || ""
          };
        });
      }
    }
    delete p.haftalar;
    // Excel İndir artık kullanıcının orijinal YILLIK_PLANLAR.xlsx dosyasını
    // şablon olarak kullanıp sadece değişen hücreleri güncelliyor — bunun
    // için hangi sayfadan geldiğini bilmesi gerekiyor. Daha önce (bu alan
    // eklenmeden önce) içe aktarılmış planlarda eksikse, gömülü varsayılan
    // içerikten ders+sınıf eşleşmesiyle geriye dönük tamamlanıyor.
    if (typeof p.kaynakSayfaAdi !== "string") {
      const varsayilan = (typeof YILLIK_PLAN_VARSAYILAN_ICERIK !== "undefined") ? YILLIK_PLAN_VARSAYILAN_ICERIK : null;
      const eslesen = varsayilan && (varsayilan.yillikPlanlar || []).find(v =>
        (v.ders || "").toLocaleLowerCase("tr-TR") === (p.ders || "").toLocaleLowerCase("tr-TR") &&
        (v.sinif || "").toLocaleLowerCase("tr-TR") === (p.sinif || "").toLocaleLowerCase("tr-TR"));
      p.kaynakSayfaAdi = (eslesen && eslesen.kaynakSayfaAdi) || "";
    }
  });
  // Kullanıcının kendi GÜNLÜK_PLANLAR.xlsx dosyasından bir kez ayrıştırılıp
  // gömülmüş varsayılan içerik — Yıllık Plan'la aynı mantık, sadece bu
  // alanlar daha önce hiç doldurulmamışsa otomatik yüklenir. Takvim Yıllık
  // Plan'la ortak (S.akademikTakvim) olduğu için burada tekrar yazılmıyor.
  if (!s.seededGunlukPlanIcerik) {
    s.seededGunlukPlanIcerik = true;
    const varsayilan = (typeof GUNLUK_PLAN_VARSAYILAN_ICERIK !== "undefined") ? GUNLUK_PLAN_VARSAYILAN_ICERIK : null;
    if (varsayilan) {
      (varsayilan.gunlukPlanlar || []).forEach(p => {
        const varMi = s.gunlukPlanlar.some(x =>
          (x.ders || "").toLocaleLowerCase("tr-TR") === p.ders.toLocaleLowerCase("tr-TR") &&
          (x.sinif || "").toLocaleLowerCase("tr-TR") === p.sinif.toLocaleLowerCase("tr-TR"));
        if (!varMi) s.gunlukPlanlar.push(Object.assign({ id: uid("gp") }, JSON.parse(JSON.stringify(p))));
      });
    }
  }
  s.gunlukPlanlar.forEach(p => {
    if (!p.id) p.id = uid("gp");
    // Eski sürümde her günlük plan "kayitlar" adında, tarihi elle girilen
    // bağımsız bir dizi tutuyordu. Artık Yıllık Plan'daki gibi tarih HER
    // ZAMAN S.akademikTakvim.haftalar + dersGunu'ndan canlı hesaplanıyor;
    // içerik hafta NUMARASINA göre saklanıyor. Eski kayıtlar sırayla
    // (1. kayıt = 1. hafta) yeni yapıya taşınıyor — içerik kaybolmuyor.
    if (!p.haftaIcerik || typeof p.haftaIcerik !== "object") {
      p.haftaIcerik = {};
      if (Array.isArray(p.kayitlar)) {
        p.kayitlar.forEach((k, i) => {
          const hasContent = k.konu || k.kazanim || k.giris || k.gelisme || k.sonuc || k.yontem || k.arac || k.olcme;
          if (!hasContent) return;
          p.haftaIcerik[i + 1] = {
            konu: k.konu || "", kazanim: k.kazanim || "", giris: k.giris || "", gelisme: k.gelisme || "",
            sonuc: k.sonuc || "", yontem: k.yontem || "", arac: k.arac || "", olcme: k.olcme || ""
          };
        });
      }
    }
    delete p.kayitlar;
    if (typeof p.dersGunu !== "string") p.dersGunu = "";
    // Excel İndir de Yıllık Plan gibi kullanıcının orijinal dosyasını şablon
    // olarak kullanıyor — hangi sayfadan geldiğini bilmesi gerekiyor.
    if (typeof p.kaynakSayfaAdi !== "string") {
      const varsayilan = (typeof GUNLUK_PLAN_VARSAYILAN_ICERIK !== "undefined") ? GUNLUK_PLAN_VARSAYILAN_ICERIK : null;
      const eslesen = varsayilan && (varsayilan.gunlukPlanlar || []).find(v =>
        (v.ders || "").toLocaleLowerCase("tr-TR") === (p.ders || "").toLocaleLowerCase("tr-TR") &&
        (v.sinif || "").toLocaleLowerCase("tr-TR") === (p.sinif || "").toLocaleLowerCase("tr-TR"));
      p.kaynakSayfaAdi = (eslesen && eslesen.kaynakSayfaAdi) || "";
    }
  });
  // Her haftanın Pazartesi tarihini "Tarih Aralığı" metninden türetir (bkz.
  // turetAkademikTakvimPazartesileri tanımındaki not — bilinen hata/düzeltme
  // geçmişi ve CLAUDE.md'deki "Bilinen, düzeltilmiş bir hata" bölümü).
  turetAkademikTakvimPazartesileri(s);
  // Mesleki Gelişim Atölyesi (AMP 9A) için gerçek Türkiye Yüzyılı Maarif
  // Modeli (2026) yıllık planı hazır — bu dersi bir kereliğine "Maarif
  // Model"e taşıyıp gerçek içerikle dolduruyoruz. Diğer tüm dersler ve
  // "Eski Sistem" hiçbir şekilde etkilenmiyor; kullanıcı Teknik Resim ve
  // Temel İmalat için içerik hazırladığında aynı desenle eklenecek.
  if (!s.meslekiGelisimMaarifModeleGecti2026) {
    s.meslekiGelisimMaarifModeleGecti2026 = true;
    const mg = s.yillikPlanlar.find(p =>
      (p.ders || "").toLocaleLowerCase("tr-TR") === "mesleki gelişim atölyesi" &&
      (p.sinif || "").toLocaleLowerCase("tr-TR") === "amp 9a");
    if (mg && typeof YILLIK_PLAN_MAARIF_MG9_VERI !== "undefined") {
      mg.sistem = "maarif";
      mg.kaynakSayfaAdi = "";
      mg.haftaIcerik = JSON.parse(JSON.stringify(YILLIK_PLAN_MAARIF_MG9_VERI));
    }
  }
  // İlk aktarımda Ölçme-Değerlendirme sadece araç isimlerinin listesiydi
  // (ör. "Öğrenme günlüğü, Çıkış kartı...") ve Ders Saati "1+1" gibi
  // dağınık yazılmıştı. Resmi çerçeve programındaki gerçek paragrafları
  // ve Makine ve Tasarım Teknolojisi alanına uyarlanmış Farklılaştırma
  // örnekleriyle değiştirip Ders Saati'ni sadeleştiriyoruz — bir
  // kereliğine; kullanıcı sonradan elle değiştirirse bir daha ezilmez.
  if (!s.meslekiGelisimOlcmeDegerlendirmeGuncellendi2026) {
    s.meslekiGelisimOlcmeDegerlendirmeGuncellendi2026 = true;
    const mg2 = s.yillikPlanlar.find(p =>
      (p.ders || "").toLocaleLowerCase("tr-TR") === "mesleki gelişim atölyesi" &&
      (p.sinif || "").toLocaleLowerCase("tr-TR") === "amp 9a" && p.sistem === "maarif");
    if (mg2 && typeof YILLIK_PLAN_MAARIF_MG9_VERI !== "undefined") {
      mg2.haftaIcerik = JSON.parse(JSON.stringify(YILLIK_PLAN_MAARIF_MG9_VERI));
    }
  }
  // Bulunan hata: içerik dosyası haftaları 1'den 37'ye kadar SIRA numarasıyla
  // (tatil haftaları hiç sayılmadan) anahtarlanmıştı, ama ekran/PDF/Word/Excel
  // her zaman GERÇEK takvim hafta numarasıyla (S.akademikTakvim.haftalar[].no)
  // arıyor. Üç tatil haftasından (1. dönem ara tatil, yarıyıl tatili, 2. dönem
  // ara tatil) sonraki HER hafta bu yüzden bir öncekinin içeriğini gösteriyordu
  // ve son 3 hafta (07-11/14-18/21-25 Haziran) tamamen BOŞ kalıyordu. İçerik
  // dosyası artık gerçek takvim numarasıyla anahtarlı olarak yeniden üretildi;
  // bir kereliğine üzerine yazıyoruz.
  if (!s.meslekiGelisimHaftaNumaralariDuzeltildi2026) {
    s.meslekiGelisimHaftaNumaralariDuzeltildi2026 = true;
    const mg3 = s.yillikPlanlar.find(p =>
      (p.ders || "").toLocaleLowerCase("tr-TR") === "mesleki gelişim atölyesi" &&
      (p.sinif || "").toLocaleLowerCase("tr-TR") === "amp 9a" && p.sistem === "maarif");
    if (mg3 && typeof YILLIK_PLAN_MAARIF_MG9_VERI !== "undefined") {
      mg3.haftaIcerik = JSON.parse(JSON.stringify(YILLIK_PLAN_MAARIF_MG9_VERI));
    }
  }
  // Teknik Resim (AMP 9A) için de gerçek Türkiye Yüzyılı Maarif Modeli
  // (2026) yıllık planı hazır — Mesleki Gelişim Atölyesi'nde kurulan AYNI
  // desenle: resmi Ders Bilgi Formu'nun 5 öğrenme birimi/modül süre
  // tablosuna göre (4+5+16+7+5=37 hafta) haftalara dağıtılmış içerik,
  // Ölçme-Değerlendirme resmi paragraftan ünite başına bölünmüş, Ders
  // Saati resmi belgedeki "Haftalık 2 Ders Saati"ne göre düzeltilmiş
  // (eski veride yanlışlıkla "3 SAAT" yazılıydı).
  if (!s.teknikResimMaarifModeleGecti2026) {
    s.teknikResimMaarifModeleGecti2026 = true;
    const tr = s.yillikPlanlar.find(p =>
      (p.ders || "").toLocaleLowerCase("tr-TR") === "teknik resim" &&
      (p.sinif || "").toLocaleLowerCase("tr-TR") === "amp 9a");
    if (tr && typeof YILLIK_PLAN_MAARIF_TR9_VERI !== "undefined") {
      tr.sistem = "maarif";
      tr.kaynakSayfaAdi = "";
      tr.dersSaati = "2 SAAT";
      tr.haftaIcerik = JSON.parse(JSON.stringify(YILLIK_PLAN_MAARIF_TR9_VERI));
    }
  }
  // Temel İmalat İşlemleri (AMP 9A) — aynı desen, resmi Ders Bilgi
  // Formu'nun 8 öğrenme birimi/modül süre tablosuna göre (1+2+8+3+2+2+9+10=37
  // hafta) dağıtılmış içerik. Ders Saati resmi belgedeki "Haftalık 8 Ders
  // Saati"ne göre düzeltilmiş (eski veride yanlışlıkla "6 SAAT" yazılıydı).
  if (!s.temelImalatMaarifModeleGecti2026) {
    s.temelImalatMaarifModeleGecti2026 = true;
    const tii = s.yillikPlanlar.find(p =>
      (p.ders || "").toLocaleLowerCase("tr-TR") === "temel imalat işlemleri" &&
      (p.sinif || "").toLocaleLowerCase("tr-TR") === "amp 9a");
    if (tii && typeof YILLIK_PLAN_MAARIF_TII9_VERI !== "undefined") {
      tii.sistem = "maarif";
      tii.kaynakSayfaAdi = "";
      tii.dersSaati = "8 SAAT";
      tii.haftaIcerik = JSON.parse(JSON.stringify(YILLIK_PLAN_MAARIF_TII9_VERI));
    }
  }
  // Bilgisayarlı Makine İmalatı Dalı (AMP, "B" şubeler) — 10. ve 11. sınıf
  // zorunlu (dal/meslek) derslerinin "eski düzen" Yıllık Plan içeriği, aynı
  // desen: seededYillikPlanIcerik'in kendisi daha önce (ilk açılışta) bir
  // kere çalışıp kapandığı için kullanıcının GERÇEK S.yillikPlanlar'ına
  // bedavaya binmiyor — ayrı, bir kerelik bir bayrakla, "ders+sınıf yoksa
  // ekle" mantığıyla ekleniyor (bkz. yillik-plan-bmi-zorunlu-veri.js'teki
  // ayrıntılı not — 12. sınıfta bu dala özel zorunlu ders yok, kasıtlı).
  if (!s.bilgisayarliMakineImalatiZorunluEklendi2026) {
    s.bilgisayarliMakineImalatiZorunluEklendi2026 = true;
    if (typeof YILLIK_PLAN_BMI_ZORUNLU_VERI !== "undefined") {
      YILLIK_PLAN_BMI_ZORUNLU_VERI.forEach(p => {
        const varMi = s.yillikPlanlar.some(x =>
          (x.ders || "").toLocaleLowerCase("tr-TR") === p.ders.toLocaleLowerCase("tr-TR") &&
          (x.sinif || "").toLocaleLowerCase("tr-TR") === p.sinif.toLocaleLowerCase("tr-TR"));
        if (!varMi) s.yillikPlanlar.push(Object.assign({ id: uid("yp") }, JSON.parse(JSON.stringify(p))));
      });
    }
  }
  // Bilgisayarlı Makine İmalatı Dalı — Ders Havuzu'na (S.courses, Ders
  // Programı/zamanlayıcının kullandığı gerçek ders kataloğu) 10-11. sınıf
  // ZORUNLU dersleri ekler — kullanıcı isteği: "Ders havuzuna da ekleyelim
  // dersleri ama seçmeli olanları ekleme, onları gerek duyarsam ben manuel
  // eklerim" (Yıllık Plan'a zaten TÜMÜ eklenmişti, bu AYRI bir sistem).
  // Saatler/kodlar resmi çerçeve çizelgesiyle (sayfa 14) birebir aynı.
  if (!s.bilgisayarliMakineImalatiDersHavuzunaEklendi2026) {
    s.bilgisayarliMakineImalatiDersHavuzunaEklendi2026 = true;
    [
      { code: "BDÇ", name: "Bilgisayar Destekli Çizim", grade: 10, hours: 3 },
      { code: "MMR", name: "Makine Meslek Resmi", grade: 10, hours: 3 },
      { code: "İMİ", name: "İmalat İşlemleri", grade: 10, hours: 7 },
      { code: "CAD", name: "Bilgisayar Destekli Tasarım (CAD)", grade: 11, hours: 4 },
      { code: "CNC", name: "Bilgisayar Kontrollü Üretim (CNC-CAM)", grade: 11, hours: 9 },
      { code: "YİY", name: "Yenilikçi İmalat Yöntemleri", grade: 11, hours: 4 }
    ].forEach(c => {
      const varMi = s.courses.some(x => (x.name || "").toLocaleLowerCase("tr-TR") === c.name.toLocaleLowerCase("tr-TR"));
      if (!varMi) s.courses.push({ id: uid("crs"), code: c.code, name: c.name, dal: "BMI", grade: c.grade, hours: c.hours, blocks: [c.hours] });
    });
  }
  // Bilgisayarlı Makine İmalatı Dalı'nın sınıfları (cl-9b/cl-10b/cl-11b) —
  // kullanıcı isteği (2026 Aralık): "Sınıflar ve Ders Atama"da bu sınıflara
  // tıklanınca "Henüz ders atanmadı" görünüyordu; yukarıda Ders Havuzu'na
  // (S.courses) eklenen zorunlu dersler SADECE havuza eklenmişti, gerçek
  // sınıflara (cls.assignments) hiç ATANMAMIŞTI — bu adım eksikti. Bu
  // sınıflar hâlâ excludeFromDistribution:true (aktif değil, kullanıcı
  // onayladı) — SADECE "hangi ders bu sınıfa ait" tanımı ekleniyor, ne
  // aktif hale getiriliyor ne de öğretmen/saat/derslik kesinleştiriliyor
  // (addAssignment'taki ("Ders Havuzundan Ekle") VARSAYILAN şekliyle BİREBİR
  // aynı: eligibleTeacherIds=TÜM öğretmenler, teacherCount:1, roomIds:[] —
  // kullanıcı "sınıf mevcutlarını/öğretmenleri ben düzenlerim" dedi).
  // 9-B, 9-A'daki ORTAK9 dersleriyle (dal ayrımından önceki ortak 9. sınıf
  // müfredatı) AYNI; 10-B/11-B ise yukarıda tanımlanan BMİ zorunlu dersleri.
  if (!s.bilgisayarliMakineImalatiSiniflaraDersAtandi2026) {
    s.bilgisayarliMakineImalatiSiniflaraDersAtandi2026 = true;
    const tumOgretmenIdleri = s.teachers.map(t => t.id);
    const dersBul = (ad) => s.courses.find(c => (c.name || "").toLocaleLowerCase("tr-TR") === ad.toLocaleLowerCase("tr-TR"));
    const sinifaDersEkle = (sinifId, dersAdlari) => {
      const cls = s.classes.find(c => c.id === sinifId);
      if (!cls) return;
      dersAdlari.forEach(ad => {
        const ders = dersBul(ad);
        if (!ders) return;
        if (cls.assignments.some(a => a.courseId === ders.id)) return;
        cls.assignments.push({ id: uid("a"), courseId: ders.id, eligibleTeacherIds: tumOgretmenIdleri.slice(), teacherCount: 1, roomIds: [] });
      });
    };
    sinifaDersEkle("cl-9b", ["Mesleki Gelişim Atölyesi", "Teknik Resim", "Temel İmalat İşlemleri"]);
    sinifaDersEkle("cl-10b", ["Bilgisayar Destekli Çizim", "Makine Meslek Resmi", "İmalat İşlemleri"]);
    sinifaDersEkle("cl-11b", ["Bilgisayar Destekli Tasarım (CAD)", "Bilgisayar Kontrollü Üretim (CNC-CAM)", "Yenilikçi İmalat Yöntemleri"]);
  }
  // 12-B — kullanıcı isteği (2026 Aralık): "bu dersler şu an okutulmuyor
  // ki, öğrenci yok, niye burada var... böyle bir dalda öğrenci yok."
  // 9-B/10-B/11-B zaten excludeFromDistribution:true idi (henüz şubesi/
  // öğrencisi olmayan Bilgisayarlı Makine İmalatı Dalı, ileride
  // kullanılmak üzere arşivde tutuluyor) — 12-B bu bayraktan YOKSUNDU,
  // bu yüzden hem Norm Kadro'nun resmi sayısına hem Ders Doluluk raporuna
  // (ve Programı Yenile'nin gerçek dağıtımına) hâlâ dahil oluyordu. Aynı
  // dalın aynı durumdaki dördüncü sınıfı olarak tutarlılık için
  // işaretleniyor — ders atamaları (ileride lazım olacak taslak olarak)
  // SİLİNMİYOR, sadece aktif dağıtım/raporlamadan çıkarılıyor.
  if (!s.bmi12bDagitimDisiBirakildi2026) {
    s.bmi12bDagitimDisiBirakildi2026 = true;
    const cl12b = s.classes.find(c => c.id === "cl-12b");
    if (cl12b) cl12b.excludeFromDistribution = true;
  }
  // DÜZELTME (aynı gün, kullanıcı geri bildirimi): "12-B'de öğrenci
  // listemiz var yalnız, 12-B derslerimiz var" — yukarıdaki varsayım
  // YANLIŞTI, 12-B 9-B/10-B/11-B'nin aksine GERÇEKTEN aktif (gerçek
  // öğrencisi/dersleri olan) bir sınıf. excludeFromDistribution geri
  // alınıyor — Norm Kadro/Ders Doluluk/Programı Yenile'de tekrar normal
  // şekilde görünsün diye.
  if (!s.bmi12bDagitimaGeriAlindi2026) {
    s.bmi12bDagitimaGeriAlindi2026 = true;
    const cl12b = s.classes.find(c => c.id === "cl-12b");
    if (cl12b) cl12b.excludeFromDistribution = false;
  }
  // Bilgisayarlı Makine İmalatı Dalı — yukarıdaki zorunlu Yıllık Plan
  // seed'inin kendisinde bir hafta-anahtarlama hatası bulundu: tatil
  // haftaları (10, 20, 25) içerik dizisine DAHİL EDİLMİŞTİ, bu da tüm
  // sonraki haftaların içeriğinin bir hafta KAYMASINA ve yılın son
  // haftasının (40) içeriksiz kalmasına yol açıyordu — CLAUDE.md'de daha
  // önce MGA'da yaşanan "sıra numarasıyla anahtarlama" hatasının AYNI
  // ailesinden. Kaynak dosya (yillik-plan-bmi-zorunlu-veri.js) düzeltildi
  // — ama yukarıdaki seed bayrağı kalıcı olarak kapandığı için bu
  // düzeltme kullanıcının ZATEN SEED EDİLMİŞ verisine kendiliğinden
  // ulaşmıyor. Bu 6 dersin haftaIcerik'i (SADECE bu alan) düzeltilmiş
  // kaynaktan BİREBİR KOPYALANARAK değiştiriliyor — bu içerik birkaç saat
  // önce eklendiği ve kullanıcının elle değişiklik yapması için zaman
  // olmadığı için güvenli bir toplu düzeltme.
  if (!s.bilgisayarliMakineImalatiHaftaDuzeltmesi2026) {
    s.bilgisayarliMakineImalatiHaftaDuzeltmesi2026 = true;
    if (typeof YILLIK_PLAN_BMI_ZORUNLU_VERI !== "undefined") {
      YILLIK_PLAN_BMI_ZORUNLU_VERI.forEach(p => {
        const kayit = s.yillikPlanlar.find(x =>
          (x.ders || "").toLocaleLowerCase("tr-TR") === p.ders.toLocaleLowerCase("tr-TR") &&
          (x.sinif || "").toLocaleLowerCase("tr-TR") === p.sinif.toLocaleLowerCase("tr-TR"));
        if (kayit) kayit.haftaIcerik = JSON.parse(JSON.stringify(p.haftaIcerik));
      });
    }
  }
  // Bilgisayarlı Makine İmalatı Dalı — yukarıdaki 6 zorunlu dersin Günlük
  // Plan içeriği (kullanıcı isteği: "yıllık plan ve günlük planlara ekle").
  // konu/kazanım/yöntem/araç/ölçme Yıllık Plan'daki (düzeltilmiş) karşılığıyla
  // birebir aynı, giriş/gelişme/sonuç günlük ders akışı için ayrıca
  // yazıldı. Öğretmen/Ders Günü bilinmediği için boş.
  if (!s.bilgisayarliMakineImalatiGunlukZorunluEklendi2026) {
    s.bilgisayarliMakineImalatiGunlukZorunluEklendi2026 = true;
    if (typeof GUNLUK_PLAN_BMI_ZORUNLU_VERI !== "undefined") {
      GUNLUK_PLAN_BMI_ZORUNLU_VERI.forEach(p => {
        const varMi = s.gunlukPlanlar.some(x =>
          (x.ders || "").toLocaleLowerCase("tr-TR") === p.ders.toLocaleLowerCase("tr-TR") &&
          (x.sinif || "").toLocaleLowerCase("tr-TR") === p.sinif.toLocaleLowerCase("tr-TR"));
        if (!varMi) s.gunlukPlanlar.push(Object.assign({ id: uid("gp") }, JSON.parse(JSON.stringify(p))));
      });
    }
  }
  // Bilgisayarlı Makine İmalatı Dalı — 11. sınıf SEÇMELİ derslerin TAMAMI
  // (kullanıcı isteği: "seçmeli dersleri hepsini hazırlayalım, hangisini
  // uygularsak yılına göre seçeriz oradan" — hem dala özel SEÇMELİ havuzu
  // hem alan geneli Seçmeli_Dersler havuzu, 12 ders). Yukarıdaki zorunlu
  // ders bloğuyla AYNI "ders+sınıf yoksa ekle" deseni, ayrı bir bayrakla.
  // Hepsi varsayılan olarak "AMP 11-B" sınıfına yazılıyor (DBF'lerin çoğu
  // "11.-12. Sınıf" diyor, yani okul o yıl 11'de de 12'de de verebilir) —
  // kullanıcı zaten var olan "Bilgileri Düzenle" (editPlanEntryMeta) ile
  // istediği dersi tek tıkla 12-B'ye (ya da A şubesine) taşıyabilir, burada
  // yeni bir "esnek sınıf" mekanizması İCAT EDİLMEDİ.
  if (!s.bilgisayarliMakineImalatiSecmeliEklendi2026) {
    s.bilgisayarliMakineImalatiSecmeliEklendi2026 = true;
    if (typeof YILLIK_PLAN_BMI11_SECMELI_VERI !== "undefined") {
      YILLIK_PLAN_BMI11_SECMELI_VERI.forEach(p => {
        const varMi = s.yillikPlanlar.some(x =>
          (x.ders || "").toLocaleLowerCase("tr-TR") === p.ders.toLocaleLowerCase("tr-TR") &&
          (x.sinif || "").toLocaleLowerCase("tr-TR") === p.sinif.toLocaleLowerCase("tr-TR"));
        if (!varMi) s.yillikPlanlar.push(Object.assign({ id: uid("yp") }, JSON.parse(JSON.stringify(p))));
      });
    }
  }
  // Bilgisayarlı Makine İmalatı Dalı — resmi "Seçmeli Meslek Dersleri
  // Tablosu"nda (çerçeve programı sayfa 96) olup ilk .rar arşivinde DBF'i
  // bulunmayan 9 dersin içeriği doğrudan PDF'in kendi ayrıntılı
  // sayfalarından (98-109) eklendi (kullanıcı isteği: "hepsini
  // hazırlayalım" — bkz. yillik-plan-bmi11-secmeli2-veri.js'teki not).
  // Yukarıdaki seçmeli seed'inden AYRI bir bayrak — ilk seed zaten
  // kapandığı için bu 9 ders ona dahil edilemezdi.
  if (!s.bilgisayarliMakineImalatiSecmeli2Eklendi2026) {
    s.bilgisayarliMakineImalatiSecmeli2Eklendi2026 = true;
    if (typeof YILLIK_PLAN_BMI11_SECMELI2_VERI !== "undefined") {
      YILLIK_PLAN_BMI11_SECMELI2_VERI.forEach(p => {
        const varMi = s.yillikPlanlar.some(x =>
          (x.ders || "").toLocaleLowerCase("tr-TR") === p.ders.toLocaleLowerCase("tr-TR") &&
          (x.sinif || "").toLocaleLowerCase("tr-TR") === p.sinif.toLocaleLowerCase("tr-TR"));
        if (!varMi) s.yillikPlanlar.push(Object.assign({ id: uid("yp") }, JSON.parse(JSON.stringify(p))));
      });
    }
  }
  // Bilgisayarlı Makine İmalatı Dalı — yukarıdaki 9 seçmeli dersin (DBF'i
  // olmayıp çerçeve PDF'inden hazırlanan) Günlük Plan içeriği de eklendi
  // (kullanıcı isteği: "yıllık plan ve günlük planlara ekle"). konu/
  // kazanım/yöntem/araç/ölçme Yıllık Plan'daki karşılığıyla birebir aynı,
  // giriş/gelişme/sonuç günlük ders akışı için ayrıca yazıldı. Öğretmen/
  // Ders Günü bilinmediği için boş — kullanıcı "Bilgileri Düzenle" ile
  // dolduracak.
  if (!s.bilgisayarliMakineImalatiGunlukSecmeli2Eklendi2026) {
    s.bilgisayarliMakineImalatiGunlukSecmeli2Eklendi2026 = true;
    if (typeof GUNLUK_PLAN_BMI11_SECMELI2_VERI !== "undefined") {
      GUNLUK_PLAN_BMI11_SECMELI2_VERI.forEach(p => {
        const varMi = s.gunlukPlanlar.some(x =>
          (x.ders || "").toLocaleLowerCase("tr-TR") === p.ders.toLocaleLowerCase("tr-TR") &&
          (x.sinif || "").toLocaleLowerCase("tr-TR") === p.sinif.toLocaleLowerCase("tr-TR"));
        if (!varMi) s.gunlukPlanlar.push(Object.assign({ id: uid("gp") }, JSON.parse(JSON.stringify(p))));
      });
    }
  }
  // Bilgisayarlı Makine İmalatı Dalı — DBF'i olan ilk 12 seçmeli dersin de
  // (yillik-plan-bmi11-secmeli-veri.js) Günlük Plan içeriği eklendi — yukarıdaki
  // 9 derslik blokla AYNI desen, ayrı bayrak. konu/kazanım/yöntem/araç/ölçme
  // Yıllık Plan'daki karşılığıyla birebir aynı, giriş/gelişme/sonuç ayrıca
  // yazıldı. Öğretmen/Ders Günü bilinmediği için boş.
  if (!s.bilgisayarliMakineImalatiGunlukSecmeliEklendi2026) {
    s.bilgisayarliMakineImalatiGunlukSecmeliEklendi2026 = true;
    if (typeof GUNLUK_PLAN_BMI11_SECMELI_VERI !== "undefined") {
      GUNLUK_PLAN_BMI11_SECMELI_VERI.forEach(p => {
        const varMi = s.gunlukPlanlar.some(x =>
          (x.ders || "").toLocaleLowerCase("tr-TR") === p.ders.toLocaleLowerCase("tr-TR") &&
          (x.sinif || "").toLocaleLowerCase("tr-TR") === p.sinif.toLocaleLowerCase("tr-TR"));
        if (!varMi) s.gunlukPlanlar.push(Object.assign({ id: uid("gp") }, JSON.parse(JSON.stringify(p))));
      });
    }
  }
  // Bilgisayarlı Makine İmalatı Dalı — yukarıdaki zorunlu ders seed'i ilk
  // çalıştığında 3 dersin Ders Saati'ni (CAD/CNC-CAM/Yenilikçi İmalat
  // Yöntemleri) DBF belgelerinin kendi başlığından almıştı (3/10/3) —
  // kullanıcının gönderdiği resmi çerçeve programının "5.4 Anadolu Meslek
  // Programı Haftalık Ders Çizelgesi" tablosuyla (sayfa 14) karşılaştırınca
  // bunların güncel olmadığı anlaşıldı (doğrusu 4/9/4). Yukarıdaki seed
  // bayrağı kalıcı olarak kapandığı (bir kerelik) için kaynak dosyadaki
  // düzeltme kullanıcının ZATEN SEED EDİLMİŞ verisine kendiliğinden
  // ulaşmıyor — bu yüzden ayrı, bir kerelik bir düzeltme bayrağıyla var
  // olan kayıtların Ders Saati alanı (SADECE bu alan, başka hiçbir şeye
  // dokunulmaz — kullanıcı haftalık içerikte elle değişiklik yapmışsa o
  // korunur) güncelleniyor.
  if (!s.bilgisayarliMakineImalatiSaatDuzeltmesi2026) {
    s.bilgisayarliMakineImalatiSaatDuzeltmesi2026 = true;
    [
      ["bilgisayar destekli tasarım (cad)", "amp 11-b", "4 SAAT"],
      ["bilgisayar kontrollü üretim (cnc-cam)", "amp 11-b", "9 SAAT"],
      ["yenilikçi imalat yöntemleri", "amp 11-b", "4 SAAT"]
    ].forEach(([ders, sinif, dogruSaat]) => {
      const p = s.yillikPlanlar.find(x =>
        (x.ders || "").toLocaleLowerCase("tr-TR") === ders &&
        (x.sinif || "").toLocaleLowerCase("tr-TR") === sinif);
      if (p) p.dersSaati = dogruSaat;
    });
  }
  // Bilgisayarlı Makine İmalatı Dalı — zorunlu ders seed'i (yukarıda)
  // ilk çalıştığında haftaIcerik'i SIRA numarasıyla (1,2,3...36)
  // anahtarlamıştı — ekran/PDF/Word/Excel HER ZAMAN GERÇEK takvim hafta
  // numarasıyla arıyor (bkz. views.js, p.haftaIcerik[h.no]); bu projede
  // daha önce MGA'da bir kez yaşanmış, CLAUDE.md'ye "Bilinen, düzeltilmiş
  // bir hata" olarak not edilmiş AYNI hata türü. Tatil haftasından (bu
  // takvimde 10, 20, 25) sonraki her hafta bir öncekinin içeriğini
  // gösteriyordu, son birkaç hafta da boş kalıyordu. Kaynak dosya artık
  // gerçek hafta no'larıyla (1-9,11-19,21-24,26-39) düzeltildi — ama
  // zorunlu-ders seed bayrağı kalıcı olarak kapandığı için bu düzeltme
  // kullanıcının ZATEN SEED EDİLMİŞ verisine kendiliğinden ulaşmıyor.
  // Ayrı, bir kerelik bir düzeltme bayrağıyla bu 6 dersin haftaIcerik'i
  // (SADECE bu alan) kaynak dosyadaki düzeltilmiş hâliyle değiştiriliyor.
  if (!s.bilgisayarliMakineImalatiHaftaAnahtarDuzeltmesi2026) {
    s.bilgisayarliMakineImalatiHaftaAnahtarDuzeltmesi2026 = true;
    if (typeof YILLIK_PLAN_BMI_ZORUNLU_VERI !== "undefined") {
      YILLIK_PLAN_BMI_ZORUNLU_VERI.forEach(kaynak => {
        const p = s.yillikPlanlar.find(x =>
          (x.ders || "").toLocaleLowerCase("tr-TR") === kaynak.ders.toLocaleLowerCase("tr-TR") &&
          (x.sinif || "").toLocaleLowerCase("tr-TR") === kaynak.sinif.toLocaleLowerCase("tr-TR"));
        if (p) p.haftaIcerik = JSON.parse(JSON.stringify(kaynak.haftaIcerik));
      });
    }
  }
  // Seçmeli dersler (dal adı ne olursa olsun, "(SEÇMELİ)" ile biten HER ders —
  // Makine Bakım Onarım'ın mevcut kayıtları dahil) birden fazla dalda ortak
  // okutulabildiği için Yıllık/Günlük Plan başlığındaki "Alan/Dal" artık tek
  // bir dal adı DEĞİL, genel "Sertifika ve Seçmeli Dersi" etiketi gösteriyor
  // (kullanıcı isteği: "ona dalına seçmeli ve sertifika dersi yazalım... zaten
  // onlar ortak olacağı için" — zamanlayıcının kendi dal kategorisi olan
  // DAL_LABELS.SERT="Sertifika / Seçmeli" ile aynı mantık, ama bu alanDal
  // SADECE matbu başlık metni, zamanlayıcıyı etkilemiyor). Kaynak dosyalar
  // (yillik/gunluk-plan-bmi11-secmeli*-veri.js) bu etiketle güncellendi;
  // bu bir kerelik düzeltme, o bayraklar tüketildiği için ZATEN SEED EDİLMİŞ
  // kayıtlara ve kullanıcının elle eklediği (MBO) seçmeli kayıtlara ulaşıyor.
  if (!s.secmeliAlanDalEtiketiDuzeltmesi2026) {
    s.secmeliAlanDalEtiketiDuzeltmesi2026 = true;
    const genelEtiket = "Makine Teknolojisi Alanı / Sertifika ve Seçmeli Dersi";
    [s.yillikPlanlar, s.gunlukPlanlar].forEach(liste => {
      (liste || []).forEach(p => {
        if (/\(SEÇMELİ\)/i.test(p.ders || "")) p.alanDal = genelEtiket;
      });
    });
  }
  // Gerçek derslik/atölye listesi (kullanıcı isteği, 2026 Aralık — "biz buraya
  // müdürün onayına sunmak için... derslik ataması için de böyle bir çizelge
  // hazırlamamız gerekiyor"). Kullanıcının gönderdiği gerçek DERS PROGRAMI.xlsx
  // dosyasının "SINIF" sayfası, okulun fiilen kullandığı 8 mekanı veriyor: B1
  // Bilgisayar Lab., B2 Sınıf, B3 Atölye, B4 Atölye, B7 Sınıf, B9 Yenilikçi
  // Üretim, C23 Bilgisayar Lab., D Blok. defaultState()'teki eski 4 yer tutucu
  // (CAD-CAM Laboratuvarı vb.) hiç kullanılmamış görünüyor — eğer kullanıcı
  // S.rooms'u HİÇ değiştirmediyse (hâlâ tam o 4 varsayılan duruyorsa) güvenle
  // gerçek listeyle değiştiriyoruz; kullanıcı zaten kendi mekanlarını eklemiş/
  // değiştirmişse (artık varsayılanla birebir aynı değilse) var olan hiçbir
  // kayda DOKUNULMUYOR, sadece eksik olan gerçek adlar (varsa) ada göre
  // eklenıyor — hiçbir özel veri sessizce silinmiyor.
  if (!s.gercekDerslikListesiEklendi2026) {
    s.gercekDerslikListesiEklendi2026 = true;
    const eskiVarsayilanIdler = ["r1", "r2", "r3", "r4"];
    const sadeceEskiVarsayilanlarDuruyor = s.rooms.length === 4 &&
      eskiVarsayilanIdler.every(id => s.rooms.some(r => r.id === id));
    if (sadeceEskiVarsayilanlarDuruyor) s.rooms = [];
    [
      "B1 - Bilgisayar Laboratuvarı",
      "B2 - Derslik",
      "B3 - Atölye",
      "B4 - Atölye",
      "B7 - Derslik",
      "B9 - Yenilikçi Üretim Atölyesi",
      "C23 - Bilgisayar Laboratuvarı",
      "D Blok"
    ].forEach(ad => {
      const varMi = s.rooms.some(r => (r.name || "").toLocaleLowerCase("tr-TR") === ad.toLocaleLowerCase("tr-TR"));
      if (!varMi) s.rooms.push({ id: uid("r"), name: ad });
    });
  }
  // Yukarıdaki ilk liste kullanıcının gönderdiği ESKİ bir örnek çizelgeden
  // çıkarılmıştı — kullanıcı gerçek durumu düzeltti (2026 Aralık): "C23
  // sınıfımız artık yok, B9 sınıfımız da yok. B1/B2/B7 var, bir de
  // bilgisayar atölyemiz var. 2 tane de atölyemiz var: İmalat Yöntemleri
  // Atölyesi ve İmalat İşlemleri Atölyesi." B1'in GERÇEKTE sıradan bir
  // derslik olduğu (bilgisayar laboratuvarı değil) ortaya çıktı — id'si
  // KORUNARAK (üzerine zaten roomIds yazılmışsa referans bozulmasın) sadece
  // adı düzeltiliyor. Artık var olmayan mekanlar (C23, B9, eski B3/B4-Atölye
  // genel adları, D Blok) deleteOda ile AYNI temizlikle (hem ders
  // atamalarındaki hem zaten yerleştirilmiş S.schedule hücrelerindeki
  // roomIds referansları dahil) kaldırılıyor.
  if (!s.gercekDerslikListesiDuzeltme2026b) {
    s.gercekDerslikListesiDuzeltme2026b = true;
    const b1 = s.rooms.find(r => (r.name || "").toLocaleLowerCase("tr-TR") === "b1 - bilgisayar laboratuvarı");
    if (b1) b1.name = "B1 - Derslik";
    const silinecekAdlar = ["b9 - yenilikçi üretim atölyesi", "c23 - bilgisayar laboratuvarı", "d blok", "b3 - atölye", "b4 - atölye"];
    const silinecekIdler = s.rooms.filter(r => silinecekAdlar.includes((r.name || "").toLocaleLowerCase("tr-TR"))).map(r => r.id);
    s.rooms = s.rooms.filter(r => !silinecekIdler.includes(r.id));
    s.classes.forEach(cls => {
      (cls.assignments || []).forEach(a => {
        if (Array.isArray(a.roomIds)) a.roomIds = a.roomIds.filter(rid => !silinecekIdler.includes(rid));
      });
    });
    Object.values(s.schedule || {}).forEach(cell => {
      if (Array.isArray(cell.roomIds)) cell.roomIds = cell.roomIds.filter(rid => !silinecekIdler.includes(rid));
    });
    ["Bilgisayar Atölyesi", "İmalat Yöntemleri Atölyesi", "İmalat İşlemleri Atölyesi"].forEach(ad => {
      const varMi = s.rooms.some(r => (r.name || "").toLocaleLowerCase("tr-TR") === ad.toLocaleLowerCase("tr-TR"));
      if (!varMi) s.rooms.push({ id: uid("r"), name: ad });
    });
  }
  // Günlük Plan — üç dersin Yıllık Planı Maarif Model'e taşındığı için
  // Günlük Plan'daki eşleşen kayıtları da "maarif" olarak işaretliyoruz.
  // İçerik AYRI taşınmıyor (haftaIcerik hiç dokunulmuyor) — Günlük Plan
  // ekranı artık bu dersler için içeriği doğrudan Yıllık Plan'dan canlı
  // okuyor (bkz. renderGunlukHaftaTablosuMaarif, views.js); Ders Saati de
  // Yıllık Plan'daki gibi düzeltiliyor.
  if (!s.gunlukPlanMaarifModeleGecti2026) {
    s.gunlukPlanMaarifModeleGecti2026 = true;
    const esleşmeler = [
      ["mesleki gelişim atölyesi", "2 SAAT"],
      ["teknik resim", "2 SAAT"],
      ["temel imalat işlemleri", "8 SAAT"]
    ];
    esleşmeler.forEach(([ders, dersSaati]) => {
      const gp = s.gunlukPlanlar.find(p =>
        (p.ders || "").toLocaleLowerCase("tr-TR") === ders &&
        (p.sinif || "").toLocaleLowerCase("tr-TR") === "amp 9a");
      if (gp) { gp.sistem = "maarif"; gp.dersSaati = dersSaati; }
    });
  }
  if (!s.normKadro || typeof s.normKadro !== "object") s.normKadro = {};
  if (!s.normKadro.ogrenciSayilari || typeof s.normKadro.ogrenciSayilari !== "object") s.normKadro.ogrenciSayilari = {};
  if (!Array.isArray(s.normKadro.koordinatorlukSatirlari)) s.normKadro.koordinatorlukSatirlari = [];
  s.normKadro.koordinatorlukSatirlari.forEach(r => {
    if (typeof r.grupSayisi !== "number" || r.grupSayisi < 1) r.grupSayisi = 1;
  });
  if (typeof s.normKadro.normKadroSayisi !== "string") s.normKadro.normKadroSayisi = "";
  if (!Array.isArray(s.toplantilar)) s.toplantilar = [];
  s.toplantilar.forEach(top => {
    if (!top.id) top.id = uid("top");
    if (!Array.isArray(top.katilimcilar)) top.katilimcilar = [];
    if (!Array.isArray(top.gorevDagilimi)) top.gorevDagilimi = [];
    if (!Array.isArray(top.gundemMaddeleri)) top.gundemMaddeleri = [];
    if (!Array.isArray(top.devamsizlikBasariTablosu)) top.devamsizlikBasariTablosu = [];
  });
  if (!s.envanter || typeof s.envanter !== "object") s.envanter = {};
  if (!Array.isArray(s.envanter.makineler)) s.envanter.makineler = [];
  s.envanter.makineler.forEach(m => {
    if (!m.id) m.id = uid("mk");
    if (!Array.isArray(m.arizaKayitlari)) m.arizaKayitlari = [];
    if (!Array.isArray(m.onarimKayitlari)) m.onarimKayitlari = [];
    if (!Array.isArray(m.bakimKayitlari)) m.bakimKayitlari = [];
    if (!Array.isArray(m.yedekParcalar)) m.yedekParcalar = [];
    if (!m.talimat || typeof m.talimat !== "object") m.talimat = {};
    ["teknik", "hazirlik", "calistirma", "guvenlik", "bakim", "sikSorular", "acilDurum"].forEach(f => {
      if (typeof m.talimat[f] !== "string") m.talimat[f] = "";
    });
  });
  // Gerçek 30 makinelik atölye envanterinin bir kerelik aktarımı — SADECE
  // makine envanteri tamamen boşsa yapılır (kullanıcı kendi elleriyle hiç
  // makine girmemişse). Zaten en az bir makine varsa hiç dokunulmaz; aynı
  // ad+lab'a sahip birden fazla GERÇEK fiziksel makine olabildiği için
  // (örn. 4 adet "ÜNİVERSAL TORNA TEZGAHI") ad/lab eşleştirmesiyle "zaten
  // var mı" kontrolü güvenilir değil — bu yüzden tek güvenli kural budur.
  // NOT: bu blok yukarıdaki s.envanter.makineler şekil garantisinden SONRA
  // çalışmalı (aksi hâlde ilk açılışta s.envanter henüz tanımsızken bayrak
  // kilitlenir — bkz. Stajda Olan Öğrenciler/İşletme Kontenjanları'ndaki
  // aynı sınıf hatalar).
  if (!s.makineEnvanteriHazirYuklendi) {
    s.makineEnvanteriHazirYuklendi = true;
    if (typeof MAKINE_ENVANTERI_HAZIR_VERI !== "undefined" && s.envanter.makineler.length === 0) {
      MAKINE_ENVANTERI_HAZIR_VERI.forEach(hm => {
        s.envanter.makineler.push(Object.assign({ id: uid("mk"), arizaKayitlari: [], onarimKayitlari: [], bakimKayitlari: [], yedekParcalar: [] }, hm));
      });
    }
  }
  // Adil Makina'dan alınan 2 yeni CNC tezgahı (FEELER CNC Torna FTC-20L,
  // DEMIX SED-855 CNC Dik İşleme Merkezi) — yukarıdaki blok SADECE envanter
  // tamamen boşken çalıştığı için (gerçek kullanıcının envanteri zaten 30
  // makineyle dolu), bu ikisi marka+model eşleşmesiyle ayrıca, mevcut
  // envantere dokunmadan bir kerelik eklenir.
  if (!s.adilMakinaMakineleriEklendi2026) {
    s.adilMakinaMakineleriEklendi2026 = true;
    const adilYeni = (typeof MAKINE_ENVANTERI_HAZIR_VERI !== "undefined" ? MAKINE_ENVANTERI_HAZIR_VERI : []).filter(hm => hm.tedarikci === "Adil Makina");
    adilYeni.forEach(hm => {
      const zatenVar = s.envanter.makineler.some(m => m.marka === hm.marka && m.model === hm.model);
      if (!zatenVar) {
        s.envanter.makineler.push(Object.assign({ id: uid("mk"), arizaKayitlari: [], onarimKayitlari: [], bakimKayitlari: [], yedekParcalar: [] }, hm));
      }
    });
  }
  // Bu 2 yeni tezgah için başlangıç bakım kartları (Günlük/Haftalık/6 Aylık)
  // — her biri boş açılır: henüz gerçekten yapılmış bir kontrol yokken
  // "yapıldı" işaretlemek sahte kayıt oluşturur, bu yüzden tarih/durum
  // alanları kasıtlı olarak boş bırakılıp gerçek kontroller yapıldıkça
  // doldurulmak üzere sadece kart iskeleti hazırlanır.
  if (!s.adilMakinaBakimKartlariAcildi2026) {
    s.adilMakinaBakimKartlariAcildi2026 = true;
    // NOT: TR_AYLAR/formatTrTarih (views.js) bu satır çalıştığında henüz
    // tanımlı DEĞİL — model.js, index.html'de views.js'den önce yüklenip
    // S = loadState() en üst seviyede hemen çalışıyor. Bu yüzden ay/tarih
    // burada kendi başına, bağımsız olarak hesaplanır.
    const AY_ADLARI_YEREL = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    const simdi = new Date();
    const guncelAy = AY_ADLARI_YEREL[simdi.getMonth()] + " " + simdi.getFullYear();
    const guncelTarih = String(simdi.getDate()).padStart(2, "0") + "." + String(simdi.getMonth() + 1).padStart(2, "0") + "." + simdi.getFullYear();
    s.envanter.makineler.filter(m => m.tedarikci === "Adil Makina").forEach(m => {
      ["gunluk", "haftalik", "altiAylik"].forEach(tur => {
        const zatenVar = s.bakimKartlari.some(k => k.makineId === m.id && k.tur === tur);
        if (zatenVar) return;
        s.bakimKartlari.push({
          id: uid("bk"), makineId: m.id, tur,
          ay: tur === "altiAylik" ? "" : guncelAy,
          olusturmaTarihi: guncelTarih,
          imzaOgretmeni: "", durumlar: {}, tarihler: {}, aciklama: ""
        });
      });
    });
  }
  // Kullanıcının yüklediği gerçek haftalık Ders Programı (Kasım 2026,
  // öğretmen bazlı Excel) — DERS_PROGRAMI_KASIM2026_HUCRELERI (ayrı veri
  // dosyasında) içindeki her kayıt, öğretmen/sınıf/ders/işletme ADINA göre
  // eşleştirilerek doğrudan S.schedule'a yazılır. Bir kerelik, tersine
  // çevrilemez bir işlem olduğu için (mevcut Ders Programı'nın üzerine
  // yazar) kullanıcı ile açıkça teyitleşildi: "sistemde kayıtlı olan
  // dersleri oradaki (Excel'deki) sisteme işle" — Excel tek doğru kaynak
  // kabul edildi. Eşleşmeyen öğretmen/sınıf adları SESSİZCE atlanmaz,
  // s.dersProgramiKasim2026Uyarilari dizisine kaydedilir (Ayarlar'da
  // gösterilebilir) — hiçbir zaman tahmini bir eşleşme uydurulmaz.
  if (!s.dersProgramiKasim2026Islendi && typeof DERS_PROGRAMI_KASIM2026_HUCRELERI !== "undefined") {
    s.dersProgramiKasim2026Islendi = true;
    s.dersProgramiKasim2026Uyarilari = [];
    // KRİTİK GÜVENLİK: bu blok kullanıcının GERÇEK, yıllardır birikmiş
    // verisi üzerinde bir kerelik çalışıyor — o veride beklenmeyen/eski bir
    // şekil (ör. teacherIds alanı olmayan eski bir hücre) varsa bu try/catch
    // OLMADAN atılan bir hata normalizeState()'i tamamen çökertip
    // loadState()'in catch'ine düşürür ve TÜM gerçek veri (öğrenci listesi
    // dahil) sessizce boş varsayılan durumla değiştirilir. Bu yüzden bu
    // bloktaki HİÇBİR hata asla dışarı sızmamalı.
    try {
    const normTr = (str) => String(str || "").toLocaleLowerCase("tr-TR").trim().replace(/\s+/g, " ");
    const bulOgretmenId = (ad) => { const t = s.teachers.find(x => normTr(x.name) === normTr(ad)); return t ? t.id : null; };
    const bulSinifId = (ad) => {
      const hedef = normTr(ad).replace(/-/g, "");
      const c = s.classes.find(x => normTr(x.name).replace(/-/g, "") === hedef);
      return c ? c.id : null;
    };
    const dersSaatSayisiHaritasi = {};
    DERS_PROGRAMI_KASIM2026_HUCRELERI.forEach(h => {
      if (h.kind !== "ders") return;
      const anahtar = h.sinif + "|" + h.ders;
      dersSaatSayisiHaritasi[anahtar] = (dersSaatSayisiHaritasi[anahtar] || 0) + 1;
    });
    const bulDersId = (ad, sinifObj) => {
      const hedef = normTr(ad);
      let c = s.courses.find(x => normTr(x.name) === hedef);
      if (c) return c.id;
      const saat = dersSaatSayisiHaritasi[(sinifObj ? sinifObj.name : "") + "|" + ad] || 1;
      c = { id: uid("crs"), code: ad.slice(0, 4).toUpperCase(), name: ad, dal: (sinifObj && sinifObj.dal) || "SERT", grade: (sinifObj && sinifObj.grade) || 0, hours: saat, blocks: [saat] };
      s.courses.push(c);
      return c.id;
    };
    // Bir sınıfın bir dersi için S.schedule'a kaç hücre yazılırsa yazılsın,
    // "Sınıflar ve Ders Atama" ekranındaki kart görünümünün (cls.assignments)
    // doğru görünmesi için TEK bir assignment kaydı paylaşılır — assignment
    // yoksa oluşturulur, varsa o derse giren yeni öğretmenler eligible
    // listesine eklenir (var olanlar hiç dokunulmadan).
    const assignmentOnbellek = {};
    const bulVeyaOlusturAssignment = (classId, courseId, ogretmenIdleri) => {
      const anahtar = classId + "|" + courseId;
      if (assignmentOnbellek[anahtar]) {
        const a = assignmentOnbellek[anahtar];
        ogretmenIdleri.forEach(tid => { if (!a.eligibleTeacherIds.includes(tid)) a.eligibleTeacherIds.push(tid); });
        a.teacherCount = Math.max(a.teacherCount, ogretmenIdleri.length);
        return a.id;
      }
      const cls = s.classes.find(x => x.id === classId);
      let a = (cls.assignments || []).find(x => x.courseId === courseId);
      if (!a) {
        a = { id: uid("asg"), courseId, eligibleTeacherIds: ogretmenIdleri.slice(), teacherCount: ogretmenIdleri.length, roomIds: [] };
        if (!Array.isArray(cls.assignments)) cls.assignments = [];
        cls.assignments.push(a);
      }
      assignmentOnbellek[anahtar] = a;
      return a.id;
    };
    const bulIsletmeId = (ad) => {
      const hedef = normTr(ad);
      let isl = s.isletmeler.find(x => normTr(x.name) === hedef || normTr(x.name).includes(hedef) || hedef.includes(normTr(x.name)));
      if (isl) return isl.id;
      isl = { id: uid("isletme"), name: ad, groups: [], kontenjanlar: {}, talep: "", adres: "", talepFormuSayilari: {} };
      s.isletmeler.push(isl);
      return isl.id;
    };
    const bulOdaId = (ad) => {
      const hedef = normTr(ad);
      const r = s.rooms.find(x => normTr(x.name) === hedef || normTr(x.name).includes(hedef) || hedef.includes(normTr(x.name)));
      return r ? r.id : null;
    };
    let rehberlikCourseId = null;
    const bulRehberlikDersId = () => {
      if (rehberlikCourseId) return rehberlikCourseId;
      let c = s.courses.find(x => normTr(x.name) === "rehberlik");
      if (!c) { c = { id: uid("crs"), code: "REH", name: "Rehberlik", dal: "ORTAK", grade: 0, hours: 1, blocks: [1] }; s.courses.push(c); }
      rehberlikCourseId = c.id;
      return rehberlikCourseId;
    };
    const planlamaCacheByTeacher = {};
    const bulPlanlamaDersSinif = (ogretmenId) => {
      if (planlamaCacheByTeacher[ogretmenId]) return planlamaCacheByTeacher[ogretmenId];
      for (const cls of s.classes) {
        for (const a of (cls.assignments || [])) {
          const crs = s.courses.find(x => x.id === a.courseId);
          if (crs && /planlama bak.m onar.m/i.test(crs.name) && (a.eligibleTeacherIds || []).includes(ogretmenId)) {
            const sonuc = { classId: cls.id, courseId: crs.id, assignmentId: a.id };
            planlamaCacheByTeacher[ogretmenId] = sonuc;
            return sonuc;
          }
        }
      }
      let idariCls = s.classes.find(x => x.dal === "IDARI" && /idari/i.test(normTr(x.name)));
      if (!idariCls) { idariCls = { id: uid("cl"), name: "İdari Görevler (Alan/Atölye Şefliği)", grade: 0, dal: "IDARI", schoolDays: [0, 1, 2, 3, 4], assignments: [] }; s.classes.push(idariCls); }
      let pboCrs = s.courses.find(x => /planlama bak.m onar.m/i.test(normTr(x.name)));
      if (!pboCrs) { pboCrs = { id: uid("crs"), code: "PBO", name: "Planlama Bakım Onarım", dal: "IDARI", grade: 0, hours: 1, blocks: [1] }; s.courses.push(pboCrs); }
      if (!Array.isArray(idariCls.assignments)) idariCls.assignments = [];
      let yeniA = idariCls.assignments.find(x => x.courseId === pboCrs.id && (x.eligibleTeacherIds || []).includes(ogretmenId));
      if (!yeniA) {
        yeniA = { id: uid("asg"), courseId: pboCrs.id, eligibleTeacherIds: [ogretmenId], teacherCount: 1, roomIds: [] };
        idariCls.assignments.push(yeniA);
      }
      const sonuc = { classId: idariCls.id, courseId: pboCrs.id, assignmentId: yeniA.id };
      planlamaCacheByTeacher[ogretmenId] = sonuc;
      return sonuc;
    };

    // Kullanıcı açıkça "Excel tek doğru kaynak, mevcut programın üzerine
    // bununla yaz" dedi — bu yüzden Excel'de adı geçen 6 öğretmenin
    // programdaki TÜM mevcut hücreleri (hangi sınıf/işletmeye ait olursa
    // olsun) önce temizlenir, sonra Excel'den baştan kurulur. Bu 6 kişi
    // dışındaki hiçbir öğretmenin/sınıfın programına dokunulmaz.
    const etkilenenOgretmenIdleri = DERS_PROGRAMI_KASIM2026_HUCRELERI
      .flatMap(h => h.ogretmenler).filter((v, i, a) => a.indexOf(v) === i)
      .map(bulOgretmenId).filter(Boolean);
    Object.keys(s.schedule).forEach(key => {
      const hucreVar = s.schedule[key];
      if ((hucreVar.teacherIds || []).some(tid => etkilenenOgretmenIdleri.includes(tid))) delete s.schedule[key];
    });

    DERS_PROGRAMI_KASIM2026_HUCRELERI.forEach(hucre => {
      const ogretmenIdleri = [];
      hucre.ogretmenler.forEach(ad => {
        const id = bulOgretmenId(ad);
        if (id) ogretmenIdleri.push(id);
        else s.dersProgramiKasim2026Uyarilari.push(`Öğretmen bulunamadı: "${ad}" (${DAYS[hucre.day]} ${hucre.hour + 1}. saat)`);
      });
      if (!ogretmenIdleri.length) return;

      let classId, courseId, assignmentId, extra = {};
      if (hucre.kind === "ders") {
        classId = bulSinifId(hucre.sinif);
        if (!classId) { s.dersProgramiKasim2026Uyarilari.push(`Sınıf bulunamadı: "${hucre.sinif}" (${DAYS[hucre.day]} ${hucre.hour + 1}. saat, ${hucre.ders})`); return; }
        courseId = bulDersId(hucre.ders, s.classes.find(c => c.id === classId));
        assignmentId = bulVeyaOlusturAssignment(classId, courseId, ogretmenIdleri);
        if (hucre.odalar && hucre.odalar.length === 1) {
          const roomId = bulOdaId(hucre.odalar[0]);
          if (roomId) extra.roomIds = [roomId];
        }
      } else if (hucre.kind === "rehberlik") {
        classId = bulSinifId(hucre.sinif);
        if (!classId) { s.dersProgramiKasim2026Uyarilari.push(`Sınıf bulunamadı (rehberlik): "${hucre.sinif}" (${DAYS[hucre.day]} ${hucre.hour + 1}. saat)`); return; }
        courseId = bulRehberlikDersId();
        assignmentId = bulVeyaOlusturAssignment(classId, courseId, ogretmenIdleri);
      } else if (hucre.kind === "planlama") {
        const sonuc = bulPlanlamaDersSinif(ogretmenIdleri[0]);
        classId = sonuc.classId; courseId = sonuc.courseId; assignmentId = sonuc.assignmentId;
      } else if (hucre.kind === "isletme") {
        const islId = bulIsletmeId(hucre.isletme);
        classId = "isletme-" + islId;
        if (!s.classes.some(x => x.id === classId)) s.classes.push({ id: classId, name: hucre.isletme, grade: 0, dal: "KOORD", excludeFromDistribution: true, maxTeachersPerCourse: 1, assignments: [] });
        courseId = KOORD_COURSE_ID;
        assignmentId = uid("koord");
        extra = { locked: true, isletme: hucre.isletme, paid: true };
      } else {
        return;
      }

      const key = classId + "_" + hucre.day + "_" + hucre.hour;
      if (s.schedule[key]) {
        s.dersProgramiKasim2026Uyarilari.push(`Çakışma (üzerine yazılmadı): ${DAYS[hucre.day]} ${hucre.hour + 1}. saat, sınıf/işletme "${classId}"`);
        return;
      }
      // Öğretmen çakışması: aynı öğretmen aynı gün/saatte BAŞKA bir sınıf/işletmede
      // zaten varsa (farklı classId, dolayısıyla yukarıdaki key kontrolüne takılmaz)
      // bu hücre de yazılmaz — bir öğretmen aynı anda iki yerde olamaz.
      const ogretmenCakismasiVarMi = ogretmenIdleri.some(tid =>
        Object.values(s.schedule).some(c => c.day === hucre.day && c.hour === hucre.hour && c.classId !== classId && (c.teacherIds || []).includes(tid))
      );
      if (ogretmenCakismasiVarMi) {
        s.dersProgramiKasim2026Uyarilari.push(`Öğretmen çakışması (yazılmadı): ${DAYS[hucre.day]} ${hucre.hour + 1}. saat, "${hucre.kind === "isletme" ? hucre.isletme : (hucre.ders || "Rehberlik/Planlama")}"`);
        return;
      }
      s.schedule[key] = Object.assign({ day: hucre.day, hour: hucre.hour, classId, assignmentId, courseId, teacherIds: ogretmenIdleri, roomIds: [], locked: true }, extra);
    });
    } catch (e) {
      s.dersProgramiKasim2026Uyarilari.push("Beklenmeyen hata, içe aktarım yarıda kesildi: " + e.message);
    }
  }
  if (!Array.isArray(s.durumTespitFormlari)) s.durumTespitFormlari = [];
  s.durumTespitFormlari.forEach(f => {
    if (!f.id) f.id = uid("dtf");
    if (!Array.isArray(f.satirlar)) f.satirlar = [];
    f.satirlar.forEach(r => { if (!r.id) r.id = uid("dtr"); });
  });
  if (!s.performansAgirliklari || typeof s.performansAgirliklari !== "object") s.performansAgirliklari = {};
  ["dersici", "odev"].forEach(tur => {
    const arr = s.performansAgirliklari[tur];
    if (!Array.isArray(arr) || arr.length !== 8 || arr.some(v => typeof v !== "number")) {
      s.performansAgirliklari[tur] = [10, 10, 10, 10, 10, 30, 10, 10];
    }
  });
  if (!Array.isArray(s.performansKayitlari)) s.performansKayitlari = [];
  s.performansKayitlari.forEach(k => {
    if (!k.id) k.id = uid("pf");
    if (k.tur !== "odev") k.tur = "dersici";
    if (!Array.isArray(k.ogrenciler)) k.ogrenciler = [];
    const weights = s.performansAgirliklari[k.tur];
    k.ogrenciler.forEach(o => {
      if (!o.id) o.id = uid("og");
      /* Eski sürümde tek bir Toplam Puan girilip kriterlere ağırlık
         oranında otomatik dağıtılıyordu; gerçek MEB çizelgesinde her
         kriter ayrı ayrı puanlanıyor. Var olan kayıtlar, aynı dağıtım
         algoritmasıyla bir kerelik kriter puanlarına çevrilir — sonrası
         için puanlar doğrudan kriter bazında girilir. */
      if (!Array.isArray(o.puanlar) || o.puanlar.length !== 8) {
        const eskiToplam = typeof o.toplamPuan === "number" ? o.toplamPuan : (Number(o.toplamPuan) || 0);
        o.puanlar = eskiToplam > 0 ? performansMigrasyonDagit(eskiToplam, weights) : new Array(8).fill(0);
      }
      o.puanlar = o.puanlar.map((v, i) => Math.max(0, Math.min(weights[i], Math.round(Number(v) || 0))));
      delete o.toplamPuan;
    });
  });
  if (!s.donemRaporlari || typeof s.donemRaporlari !== "object") s.donemRaporlari = {};
  if (!Array.isArray(s.donemRaporlari.dersKesim)) s.donemRaporlari.dersKesim = [];
  if (!Array.isArray(s.donemRaporlari.yaziliTeslim)) s.donemRaporlari.yaziliTeslim = [];
  s.donemRaporlari.dersKesim.forEach(r => {
    if (!r.id) r.id = uid("dk");
    if (!Array.isArray(r.satirlar)) r.satirlar = [];
    r.satirlar.forEach(x => { if (!x.id) x.id = uid("dkr"); });
  });
  s.donemRaporlari.yaziliTeslim.forEach(r => {
    if (!r.id) r.id = uid("yt");
    if (!Array.isArray(r.satirlar)) r.satirlar = [];
    r.satirlar.forEach(x => { if (!x.id) x.id = uid("ytr"); });
  });
  if (!s.sinavHavuzu || typeof s.sinavHavuzu !== "object") s.sinavHavuzu = {};
  if (!Array.isArray(s.sinavHavuzu.sorular)) s.sinavHavuzu.sorular = [];
  s.sinavHavuzu.sorular.forEach(q => {
    if (!q.id) q.id = uid("sr");
    if (!Array.isArray(q.secenekler)) q.secenekler = [];
    q.secenekler.forEach(o => { if (!o.id) o.id = uid("sc"); });
    if (typeof q.puan !== "number") q.puan = Number(q.puan) || 10;
    if (typeof q.donem !== "string") q.donem = "";
  });
  if (!Array.isArray(s.sinavKagitlari)) s.sinavKagitlari = [];
  s.sinavKagitlari.forEach(k => {
    if (!k.id) k.id = uid("sk");
    if (!Array.isArray(k.soruIdleri)) k.soruIdleri = [];
  });
  if (!Array.isArray(s.calismaKagitlari)) s.calismaKagitlari = [];
  s.calismaKagitlari.forEach(k => {
    if (!k.id) k.id = uid("ck");
    if (!Array.isArray(k.soruIdleri)) k.soruIdleri = [];
  });
  if (!Array.isArray(s.imzaSirkuleri)) s.imzaSirkuleri = [];
  s.imzaSirkuleri.forEach(k => { if (!k.id) k.id = uid("imza"); });
  function normalizeSinavKayitListesi(liste, prefix) {
    if (!Array.isArray(liste)) return [];
    liste.forEach(k => {
      if (!k.id) k.id = uid(prefix);
      if (typeof k.ogrenciNo !== "string") k.ogrenciNo = String(k.ogrenciNo || "");
      if (typeof k.ad !== "string") k.ad = "";
      if (typeof k.soyad !== "string") k.soyad = "";
      if (typeof k.kod !== "string") k.kod = "";
      if (!k.d1 || typeof k.d1 !== "object") k.d1 = {};
      if (!k.d2 || typeof k.d2 !== "object") k.d2 = {};
      ["t1", "t2", "ih1", "ih2", "proje", "deney"].forEach(f => {
        if (typeof k.d1[f] !== "string" && typeof k.d1[f] !== "number") k.d1[f] = "";
        if (typeof k.d2[f] !== "string" && typeof k.d2[f] !== "number") k.d2[f] = "";
      });
      if (!k.isDosyasi || typeof k.isDosyasi !== "object") k.isDosyasi = {};
      ["k1", "k2", "k3", "k4"].forEach(f => {
        if (typeof k.isDosyasi[f] !== "string" && typeof k.isDosyasi[f] !== "number") k.isDosyasi[f] = "";
      });
      if (typeof k.isDosyasiTeslimEtmedi !== "boolean") k.isDosyasiTeslimEtmedi = false;
      if (typeof k.sinavPuani !== "string" && typeof k.sinavPuani !== "number") k.sinavPuani = "";
      if (typeof k.aciklama !== "string") k.aciklama = "";
      if (typeof k.tckn !== "string") k.tckn = "";
      if (typeof k.kagitAdedi !== "string") k.kagitAdedi = "";
      ["degerlendirici1", "degerlendirici2", "degerlendirici3"].forEach(f => {
        if (typeof k[f] !== "string" && typeof k[f] !== "number") k[f] = "";
      });
      if (typeof k.isletmeAdi !== "string") k.isletmeAdi = "";
      if (typeof k.isletmeTel !== "string") k.isletmeTel = "";
      if (typeof k.isletmeEmail !== "string") k.isletmeEmail = "";
      if (typeof k.telafiEgitimPuani !== "string" && typeof k.telafiEgitimPuani !== "number") k.telafiEgitimPuani = "";
      if (typeof k.beceriYarismaPuani !== "string" && typeof k.beceriYarismaPuani !== "number") k.beceriYarismaPuani = "";
    });
    return liste;
  }
  if (!s.kalfalikUstalik || typeof s.kalfalikUstalik !== "object") s.kalfalikUstalik = { kayitlar: [] };
  s.kalfalikUstalik.kayitlar = normalizeSinavKayitListesi(s.kalfalikUstalik.kayitlar, "ku").map(k => {
    if (k.tur !== "kalfalik" && k.tur !== "ustalik") k.tur = "kalfalik";
    if (typeof k.dal !== "string" || !k.dal) k.dal = "MBO";
    return k;
  });
  if (!s.beceriSinavi || typeof s.beceriSinavi !== "object") s.beceriSinavi = { kayitlar: [] };
  s.beceriSinavi.kayitlar = normalizeSinavKayitListesi(s.beceriSinavi.kayitlar, "bs").map(k => {
    if (typeof k.sinif !== "string" || !k.sinif) k.sinif = "12-A";
    if (typeof k.dal !== "string" || !k.dal) k.dal = "MBO";
    return k;
  });
  if (!Array.isArray(s.ogrenciListesi)) s.ogrenciListesi = [];
  s.ogrenciListesi.forEach(o => {
    if (!o.id) o.id = uid("og");
    if (typeof o.sinif !== "string") o.sinif = "";
    if (typeof o.okulNo !== "string") o.okulNo = String(o.okulNo || "");
    if (typeof o.ad !== "string") o.ad = "";
    if (typeof o.soyad !== "string") o.soyad = "";
    if (typeof o.cinsiyet !== "string") o.cinsiyet = "";
    if (typeof o.pansiyon !== "string") o.pansiyon = "";
  });
  if (!Array.isArray(s.seflikRaporlari)) s.seflikRaporlari = [];
  s.seflikRaporlari.forEach(r => {
    if (!r.id) r.id = uid("sr");
    if (typeof r.ay !== "string") r.ay = "";
    if (!Array.isArray(r.kayitlar)) r.kayitlar = [];
    r.kayitlar.forEach(k => {
      if (!k.id) k.id = uid("srk");
      if (typeof k.tarih !== "string") k.tarih = "";
      if (typeof k.gun !== "string") k.gun = "";
      if (typeof k.saat !== "string" && typeof k.saat !== "number") k.saat = "";
      if (typeof k.isler !== "string") k.isler = "";
    });
  });
  if (!Array.isArray(s.sinavNotlari)) s.sinavNotlari = [];
  s.sinavNotlari.forEach(n => {
    if (!n.id) n.id = uid("sn");
    if (typeof n.sinif !== "string") n.sinif = "";
    if (typeof n.ders !== "string") n.ders = "";
    if (n.donem !== "1" && n.donem !== "2") n.donem = "1";
    if (typeof n.uygulamaSinaviVarMi !== "boolean") n.uygulamaSinaviVarMi = true;
    if (!Array.isArray(n.kayitlar)) n.kayitlar = [];
    n.kayitlar.forEach(k => {
      if (!k.id) k.id = uid("snk");
      if (typeof k.okulNo !== "string") k.okulNo = String(k.okulNo || "");
      if (typeof k.ad !== "string") k.ad = "";
      if (typeof k.sinav1 !== "string") k.sinav1 = String(k.sinav1 !== undefined ? k.sinav1 : "");
      if (typeof k.sinav2 !== "string") k.sinav2 = String(k.sinav2 !== undefined ? k.sinav2 : "");
      if (typeof k.uygulama !== "string") k.uygulama = String(k.uygulama !== undefined ? k.uygulama : "");
      if (typeof k.grup !== "string" || !k.grup) k.grup = "1";
    });
  });
  if (!Array.isArray(s.performansNotlari)) s.performansNotlari = [];
  s.performansNotlari.forEach(n => {
    if (!n.id) n.id = uid("pn");
    if (typeof n.sinif !== "string") n.sinif = "";
    if (typeof n.ders !== "string") n.ders = "";
    if (n.donem !== "1" && n.donem !== "2") n.donem = "1";
    if (typeof n.perf1Sayisi !== "number") n.perf1Sayisi = 3;
    if (typeof n.perf2Sayisi !== "number") n.perf2Sayisi = 3;
    if (!Array.isArray(n.kayitlar)) n.kayitlar = [];
    n.kayitlar.forEach(k => {
      if (!k.id) k.id = uid("pnk");
      if (typeof k.okulNo !== "string") k.okulNo = String(k.okulNo || "");
      if (typeof k.ad !== "string") k.ad = "";
      if (!Array.isArray(k.perf1)) k.perf1 = [];
      if (!Array.isArray(k.perf2)) k.perf2 = [];
      while (k.perf1.length < n.perf1Sayisi) k.perf1.push("");
      while (k.perf2.length < n.perf2Sayisi) k.perf2.push("");
      k.perf1 = k.perf1.slice(0, n.perf1Sayisi).map(v => String(v !== undefined && v !== null ? v : ""));
      k.perf2 = k.perf2.slice(0, n.perf2Sayisi).map(v => String(v !== undefined && v !== null ? v : ""));
      if (typeof k.grup !== "string" || !k.grup) k.grup = "1";
    });
  });
  if (!Array.isArray(s.donemArsivi)) s.donemArsivi = [];
  s.donemArsivi.forEach(donemArsiviKaydiOnar);
  if (!Array.isArray(s.sinavTutanaklari)) s.sinavTutanaklari = [];
  s.sinavTutanaklari.forEach(t => {
    if (!t.id) t.id = uid("st");
    ["kind", "tur", "dal", "sinif", "ogretimYili", "sinavDonemi", "sinavTarihi", "dersinAdi",
      "komisyonToplanmaSaati", "hazirlikSaati", "sinavBaslamaSaati", "katilmayanSayisi",
      "kullanilanKagitSayisi", "sinavBitisSaati", "degerlendirmeTarihSaati"].forEach(f => {
      if (typeof t[f] !== "string") t[f] = "";
    });
  });
  if (!Array.isArray(s.adayGelmediTutanaklari)) s.adayGelmediTutanaklari = [];
  s.adayGelmediTutanaklari.forEach(t => {
    if (!t.id) t.id = uid("agt");
    ["kind", "tur", "dal", "sinif", "ogretimYili", "sinavDonemi", "sinavTarihi", "dersinAdi",
      "sinavCesidi", "toplanmaTarihi", "toplanmaGunu", "toplanmaSaati", "beklemeSaati"].forEach(f => {
      if (typeof t[f] !== "string") t[f] = "";
    });
  });
  if (!Array.isArray(s.beceriSinavKagitlari)) s.beceriSinavKagitlari = [];
  s.beceriSinavKagitlari.forEach(sk => {
    if (!sk.id) sk.id = uid("bsk");
    ["kind", "tur", "dal", "sinif", "soruMetni"].forEach(f => {
      if (typeof sk[f] !== "string") sk[f] = "";
    });
    if (!Array.isArray(sk.unsurlar)) sk.unsurlar = [];
    sk.unsurlar.forEach(u => {
      if (!u.id) u.id = uid("bsu");
      if (typeof u.ad !== "string") u.ad = "";
      if (typeof u.puan !== "string" && typeof u.puan !== "number") u.puan = "";
    });
  });
  if (!s.kurumBilgileri || typeof s.kurumBilgileri !== "object") s.kurumBilgileri = {};
  {
    const kb = s.kurumBilgileri;
    if (typeof kb.okulAdi !== "string" || !kb.okulAdi) kb.okulAdi = "Soma Mesleki ve Teknik Anadolu Lisesi";
    if (typeof kb.sehir !== "string" || !kb.sehir) kb.sehir = "SOMA";
    if (typeof kb.alanAdi !== "string" || !kb.alanAdi) kb.alanAdi = "Makine Teknolojisi Alanı";
    if (typeof kb.mudurAdi !== "string") kb.mudurAdi = "";
    if (typeof kb.alanSefiAdi !== "string") kb.alanSefiAdi = "";
    if (typeof kb.alanSefiUnvani !== "string") kb.alanSefiUnvani = "";
    if (typeof kb.logo !== "string") kb.logo = null;
    if (typeof kb.mebLogo !== "string") kb.mebLogo = null;
  }
  if (!s.seededYillikPlanLogolari) {
    s.seededYillikPlanLogolari = true;
    if (!s.kurumBilgileri.logo) s.kurumBilgileri.logo = YILLIK_PLAN_OKUL_LOGO_VARSAYILAN;
    if (!s.kurumBilgileri.mebLogo) s.kurumBilgileri.mebLogo = YILLIK_PLAN_MEB_LOGO_VARSAYILAN;
  }
  if (!s.seededIsletmeler2026) {
    s.seededIsletmeler2026 = true;
    const seed = [
      ["TKİ Ege Linyitleri İşletmesi Müdürlüğü", ["psc", "cpc"]],
      ["Defas Madencilik San. ve Tic. A.Ş.", ["psc"]],
      ["Hidro-Gen Enerji", ["psc", "cpc"]],
      ["Arıksan Metal", ["psc", "cpc"]],
      ["İmbat Madencilik", ["psc", "cpc"]],
      ["Bulut Metal", ["psc", "cpc", "mesem"]],
      ["Zinba Makina Sanayi", ["psc"]],
      ["Zirve Makina", ["psc", "mesem"]],
      ["Uysal Torna (Muhammet Uysal)", ["psc"]],
      ["Ürün Taşlama (Aycan Ürün)", ["psc"]],
      ["Özaltınbay Mermer", ["mesem"]]
    ];
    seed.forEach(([name, groups]) => {
      const existing = s.isletmeler.find(i => i.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        groups.forEach(g => { if (!existing.groups.includes(g)) existing.groups.push(g); });
      } else {
        s.isletmeler.push({ id: uid("isletme"), name, groups: groups.slice(), kontenjanlar: {}, talep: "", adres: "", talepFormuSayilari: {} });
      }
    });
    const studentSeed = [
      ["12/A", "1008", "Zafer Sarı", "MBO", "TKİ Ege Linyitleri İşletmesi Müdürlüğü"],
      ["12/A", "23014", "Ramazan Övek", "MBO", "TKİ Ege Linyitleri İşletmesi Müdürlüğü"],
      ["12/A", "23100", "Mert Kocabıyık", "MBO", "TKİ Ege Linyitleri İşletmesi Müdürlüğü"],
      ["12/A", "23107", "Hasan Mert Anaç", "MBO", "TKİ Ege Linyitleri İşletmesi Müdürlüğü"],
      ["12/A", "23245", "Ahmet Cemil Yıldız", "MBO", "TKİ Ege Linyitleri İşletmesi Müdürlüğü"],
      ["12/A", "23060", "Mehmet Kazım Uzun", "MBO", "Defas Madencilik San. ve Tic. A.Ş."],
      ["12/A", "23068", "Sadettin Aksu", "MBO", ""],
      ["12/A", "23081", "Batıkan Alemdar Taşpınar", "MBO", "Defas Madencilik San. ve Tic. A.Ş."],
      ["12/A", "23046", "Tunahan Teker", "MBO", "Hidro-Gen Enerji"],
      ["12/A", "23077", "Cengizhan Gezgin", "MBO", "Hidro-Gen Enerji"],
      ["12/A", "23050", "Yaşar Arda Cal", "MBO", "Arıksan Metal"],
      ["12/A", "23087", "Yusuf Efe Cal", "MBO", "Arıksan Metal"],
      ["12/A", "23238", "Arda Yılmaz", "MBO", "Arıksan Metal"],
      ["12/A", "23104", "Ali Han Çelik", "MBO", "İmbat Madencilik"],
      ["12/A", "23117", "Salih Agcık", "MBO", "İmbat Madencilik"],
      ["12/A", "23113", "Muhammet Emin Kılıç", "MBO", "Bulut Metal"],
      ["12/A", "23034", "Ali Yılmaz", "MBO", "Zinba Makina Sanayi"],
      ["12/A", "23110", "Süleyman Çoban", "MBO", "Zirve Makina"],
      ["12/A", "23015", "İsmail Sivri", "MBO", "Uysal Torna (Muhammet Uysal)"],
      ["12/A", "23102", "Hüseyin Yekta Şenlik", "MBO", ""],
      ["12/A", "23112", "Emirhan Ertürk", "MBO", "Ürün Taşlama (Aycan Ürün)"],
      ["12/A", "22", "Halil Yanık", "MBO", "Bulut Metal"],
      ["12/B", "23010", "Emirhan Yaslan", "BMI", "TKİ Ege Linyitleri İşletmesi Müdürlüğü"],
      ["12/B", "23021", "Yiğit Afacan", "BMI", "TKİ Ege Linyitleri İşletmesi Müdürlüğü"],
      ["12/B", "23026", "Yağız Şenhan", "BMI", "TKİ Ege Linyitleri İşletmesi Müdürlüğü"],
      ["12/B", "23054", "Samet Yalın", "BMI", "TKİ Ege Linyitleri İşletmesi Müdürlüğü"],
      ["12/B", "23105", "Efe Eşref Özdılkural", "BMI", "TKİ Ege Linyitleri İşletmesi Müdürlüğü"],
      ["12/B", "23058", "Mehmet Can Çelebi", "BMI", ""],
      ["12/B", "23109", "Eren Olum", "BMI", ""],
      ["12/B", "23085", "Muhammet Toprak", "BMI", "Arıksan Metal"],
      ["12/B", "23249", "Ege Genç", "BMI", "Arıksan Metal"],
      ["12/B", "22117", "Hüseyin Anıl Koç", "BMI", "Hidro-Gen Enerji"],
      ["12/B", "23053", "Mert Berat Varlı", "BMI", "İmbat Madencilik"],
      ["12/B", "23093", "Fahri Can Ilgaz", "BMI", "İmbat Madencilik"],
      ["12/B", "22102", "Ramazan Doganer", "BMI", "Bulut Metal"],
      ["12/B", "23007", "Talha Ömer Yağmur", "BMI", "Bulut Metal"],
      ["12/B", "202501", "Bülent Alp Özkan", "BMI", "Zirve Makina"],
      ["11/C", "713", "Emirhan Türkmen", "MBO", "Özaltınbay Mermer"]
    ];
    studentSeed.forEach(([sinif, okulNo, ad, dal, isletme]) => {
      s.students.push({ id: uid("st"), sinif, okulNo, ad, dal, isletme });
    });
  }
  // Bir kerelik geçiş: "Staj Yerleştirme" (S.students, gelecek yıl planlaması)
  // ile şu an gerçekten işletmede staj yapan öğrencilerin takibi (devamsızlık,
  // sorumlu öğretmen) artık iki ayrı modül. S.students'taki kayıtlardan
  // işletmesi ZATEN atanmış olanlar (yani gerçekten bu yıl staja gitmiş
  // öğrenciler), S.students'tan SİLİNMEDEN, yeni modüle bir kerelik
  // kopyalanır — eski "Sonuç/Yerleştirme" imzalı belgesi olduğu gibi kalır.
  // NOT: bu blok, yukarıdaki seededIsletmeler2026 bloğundan (S.students'ı
  // gerçek 32+ öğrenciyle dolduran bir kerelik seed) SONRA çalışmalı; aksi
  // hâlde ilk açılışta S.students henüz boşken bayrak true'ya kilitlenir ve
  // bir daha hiç kopyalama yapılamaz (bkz. Soru Havuzu dönem geçişindeki
  // aynı sınıf hata — model.js'teki soruHavuzuDonemBackfillUygulandi notu).
  if (!s.stajdakiOgrencilerSeedKopyalandi) {
    s.stajdakiOgrencilerSeedKopyalandi = true;
    const mevcutOkulNolar = new Set(s.stajdakiOgrenciler.map(st => st.okulNo).filter(Boolean));
    s.students.forEach(st => {
      if (!st.isletme) return;
      if (st.okulNo && mevcutOkulNolar.has(st.okulNo)) return;
      s.stajdakiOgrenciler.push({
        id: uid("sdo"), sinif: st.sinif || "", okulNo: st.okulNo || "", ad: st.ad || "",
        dal: st.dal || "", isletme: st.isletme || "", sorumluOgretmenId: "", gunGrubu: "", program: "AMP", devamsizlik: {}, devamKontrol: {}, notFisi: {}
      });
      if (st.okulNo) mevcutOkulNolar.add(st.okulNo);
    });
  }
  // Bir kerelik temizlik: Staj Yerleştirme (S.students) kullanıcının KENDİ
  // seçtiği (gelecek yıl planlanan, örn. 11. sınıf) öğrenciler için — gerçek
  // 12. sınıf stajyerleri (işletmesi atanmış olsun ya da olmasın, hepsi) artık
  // Stajda Olan Öğrenciler'de takip ediliyor, burada durmasının bir anlamı
  // yok ve kullanıcı için kafa karıştırıcı. Hiçbir veri kaybolmaz: zaten
  // yukarıdaki kopyalamayla Stajda Olan Öğrenciler'de var; henüz orada
  // olmayan (örn. işletmesi hiç atanmamış) 12. sınıf kayıtları da şimdi oraya
  // taşınır. 9/10/11. sınıf ya da sınıf adı ayrıştırılamayan kayıtlara hiç
  // dokunulmaz — kullanıcının kendi eklediği/planladığı öğrenciler olabilir.
  if (!s.stajYerlestirmeEskiStajyerlerTemizlendi) {
    s.stajYerlestirmeEskiStajyerlerTemizlendi = true;
    const stajdakiOkulNolar = new Set(s.stajdakiOgrenciler.map(st => st.okulNo).filter(Boolean));
    s.students = s.students.filter(st => {
      if (sinifAdiGradeCikar(st.sinif) !== 12) return true;
      if (st.okulNo && stajdakiOkulNolar.has(st.okulNo)) return false;
      s.stajdakiOgrenciler.push({
        id: uid("sdo"), sinif: st.sinif || "", okulNo: st.okulNo || "", ad: st.ad || "",
        dal: st.dal || "", isletme: st.isletme || "", sorumluOgretmenId: "", gunGrubu: "", program: "AMP", devamsizlik: {}, devamKontrol: {}, notFisi: {}
      });
      if (st.okulNo) stajdakiOkulNolar.add(st.okulNo);
      return false;
    });
  }
  if (s.coordAssignments.length > 0 || s.classes.some(c => c.id && c.id.startsWith("koord-"))) {
    s.coordAssignments = [];
    s.classes = s.classes.filter(c => !(c.id && c.id.startsWith("koord-")));
    Object.keys(s.schedule || {}).forEach(k => {
      const cell = s.schedule[k];
      if (cell.classId && cell.classId.startsWith("koord-")) delete s.schedule[k];
    });
  }
  s.teachers.forEach(t => {
    if (!t.timeOff) t.timeOff = {};
    if (typeof t.hoursMode !== "string") {
      if (typeof t.maxHours === "number") { t.hoursMode = "exact"; t.hoursTarget = t.maxHours; }
      else { t.hoursMode = "min"; t.hoursTarget = 20; }
    }
    if (typeof t.coordEligible !== "boolean") t.coordEligible = true;
    if (typeof t.unvan !== "string") t.unvan = "";
    if (!Array.isArray(t.kacinilacakOgretmenler)) t.kacinilacakOgretmenler = [];
    // "min" modunda hoursTarget sadece ASGARİ'dir — otomatik dağıtım
    // algoritması "exact" modu dışında hiçbir üst sınır uygulamıyordu,
    // havuz küçükse bir öğretmene günün tamamına kadar ders yığabilirdi.
    // hoursMax, moddan bağımsız, isteğe bağlı (varsayılan boş = sınırsız,
    // mevcut davranış değişmez) bir azami ders saati — bkz. scheduler.js
    // teacherMaxHours().
    if (typeof t.hoursMax !== "number") t.hoursMax = null;
  });
  // Kullanıcı "Planlama Bakım Onarım" (İdari Görevler) saatlerini de
  // Koordinatörlük gibi kendi eliyle (Programlar ekranında boş hücreye
  // tıklayarak) atamak istiyor — otomatik dağıtım artık bu sınıfa hiç
  // dokunmuyor. Bir kerelik: zaten var olan gerçek kayıtlı veride bu
  // sınıfı geriye dönük olarak hariç tutar; var olan hücreler (kilitli
  // olmasalar da) distributeAllBestAsync'in frozenSnapshot mantığıyla
  // artık olduğu gibi korunur, silinmez.
  if (!s.idariOtomatikDagitimdanCikarildi2026) {
    s.idariOtomatikDagitimdanCikarildi2026 = true;
    const idariCls = s.classes.find(c => c.id === "cl-idari");
    if (idariCls) idariCls.excludeFromDistribution = true;
  }
  // Yıllık Plan imza bloğu — S.teachers'dan (ders programı öğretmen listesi)
  // BAĞIMSIZ ayrı bir liste: alandaki öğretmen sayısı zamanla artıp
  // azalabiliyor ama imza sirkülerini (kurumun onay/imza yetkilileri)
  // bundan ayrı, elle yönetilebilir tutmak gerekiyor.
  if (!Array.isArray(s.yillikPlanImzaListesi)) s.yillikPlanImzaListesi = [];
  if (!s.seededYillikPlanImzaListesi) {
    s.seededYillikPlanImzaListesi = true;
    if (s.yillikPlanImzaListesi.length === 0) {
      const varsayilanSira = ["t5", "t2", "t3", "t4", "t1", "t6"];
      s.yillikPlanImzaListesi = varsayilanSira.map(id => s.teachers.find(t => t.id === id)).filter(Boolean)
        .map(t => ({ id: uid("imza"), ad: t.name, unvan: t.unvan || "" }));
    }
  }
  s.yillikPlanImzaListesi.forEach(e => {
    if (!e.id) e.id = uid("imza");
    if (typeof e.ad !== "string") e.ad = "";
    if (typeof e.unvan !== "string") e.unvan = "";
  });
  if (!Array.isArray(s.dalTanimlari)) s.dalTanimlari = [];
  s.dalTanimlari.forEach(d => {
    if (!d.id) d.id = uid("dal");
    if (typeof d.ad !== "string") d.ad = "";
    if (!Array.isArray(d.subeler)) d.subeler = [];
    d.subeler = d.subeler.map(x => String(x || "").toLocaleUpperCase("tr-TR").trim()).filter(Boolean);
    if (!["accent", "teal", "warn"].includes(d.renkKey)) d.renkKey = "accent";
  });
  if (!s.seededDalTanimlari) {
    s.seededDalTanimlari = true;
    if (s.dalTanimlari.length === 0) {
      s.dalTanimlari = [
        { id: uid("dal"), ad: "Makine Bakım Onarım Dalı", subeler: ["A"], renkKey: "accent" },
        { id: uid("dal"), ad: "Bilgisayarlı Makine İmalatı Dalı", subeler: ["B"], renkKey: "teal" }
      ];
    }
  }
  // Soru Havuzu > hazır sınav soruları (kullanıcının kendi hazırladığı gerçek
  // sınav evraklarından, bkz. soru-havuzu-hazir-veri.js). Tek seferlik bir
  // seed'dir: isim+sınıf seviyesiyle kullanıcının GERÇEK ders/sınıf listesine
  // eşleştirilir, sabit id varsayılmaz — eşleşen ders yoksa o dersin soruları
  // sessizce atlanır. Bayrak sayesinde bir daha asla tekrar eklenmez, yani
  // kullanıcı bu sorulardan birini silerse geri gelmez.
  if (!s.soruHavuzuHazirYuklendi) {
    s.soruHavuzuHazirYuklendi = true;
    if (typeof SORU_HAVUZU_HAZIR_VERI !== "undefined") {
      const norm = v => String(v || "").trim().toLocaleLowerCase("tr-TR");
      SORU_HAVUZU_HAZIR_VERI.forEach(hk => {
        const dersler = s.courses.filter(c => c.grade === hk.sinifGrade && norm(c.name) === norm(hk.dersAdi));
        dersler.forEach(course => {
          const siniflar = s.classes.filter(cl => cl.grade === hk.sinifGrade && (cl.assignments || []).some(a => a.courseId === course.id));
          siniflar.forEach(cls => {
            hk.sorular.forEach(hq => {
              s.sinavHavuzu.sorular.push({
                id: uid("sr"),
                classId: cls.id,
                courseId: course.id,
                tur: hq.tur,
                soruMetni: hq.soruMetni,
                secenekler: (hq.secenekler || []).map(sc => ({ id: uid("sc"), harf: sc.harf, metin: sc.metin, dogru: !!sc.dogru })),
                cevapAnahtari: hq.cevapAnahtari || "",
                puan: hq.puan,
                konu: hq.konu || "",
                donem: hq.donem || ""
              });
            });
          });
        });
      });
    }
  }
  // Yukarıdaki seed migrasyonu ilk kez çalıştığında (soruHavuzuHazirYuklendi
  // bayrağı henüz yoktu) Dönem alanı henüz tasarlanmamıştı, yani o an
  // eklenen kayıtlar dönemsiz kaldı. Bu, o kayıtları soruMetni eşleşmesiyle
  // GERİYE DÖNÜK tek seferlik doldurur — kullanıcının elle değiştirdiği bir
  // kaydı asla ezmez (sadece dönem alanı hâlâ boşsa doldurur).
  if (!s.soruHavuzuDonemBackfillUygulandi) {
    s.soruHavuzuDonemBackfillUygulandi = true;
    if (typeof SORU_HAVUZU_HAZIR_VERI !== "undefined") {
      const donemHaritasi = new Map();
      SORU_HAVUZU_HAZIR_VERI.forEach(hk => {
        hk.sorular.forEach(hq => {
          if (hq.donem && !donemHaritasi.has(hq.soruMetni)) donemHaritasi.set(hq.soruMetni, hq.donem);
        });
      });
      s.sinavHavuzu.sorular.forEach(q => {
        if (!q.donem && donemHaritasi.has(q.soruMetni)) q.donem = donemHaritasi.get(q.soruMetni);
      });
    }
  }
  // Mesleki Gelişim Atölyesi'nin Yıllık Planı bu oturumda baştan yazıldı
  // (iletişim/kişisel farkındalık ünitesi en başa, finansal okuryazarlık/
  // yeşil-dijital-ikiz dönüşüm/yenilikçi öğrenme üniteleri sona eklendi) —
  // ama soruHavuzuHazirYuklendi bayrağı GERÇEK kullanıcılarda zaten true
  // olduğu için soru-havuzu-hazir-veri.js'e eklenen yeni sorular onlara
  // hiç ulaşmazdı. Bu, SADECE o yeni soruları (soruMetni ile zaten var mı
  // kontrol edilerek, üst taraftaki ilk-yükleme migrasyonuyla BİREBİR aynı
  // ders adı+sınıf seviyesi eşleştirmesiyle) ekler — mevcut hiçbir soru
  // silinmez/değiştirilmez, tekrar çalıştırılmaz (bayrak).
  if (!s.soruHavuzuMgaYillikPlanGuncellemesi) {
    s.soruHavuzuMgaYillikPlanGuncellemesi = true;
    if (typeof SORU_HAVUZU_HAZIR_VERI !== "undefined") {
      const norm = v => String(v || "").trim().toLocaleLowerCase("tr-TR");
      SORU_HAVUZU_HAZIR_VERI.forEach(hk => {
        if (norm(hk.dersAdi) !== norm("Mesleki Gelişim Atölyesi") || hk.sinifGrade !== 9) return;
        const dersler = s.courses.filter(c => c.grade === hk.sinifGrade && norm(c.name) === norm(hk.dersAdi));
        dersler.forEach(course => {
          const siniflar = s.classes.filter(cl => cl.grade === hk.sinifGrade && (cl.assignments || []).some(a => a.courseId === course.id));
          siniflar.forEach(cls => {
            const mevcutMetinler = new Set(s.sinavHavuzu.sorular.filter(q => q.classId === cls.id && q.courseId === course.id).map(q => q.soruMetni));
            hk.sorular.forEach(hq => {
              if (mevcutMetinler.has(hq.soruMetni)) return;
              s.sinavHavuzu.sorular.push({
                id: uid("sr"),
                classId: cls.id,
                courseId: course.id,
                tur: hq.tur,
                soruMetni: hq.soruMetni,
                secenekler: (hq.secenekler || []).map(sc => ({ id: uid("sc"), harf: sc.harf, metin: sc.metin, dogru: !!sc.dogru })),
                cevapAnahtari: hq.cevapAnahtari || "",
                puan: hq.puan,
                konu: hq.konu || "",
                donem: hq.donem || ""
              });
              mevcutMetinler.add(hq.soruMetni);
            });
          });
        });
      });
    }
  }
  // "Temel Elektrik" (11. sınıf MBO) sorularının dersAdi alanı dosyada
  // yanlışlıkla "Temel Elektrik Bilgisi" yazılmıştı (gerçek ders adı
  // S.courses'ta sade "Temel Elektrik") — isim eşleşmediği için ilk
  // seed migrasyonu bu dersi SESSİZCE atlamıştı (Sınav Havuzu'nda bu
  // ders için hiç soru görünmüyordu). Dosyadaki ad düzeltildi; bu, zaten
  // soruHavuzuHazirYuklendi=true olan GERÇEK kullanıcılarda o düzeltmeyi
  // geriye dönük tek seferlik uygular (üst taraftaki MGA güncellemesiyle
  // birebir aynı desen — soruMetni ile zaten var mı kontrol edilerek).
  if (!s.soruHavuzuTemelElektrikAdDuzeltmesi2026) {
    s.soruHavuzuTemelElektrikAdDuzeltmesi2026 = true;
    if (typeof SORU_HAVUZU_HAZIR_VERI !== "undefined") {
      const norm = v => String(v || "").trim().toLocaleLowerCase("tr-TR");
      SORU_HAVUZU_HAZIR_VERI.forEach(hk => {
        if (norm(hk.dersAdi) !== norm("Temel Elektrik") || hk.sinifGrade !== 11) return;
        const dersler = s.courses.filter(c => c.grade === hk.sinifGrade && norm(c.name) === norm(hk.dersAdi));
        dersler.forEach(course => {
          const siniflar = s.classes.filter(cl => cl.grade === hk.sinifGrade && (cl.assignments || []).some(a => a.courseId === course.id));
          siniflar.forEach(cls => {
            const mevcutMetinler = new Set(s.sinavHavuzu.sorular.filter(q => q.classId === cls.id && q.courseId === course.id).map(q => q.soruMetni));
            hk.sorular.forEach(hq => {
              if (mevcutMetinler.has(hq.soruMetni)) return;
              s.sinavHavuzu.sorular.push({
                id: uid("sr"),
                classId: cls.id,
                courseId: course.id,
                tur: hq.tur,
                soruMetni: hq.soruMetni,
                secenekler: (hq.secenekler || []).map(sc => ({ id: uid("sc"), harf: sc.harf, metin: sc.metin, dogru: !!sc.dogru })),
                cevapAnahtari: hq.cevapAnahtari || "",
                puan: hq.puan,
                konu: hq.konu || "",
                donem: hq.donem || ""
              });
              mevcutMetinler.add(hq.soruMetni);
            });
          });
        });
      });
    }
  }
  // Aynı isim-uyuşmazlığı "CNC Kalıp Üretimi" (12. sınıf) sorularında da
  // vardı — dosyada "CNC Kalıp Üretimi" yazıyordu ama gerçek ders adı
  // (Kasım 2026 ders programından otomatik oluşturulan S.courses kaydı)
  // "CNC Tezgahlarında Kalıp Üretimi". Üstteki Temel Elektrik düzeltmesiyle
  // birebir aynı desen.
  if (!s.soruHavuzuCncAdDuzeltmesi2026) {
    s.soruHavuzuCncAdDuzeltmesi2026 = true;
    if (typeof SORU_HAVUZU_HAZIR_VERI !== "undefined") {
      const norm = v => String(v || "").trim().toLocaleLowerCase("tr-TR");
      SORU_HAVUZU_HAZIR_VERI.forEach(hk => {
        if (norm(hk.dersAdi) !== norm("CNC Tezgahlarında Kalıp Üretimi") || hk.sinifGrade !== 12) return;
        const dersler = s.courses.filter(c => c.grade === hk.sinifGrade && norm(c.name) === norm(hk.dersAdi));
        dersler.forEach(course => {
          const siniflar = s.classes.filter(cl => cl.grade === hk.sinifGrade && (cl.assignments || []).some(a => a.courseId === course.id));
          siniflar.forEach(cls => {
            const mevcutMetinler = new Set(s.sinavHavuzu.sorular.filter(q => q.classId === cls.id && q.courseId === course.id).map(q => q.soruMetni));
            hk.sorular.forEach(hq => {
              if (mevcutMetinler.has(hq.soruMetni)) return;
              s.sinavHavuzu.sorular.push({
                id: uid("sr"),
                classId: cls.id,
                courseId: course.id,
                tur: hq.tur,
                soruMetni: hq.soruMetni,
                secenekler: (hq.secenekler || []).map(sc => ({ id: uid("sc"), harf: sc.harf, metin: sc.metin, dogru: !!sc.dogru })),
                cevapAnahtari: hq.cevapAnahtari || "",
                puan: hq.puan,
                konu: hq.konu || "",
                donem: hq.donem || ""
              });
              mevcutMetinler.add(hq.soruMetni);
            });
          });
        });
      });
    }
  }
  // Genel durum: bir sınıf, ilk soru havuzu seed migrasyonu (yukarıdaki
  // soruHavuzuHazirYuklendi bloğu) çalıştıktan SONRA bir derse atandıysa
  // (ör. kullanıcı "Ürün Tasarımı ve Prototip Yapma" dersini 12-B'ye
  // SONRADAN atadı — Kasım 2026 ders programında bu ders sadece 12-A için
  // vardı), o sınıf ilk seed'den hiç pay almamış oluyordu (migrasyon tek
  // seferlik, bayrak zaten true). Bu, HER SINIF+DERS kombinasyonunu
  // (sadece belirli bir dersAdi değil, dosyadaki TÜM kayıtları) tek
  // seferlik tarayıp, o an atanmış ama hazır sorulardan hiç payı olmayan
  // sınıflara eksik soruları ekler — soruMetni ile zaten var mı kontrol
  // edilerek, mevcut hiçbir soru asla tekrar eklenmez/değiştirilmez.
  if (!s.soruHavuzuSonradanAtananSiniflarGuncellemesi2026) {
    s.soruHavuzuSonradanAtananSiniflarGuncellemesi2026 = true;
    if (typeof SORU_HAVUZU_HAZIR_VERI !== "undefined") {
      const norm = v => String(v || "").trim().toLocaleLowerCase("tr-TR");
      SORU_HAVUZU_HAZIR_VERI.forEach(hk => {
        const dersler = s.courses.filter(c => c.grade === hk.sinifGrade && norm(c.name) === norm(hk.dersAdi));
        dersler.forEach(course => {
          const siniflar = s.classes.filter(cl => cl.grade === hk.sinifGrade && (cl.assignments || []).some(a => a.courseId === course.id));
          siniflar.forEach(cls => {
            const mevcutMetinler = new Set(s.sinavHavuzu.sorular.filter(q => q.classId === cls.id && q.courseId === course.id).map(q => q.soruMetni));
            hk.sorular.forEach(hq => {
              if (mevcutMetinler.has(hq.soruMetni)) return;
              s.sinavHavuzu.sorular.push({
                id: uid("sr"),
                classId: cls.id,
                courseId: course.id,
                tur: hq.tur,
                soruMetni: hq.soruMetni,
                secenekler: (hq.secenekler || []).map(sc => ({ id: uid("sc"), harf: sc.harf, metin: sc.metin, dogru: !!sc.dogru })),
                cevapAnahtari: hq.cevapAnahtari || "",
                puan: hq.puan,
                konu: hq.konu || "",
                donem: hq.donem || ""
              });
              mevcutMetinler.add(hq.soruMetni);
            });
          });
        });
      });
    }
  }
  s.classes.forEach(cl => {
    cl.assignments.forEach(a => {
      if (!Array.isArray(a.eligibleTeacherIds)) a.eligibleTeacherIds = [];
      if (typeof a.teacherCount !== "number") a.teacherCount = a.eligibleTeacherIds.length > 0 ? 1 : 0;
      if (!Array.isArray(a.roomIds)) a.roomIds = a.roomId ? [a.roomId] : [];
    });
  });
  const c12a = s.classes.find(c => c.id === "cl-12a");
  if (c12a && (!c12a.schoolDays || c12a.schoolDays.length === 0)) c12a.schoolDays = [0, 1];
  const c12b = s.classes.find(c => c.id === "cl-12b");
  if (c12b && (!c12b.schoolDays || c12b.schoolDays.length === 0)) c12b.schoolDays = [3, 4];
  Object.values(s.schedule || {}).forEach(cell => {
    if (!Array.isArray(cell.teacherIds)) cell.teacherIds = [];
    if (!Array.isArray(cell.roomIds)) cell.roomIds = cell.roomId ? [cell.roomId] : [];
  });
  return s;
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return normalizeState(defaultState());
    return normalizeState(JSON.parse(raw));
  } catch (e) { return normalizeState(defaultState()); }
}

/* ============ Dönem Arşivi — IndexedDB ============
   Dönem Arşivi kayıtlarının HER BİRİ o anki TÜM sistemin dondurulmuş
   kopyasıdır — yıllar içinde birikince localStorage'ın küçük (tipik
   5-10 MB) kotasına takılmaması için bunları ayrı, çok daha büyük
   kapasiteli IndexedDB'de tutuyoruz. Ana çalışma verisi (S'nin geri
   kalanı) hâlâ localStorage'da (bkz. save()), değişmedi — sadece
   donemArsivi oradan çıkarıldı. IndexedDB yoksa/başarısız olursa
   sessizce atlanır, program yine de çalışmaya devam eder (sadece o
   oturumda arşivleme kalıcı olmaz). */
const ARSIV_DB_ADI = "aok-arsiv-db";
const ARSIV_DEPO_ADI = "kayitlar";
let arsivDbSozu = null;
function arsivDbAc() {
  if (arsivDbSozu) return arsivDbSozu;
  arsivDbSozu = new Promise((resolve, reject) => {
    if (!window.indexedDB) { reject(new Error("IndexedDB desteklenmiyor")); return; }
    const istek = indexedDB.open(ARSIV_DB_ADI, 1);
    istek.onupgradeneeded = () => {
      const db = istek.result;
      if (!db.objectStoreNames.contains(ARSIV_DEPO_ADI)) db.createObjectStore(ARSIV_DEPO_ADI, { keyPath: "id" });
    };
    istek.onsuccess = () => resolve(istek.result);
    istek.onerror = () => reject(istek.error);
  });
  return arsivDbSozu;
}
function arsivTumunuYukle() {
  return arsivDbAc().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(ARSIV_DEPO_ADI, "readonly");
    const istek = tx.objectStore(ARSIV_DEPO_ADI).getAll();
    istek.onsuccess = () => resolve(istek.result || []);
    istek.onerror = () => reject(istek.error);
  })).catch(() => []);
}
function arsivKaydetIDB(kayit) {
  return arsivDbAc().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(ARSIV_DEPO_ADI, "readwrite");
    tx.objectStore(ARSIV_DEPO_ADI).put(kayit);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  })).catch(() => false);
}
function arsivSilIDB(id) {
  return arsivDbAc().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(ARSIV_DEPO_ADI, "readwrite");
    tx.objectStore(ARSIV_DEPO_ADI).delete(id);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  })).catch(() => false);
}
function donemArsiviKaydiOnar(a) {
  if (!a.id) a.id = uid("da");
  if (typeof a.etiket !== "string") a.etiket = "";
  if (typeof a.tarih !== "string") a.tarih = "";
  if (!a.veri || typeof a.veri !== "object") a.veri = {};
  if (Array.isArray(a.veri.donemArsivi) && a.veri.donemArsivi.length) a.veri.donemArsivi = [];
  return a;
}
/* S.donemArsivi o an ne taşıyorsa (ör. bu güncellemeden ÖNCE kaydedilmiş,
   hâlâ eski usul gömülü arşivler içeren bir yedek dosyası ya da isimli
   sürüm yeni açıldıysa) IndexedDB'ye bir kerelik aktarılır, sonra
   IndexedDB'deki GÜNCEL TAM liste S.donemArsivi'ye yazılır. Böylece
   Dönem Arşivi; hangi isimli sürümde/yedekte olduğunuzdan bağımsız,
   kalıcı, tek ve her zaman eksiksiz bir kayıt olarak kalır — sürüm
   değiştirmek ya da yedek yüklemek onu asla sıfırlamaz/üzerine yazmaz. */
async function arsivSenkronEt() {
  const eldeki = Array.isArray(S.donemArsivi) ? S.donemArsivi : [];
  for (const a of eldeki) {
    if (a && a.id) await arsivKaydetIDB(donemArsiviKaydiOnar(JSON.parse(JSON.stringify(a))));
  }
  const tum = await arsivTumunuYukle();
  tum.forEach(donemArsiviKaydiOnar);
  S.donemArsivi = tum;
}

let S = loadState();
/* ============ Genel Geri Al / İleri Al ============
   Word'deki gibi, hangi modülde/sayfada olursa olsun çalışan çok adımlı
   geri al/ileri al — her save() çağrısından ÖNCEKİ tam durumu (localStorage'a
   yazılmış hâliyle) bir yığında (undoStack) biriktirir. Bellek şişmesin diye
   en fazla UNDO_STACK_MAX adım saklanır (en eskisi atılır). Yeni bir
   değişiklik yapılınca (geri al/ileri al SIRASINDA değil) redoStack sıfırlanır
   — tıpkı Word'de yeni bir şey yazınca "ileri" seçeneğinin kaybolması gibi. */
let undoStack = [];
let redoStack = [];
let undoRedoInProgress = false;
const UNDO_STACK_MAX = 50;
function save() {
  // Arşiv Görüntüleme modunda (views.js — arsivGoruntulemeyeGir) S geçici
  // olarak eski bir Dönem Arşivi kopyasını gösteriyor — bu ASLA gerçek
  // kayda (localStorage/bulut/undo yığını) karışmamalı. Tek, merkezi
  // koruma burası: save() baştan çıkarsa aşağıdaki hiçbir yan etki
  // (localStorage yazımı, bulut/Firestore senkronu, undo/redo, programlar
  // senkronu) hiç çalışmaz — kullanıcı "Canlı Çalışmaya Dön" diyene kadar
  // arşivdeki hiçbir görüntüleme/yanlışlıkla tıklama kalıcı veriye dokunmaz.
  if (typeof arsivGoruntulemeId !== "undefined" && arsivGoruntulemeId) return;
  const prevRaw = localStorage.getItem(LS_KEY);
  if (!undoRedoInProgress) {
    if (prevRaw) {
      undoStack.push(prevRaw);
      if (undoStack.length > UNDO_STACK_MAX) undoStack.shift();
    }
    redoStack = [];
  }
  S.__senkronZamani = new Date().toISOString();
  // Dönem Arşivi artık burada DEĞİL, IndexedDB'de tutuluyor (bkz. yukarıdaki
  // arsivSenkronEt/arsivKaydetIDB) — ana kayıt küçük ve hızlı kalsın diye
  // her save()'de buraya yeniden gömülmüyor.
  localStorage.setItem(LS_KEY, JSON.stringify(Object.assign({}, S, { donemArsivi: [] })));
  scheduleProgramSenkronizeEt();
  bulutaSenkronEt();
  if (typeof bulutaFirestoreSenkronEt === "function") bulutaFirestoreSenkronEt();
  if (typeof showSaveToast === "function") showSaveToast(!undoRedoInProgress && undoStack.length > 0);
  if (typeof renderUndoRedoBar === "function") renderUndoRedoBar();
}
/* ============ Bilgisayarlar Arası Otomatik Senkronizasyon ============
   Kullanıcı OneDrive kullanıyorsa (bkz. electron/main.js), her save()
   çağrısında mevcut çalışma OneDrive'daki ortak dosyaya da yazılır.
   Program açılışında (bkz. app.js) bulutSenkronunuKontrolEt() çağrılıp
   o dosyadaki veri bu bilgisayardakinden daha yeniyse (başka bir
   bilgisayarda kaydedilmişse) otomatik olarak buraya aktarılır — yedek
   dosyası alıp elle yüklemeye gerek kalmaz. OneDrive yoksa (electron
   dışı ortam ya da syncWrite/syncRead tanımsız) bu işlemler sessizce
   atlanır, uygulama eskisi gibi sadece yerel çalışır. */
function bulutaSenkronEt() {
  if (!(window.desktop && window.desktop.isElectron && window.desktop.syncWrite)) return;
  // Dönem Arşivi burada da taşınmıyor — her kayıtta büyüyen arşivi bulut
  // dosyasına tekrar tekrar yazmaya gerek yok, IndexedDB zaten kalıcı.
  try { window.desktop.syncWrite(JSON.stringify(Object.assign({}, S, { donemArsivi: [] }))); } catch (e) {}
}
async function bulutSenkronunuKontrolEt() {
  if (typeof arsivGoruntulemeId !== "undefined" && arsivGoruntulemeId) return; // Arşiv Görüntüleme'de dışarıdan veri uygulanmaz
  if (!(window.desktop && window.desktop.isElectron && window.desktop.syncRead)) return;
  let raw;
  try { raw = await window.desktop.syncRead(); } catch (e) { return; }
  if (!raw) return;
  let bulutState;
  try { bulutState = JSON.parse(raw); } catch (e) { return; }
  const bulutZaman = bulutState.__senkronZamani || "";
  const yerelZaman = S.__senkronZamani || "";
  if (!bulutZaman || bulutZaman <= yerelZaman) return;
  S = normalizeState(bulutState);
  localStorage.setItem(LS_KEY, JSON.stringify(Object.assign({}, S, { donemArsivi: [] })));
  if (typeof arsivSenkronEt === "function") await arsivSenkronEt();
  if (typeof renderTabbar === "function") renderTabbar();
  if (typeof renderMain === "function") renderMain();
  if (typeof renderYilWidget === "function") renderYilWidget();
  if (typeof showSaveToast === "function") showSaveToast(false, "Veriler başka bir bilgisayardan senkronize edildi");
}
function scheduleProgramSenkronizeEt() {
  if (!Array.isArray(S.schedulePrograms) || !S.activeScheduleProgramId) return;
  const p = S.schedulePrograms.find(x => x.id === S.activeScheduleProgramId);
  if (p) p.schedule = JSON.parse(JSON.stringify(S.schedule));
}

// Geri al/ileri al sonrası ekranı güncelleyen ortak adım — hangi modülde/
// sayfada olunursa olsun (sekmeler dahil) her şeyi yeniden çizer.
function undoRedoEkraniGuncelle() {
  if (typeof renderTabbar === "function") renderTabbar();
  if (typeof renderMain === "function") renderMain();
  if (typeof renderYilWidget === "function") renderYilWidget();
  if (typeof renderDalFiltresiWidget === "function") renderDalFiltresiWidget();
  if (typeof renderSidebarBrand === "function") renderSidebarBrand();
}
function genelGeriAl() {
  if (!undoStack.length) return;
  const currentRaw = localStorage.getItem(LS_KEY);
  const prevRaw = undoStack.pop();
  let restored;
  try { restored = normalizeState(JSON.parse(prevRaw)); } catch (e) { return; }
  if (currentRaw) {
    redoStack.push(currentRaw);
    if (redoStack.length > UNDO_STACK_MAX) redoStack.shift();
  }
  // Dönem Arşivi artık ayrı (IndexedDB) ve dondurulmuş/kalıcıdır — geri al/
  // ileri al bunu hiç etkilememeli, canlı listeyi olduğu gibi koru.
  restored.donemArsivi = S.donemArsivi;
  S = restored;
  undoRedoInProgress = true;
  save();
  undoRedoInProgress = false;
  undoRedoEkraniGuncelle();
}
function genelIleriAl() {
  if (!redoStack.length) return;
  const currentRaw = localStorage.getItem(LS_KEY);
  const nextRaw = redoStack.pop();
  let restored;
  try { restored = normalizeState(JSON.parse(nextRaw)); } catch (e) { return; }
  if (currentRaw) {
    undoStack.push(currentRaw);
    if (undoStack.length > UNDO_STACK_MAX) undoStack.shift();
  }
  restored.donemArsivi = S.donemArsivi;
  S = restored;
  undoRedoInProgress = true;
  save();
  undoRedoInProgress = false;
  undoRedoEkraniGuncelle();
}

function loadVersions() {
  try { return JSON.parse(localStorage.getItem(VERSIONS_KEY)) || []; } catch (e) { return []; }
}
function saveVersionsList(v) { localStorage.setItem(VERSIONS_KEY, JSON.stringify(v)); }

function courseById(id) { return S.courses.find(c => c.id === id); }
function teacherById(id) { return S.teachers.find(t => t.id === id); }
function roomById(id) { return S.rooms.find(r => r.id === id); }
function classById(id) { return S.classes.find(c => c.id === id); }
function isletmeById(id) { return S.isletmeler.find(i => i.id === id); }

function dalTanimiById(id) { return S.dalTanimlari.find(d => d.id === id); }
function dalTanimiForSube(sube) { return S.dalTanimlari.find(d => (d.subeler || []).includes(sube)); }
/* "10-A", "12/A", "AMP 10-A" gibi serbest metinlerden de şube harfini
   çıkarır; ayrıştıramazsa null döner — çağıran taraf bunu "emin değilim,
   göstermeye devam et" olarak ele almalı (asla sessizce gizleme nedeni
   olmamalı). */
function sinifAdindanSubeAyikla(sinifAdi) {
  // "10-A" / "12/B" gibi ayraçlı biçimlerin yanında, "AMP 9A" gibi ayraçsız
  // (rakamın hemen ardından boşluksuz harf gelen) biçimleri de tanır —
  // ayraç yoksa harf rakama bitişik olmalı, yoksa "2026 Yılı" gibi
  // alakasız metinleri şube harfi sanmasın diye.
  const m = String(sinifAdi || "").toLocaleUpperCase("tr-TR")
    .match(/\d+(?:\s*[-/]\s*([A-ZÇĞİÖŞÜ])|([A-ZÇĞİÖŞÜ]))\b/);
  return m ? (m[1] || m[2]) : null;
}

/* Yeni Öğretim Yılına Geç — bir sınıf/öğrenci adındaki sınıf numarasını
   bulup çıkarır (sinifAdiGradeCikar) ya da bir üst sınıfa yükseltir
   (sinifAdiBirUstSinifaBump), "9-A"/"9/A"/"AMP 9A" gibi her yazım şeklini
   (sadece ilk rakam dizisine bakarak) kapsar. Rakam bulamazsa null döner —
   çağıran taraf bunu "ayrıştıramadım, dokunma" olarak ele almalı, asla
   tahmin etmemeli. */
function sinifAdiGradeCikar(sinifAdi) {
  const m = String(sinifAdi || "").match(/\d+/);
  return m ? parseInt(m[0], 10) : null;
}
function sinifAdiBirUstSinifaBump(sinifAdi) {
  const s = String(sinifAdi || "");
  const m = s.match(/\d+/);
  if (!m) return null;
  return s.slice(0, m.index) + (parseInt(m[0], 10) + 1) + s.slice(m.index + m[0].length);
}

/* Zamanlayıcının kendi eski/sabit dal kategorisi (DAL_LABELS) ile yeni,
   Ayarlar'dan yönetilen S.dalTanimlari arasındaki köprü. "Gerçek" bir dal
   olmayan, zamanlayıcıya özgü kategoriler (9. sınıf ortak, seçmeli, idari
   vb.) hariç tutulur. */
const DAL_OZEL_KATEGORILER = ["ORTAK9", "SERT", "ORTAK", "IDARI", "HERDAL"];
/* dalTanimiForSube(sube) SADECE şube harfine bakar — ama 9. sınıf gibi
   dal-bağımsız (DAL_OZEL_KATEGORILER) sınıflar da bir şube harfi
   paylaştığı için (ör. "9-A" harfi "A", tıpkı MBO dalının "A" şubesi
   gibi) Aktif Dal süzgeci tarafından yanlışlıkla bir dala kilitleniyordu
   (denetimde bulundu: "Bilgisayarlı Makine İmalatı Dalı" seçiliyken 9-A
   bütün modüllerden sessizce kayboluyordu, oysa 9. sınıf ortak ders
   yükü hiçbir dala özgü değil). Bu sarmalayıcı, sinifAdi'nın GERÇEKTEN
   eşleştiği S.classes kaydının class.dal'ına bakıp, o sınıf dal-bağımsız
   bir kategorideyse null döner — çağıran taraf bunu şube hiç
   ayrıştırılamamış gibi ("bu sınıf için dal filtresi uygulanmaz, her
   zaman göster") ele alır. Sınıf bulunamazsa (serbest metin sinif adı,
   S.classes'ta karşılığı yoksa) normal şube→dal eşleşmesine döner. */
function dalTanimiForSinifAdi(sinifAdi) {
  const sube = sinifAdindanSubeAyikla(sinifAdi);
  if (!sube) return null;
  const grade = sinifAdiGradeCikar(sinifAdi);
  if (grade != null) {
    const cls = S.classes.find(c => c.grade === grade && sinifAdindanSubeAyikla(c.name) === sube);
    if (cls && DAL_OZEL_KATEGORILER.includes(cls.dal)) return null;
  }
  return dalTanimiForSube(sube);
}
/* S.dalTanimlari'ndeki bir dalın, zamanlayıcının eski kodundaki (ör. "MBO")
   karşılığını bulur — o dalın şubelerinden birine ait, programa dahil
   (excludeFromDistribution olmayan) ve "özel kategori" olmayan gerçek bir
   sınıfın class.dal değerine bakarak. Böylece Kalfalık/Ustalık, Beceri
   Sınavı ve Ders Havuzu ekranlarında gösterilen isim Ayarlar'daki güncel
   dal adını kullanabilir, ama kayıtlı veride hâlâ eski kod saklanmaya
   devam eder — var olan kayıtlar bozulmaz, zamanlayıcı etkilenmez. */
function dalTanimindanEskiDalKodu(dalTanimId) {
  const dt = dalTanimiById(dalTanimId);
  if (!dt) return null;
  for (const sube of (dt.subeler || [])) {
    const cls = S.classes.find(c => !c.excludeFromDistribution && c.dal && !DAL_OZEL_KATEGORILER.includes(c.dal) && sinifAdindanSubeAyikla(c.name) === sube);
    if (cls) return cls.dal;
  }
  return null;
}

function assignedCoursesForClass(cls) {
  return (cls.assignments || []).map(a => courseById(a.courseId)).filter(Boolean);
}
