/* ============================================================
   ARAYÜZ (VIEWS)
   ============================================================ */

const MODULES = [
  { id: "ana", label: "Ana Sayfa", icon: "home", group: null },
  { id: "ders-programi", label: "Ders Programı", icon: "calendar", group: "Ders Planlama" },
  { id: "yillik-plan", label: "Yıllık Plan", icon: "note", group: "Ders Planlama" },
  { id: "gunluk-plan", label: "Günlük Plan", icon: "book", group: "Ders Planlama" },
  { id: "ders-bilgi-formu", label: "Ders Bilgi Formları", icon: "stack", group: "Ders Planlama" },
  { id: "ogrenci-listesi", label: "Öğrenci Listesi", icon: "school", group: "Öğrenci & Kadro" },
  { id: "norm-kadro", label: "Norm Kadro", icon: "chart", group: "Öğrenci & Kadro" },
  { id: "ders-dagitim-cizelgesi", label: "Ders Dağılım Çizelgesi", icon: "report", group: "Öğrenci & Kadro" },
  { id: "derslik-cizelgesi", label: "Derslik Dağılım Çizelgesi", icon: "report", group: "Öğrenci & Kadro" },
  { id: "dal-yerlestirme", label: "Dal Yerleştirme", icon: "shuffle", group: "Dal Yerleştirme" },
  { id: "staj-yerlestirme", label: "Staj Yerleştirme", icon: "briefcase", group: "Staj" },
  { id: "staj-takip", label: "Stajda Olan Öğrenciler", icon: "calendarCheck", group: "Staj" },
  { id: "atolye-envanter", label: "Atölye / Envanter", icon: "tool", group: "Atölye" },
  { id: "performans", label: "Performans Kriterleri", icon: "star", group: "Sınav & Değerlendirme" },
  { id: "sinav-havuzu", label: "Sınav Havuzu / Çalışma Kağıdı", icon: "question", group: "Sınav & Değerlendirme" },
  // (2026 Aralık, kullanıcı isteği: "Sınav Notları ve Sonuç Karnesi'ni
  // çıkaralım, zaten onları e-Okul takip ediyor") Sınav Notları/Sonuç
  // Karnesi sidebar'dan kaldırıldı — not takibi zaten resmi olarak
  // e-Okul üzerinden yapıldığı için burada tekrar tutulmasına gerek
  // görülmedi. Performans Notları (farklı bir şey, e-Okul'un kapsamadığı)
  // KALDI. Altta yatan kod/veri (viewSinavNotlari, viewSonucKarnesi,
  // S.sinavNotlari vb.) kasıtlı olarak SİLİNMEDİ — sadece sidebar girişi
  // kaldırıldı (Dal Tanımları/Toplantılar'daki aynı tradeoff).
  { id: "performans-notlari", label: "Performans Notları", icon: "percent", group: "Sınav & Değerlendirme" },
  { id: "kalfalik-ustalik", label: "Kalfalık / Ustalık Sınavı", icon: "medal", group: "Sınav & Değerlendirme" },
  { id: "beceri-sinavi", label: "Beceri Sınavı", icon: "clipboardCheck", group: "Sınav & Değerlendirme" },
  { id: "sorumluluk-sinavi", label: "Sorumluluk Sınavı", icon: "penSquare", group: "Sınav & Değerlendirme" },
  { id: "donem-raporlari", label: "Ders Kesim / Yazılı Teslim", icon: "report", group: "Dönem Raporları" },
  { id: "seflik-raporu", label: "Şeflik Aylık Raporu", icon: "calendarCheck", group: "Dönem Raporları" },
  // (2026 Aralık, kullanıcı isteği: "toplantı diye bir şey kalmasın")
  // Rehberlik Faaliyet Raporu, "Toplantılar" diye ayrı bir grup/başlık
  // altında DEĞİL — Dönem Raporları'nın bir parçası olarak kendi başına
  // bir sidebar maddesi. Diğer dört toplantı türü (Şube/Zümre/Veli/İl)
  // tamamen kaldırıldı (bkz. TOPLANTI_TABS'in eski hali, git geçmişi).
  { id: "rehberlik-raporu", label: "Rehberlik Faaliyet Raporu", icon: "clipboardCheck", group: "Dönem Raporları" },
  { id: "ayarlar", label: "Ayarlar", icon: "settings", group: "Sistem" }
];
const DERS_PROGRAMI_TABS = [
  { id: "havuz", label: "Ders Havuzu", icon: "book" },
  { id: "ogretmen", label: "Öğretmenler", icon: "users" },
  { id: "sinif", label: "Sınıflar ve Ders Atama", icon: "school" },
  { id: "koordinatorluk", label: "Koordinatörlük", icon: "building" },
  { id: "programlar", label: "Programlar", icon: "grid" },
  { id: "doluluk", label: "Ders Doluluk", icon: "grid" }
];
/* "Dal Yerleştirme" 9. sınıf öğrencilerinin 10. sınıfa geçerken hangi dala
   (bkz. Ayarlar > Dallar, S.dalTanimlari) gideceğinin planlanmasıdır — "Staj
   Yerleştirme" ile BİREBİR AYNI desen (not ortalaması + tercih + kontenjan +
   otomatik yerleştirme), ama hedef bir işletme değil bir dal. */
const DAL_YERLESTIRME_TABS = [
  { id: "ogrenciler", label: "Öğrenciler", icon: "school" },
  { id: "not-ortalamalari", label: "Not Ortalamaları", icon: "percent" },
  { id: "tercihler", label: "Tercihler", icon: "star" },
  { id: "kontenjanlar", label: "Dal Kontenjanları", icon: "building" },
  { id: "sonuc", label: "Sonuç / Yerleştirme", icon: "badge" }
];
const STAJ_TABS = [
  { id: "ogrenciler", label: "Öğrenciler", icon: "school" },
  { id: "not-ortalamalari", label: "Not Ortalamaları", icon: "percent" },
  { id: "tercihler", label: "Tercihler", icon: "star" },
  { id: "kontenjanlar", label: "İşletme Kontenjanları", icon: "building" },
  { id: "sonuc", label: "Sonuç / Yerleştirme", icon: "badge" }
];
/* "Staj Yerleştirme" gelecek yıl staja gidecek (bugün 11. sınıf) öğrencilerin
   PLANLAMASI içindir (not ortalaması/tercih/otomatik yerleştirme). "Stajda
   Olan Öğrenciler" ise bambaşka bir modül: bu yıl GERÇEKTEN işletmede staj
   yapan öğrencilerin takibi — sorumlu öğretmen ataması ve gün/ay bazlı
   devamsızlık çizelgesi. İkisi kasıtlı olarak ayrı veri kaynağı kullanır
   (S.students / S.stajdakiOgrenciler) — bkz. model.js'teki geçiş notu. */
const STAJ_TAKIP_TABS = [
  { id: "ogrenciler", label: "Öğrenciler", icon: "school" },
  { id: "isletmeler", label: "İşletmelere Göre", icon: "building" },
  { id: "devamsizlik", label: "Devamsızlık", icon: "calendarCheck" },
  { id: "not-fisi", label: "Not Fişi", icon: "percent" }
];
/* Kullanıcı isteği (2026 Aralık): Şube Öğretmenler Kurulu / Zümre Toplantısı /
   Veli Toplantısı eskiden TEK bir "Okul Zümresi" ekranından, modalde
   "Toplantı Türü" diye bir iç içe dropdown ile oluşturuluyordu — kullanıcı
   bunu istemedi ("ben Şube Öğretmenler Kurulu tutanağı oluşturacaksam bunu
   niye Okul Zümresi modülünün içinden yapayım"). Artık her tür Toplantılar
   altında AYRI, doğrudan erişilebilir bir alt-sekme; her sekme SADECE kendi
   türündeki tutanakları listeler (viewToplantiTur(tur), aşağıda) ve "Yeni
   Tutanak Ekle" modalinde tür zaten sabit olduğu için artık SEÇİLMİYOR
   (addToplanti(tur) parametresi). Veri modeli (toplantı kaydının `tur`
   alanı) DEĞİŞMEDİ — sadece navigasyon/giriş noktaları ayrıldı, var olan
   kayıtlar bozulmadan kendi türünün sekmesinde görünmeye devam ediyor. */
// (2026 Aralık, kullanıcı isteği: "Toplantılar sekmesi çok eksik, onu
// oradan çıkartalım... toplantı diye bir şey kalmasın") "Toplantılar" diye
// ayrı bir sidebar grubu/modülü ARTIK YOK. Şube Öğretmenler Kurulu/Zümre
// Toplantısı/Veli Toplantısı/İl Zümresi tamamen kaldırıldı — İl Zümresi
// zaten hiç yapılmamış bir yer tutucuydu, diğer üçü de toplantı gündemine
// göre elle hazırlanması gerektiği için sabit bir şablonun işe yaramadığı
// kullanıcı tarafından belirtildi. Rehberlik Faaliyet Raporu (gerçekten
// tamamlanmış, daha sabit biçimli bir rapor) ise "Dönem Raporları"
// grubunun altına kendi başına bir modül olarak taşındı (bkz. MODULES'teki
// "rehberlik-raporu" girişi) — artık hiçbir yerde "Toplantı" başlığı
// görünmüyor. Altta yatan veri (S.toplantilar, addToplanti/viewToplantiTur
// vb.) kasıtlı olarak SİLİNMEDİ — sadece dört türe giden sidebar girişi
// kaldırıldı (Dal Tanımları'nda olduğu gibi aynı tradeoff).
let activeModule = "ana";
let activeTab = "havuz";
let activeStajTab = "ogrenciler";
let activeDalYerlestirmeTab = "ogrenciler";
let activeStajTakipTab = "ogrenciler";
let activeIsletmeBelirlemeTutanakId = null;
let activeClassId = S.classes[0] ? S.classes[0].id : null;
let activeTeacherId = S.teachers[0] ? S.teachers[0].id : null;
let multiSelectMode = false;
let selectedTeacherCells = new Set();
let activeOffTeacherId = null;
let activePlanSistem = "eski";
let activePlanEntryId = { yillik: null, gunluk: null };

/* ---- Sol Menü: Aktif Dal süzgeci ----
   Alan birden fazla dala ayrılmışsa (bkz. Ayarlar > Dallar, S.dalTanimlari),
   bu küresel süzgeç Öğrenci Listesi/Performans/Norm Kadro ekranı/Yıllık ve
   Günlük Plan'ı seçilen dala göre daraltır. "ALL" = Tüm Dallar (süzgeç yok).
   Diğer nav state'leri (activeModule vb.) gibi kalıcı değil, sayfa
   yenilenince sıfırlanır. Not: bu, zamanlayıcının kendi "dal" kategorisinden
   (DAL_LABELS/course.dal/class.dal, bkz. model.js) tamamen bağımsızdır. */
let dalFiltresi = "ALL";
function setDalFiltresi(id) {
  dalFiltresi = S.dalTanimlari.some(d => d.id === id) ? id : "ALL";
  renderDalFiltresiWidget();
  renderMain();
}
function renderDalFiltresiWidget() {
  const el = document.getElementById("dal-switcher");
  if (!el) return;
  if (!S.dalTanimlari.length) { el.innerHTML = ""; el.className = "dal-switcher no-print"; return; }
  const options = [`<option value="ALL">Tüm Dallar</option>`]
    .concat(S.dalTanimlari.map(d => `<option value="${d.id}" ${d.id === dalFiltresi ? "selected" : ""}>${escHtml(d.ad || "Dal")}</option>`));
  const aktifDal = dalTanimiById(dalFiltresi);
  el.className = "dal-switcher no-print" + (aktifDal ? " dal-switcher-" + aktifDal.renkKey : "");
  el.innerHTML = `<label>Aktif Dal</label><select onchange="setDalFiltresi(this.value)">${options.join("")}</select>`;
}

/* ---- Sol Menü: kategori akordeonu ----
   Modüller MODULES[].group alanına göre kategorilere ayrılır; her an
   yalnızca bir kategori açık gösterilir (expandedGroup), diğerleri
   başlığa küçültülmüş halde durur — kalabalığı azaltır. Bir modül
   seçildiğinde kategorisi otomatik açılır. Alt modülü olan modüller
   (Ders Programı, Staj Yerleştirme, Toplantılar) aktifken alt
   sekmeleri kendi düğmesinin hemen altında satır içi açılır. */
let expandedGroup = "Ders Planlama";
function moduleGroupOf(id) {
  const mod = MODULES.find(m => m.id === id) || (id === "ders-programi-secim" ? MODULES.find(m => m.id === "ders-programi") : null);
  return mod ? mod.group : null;
}
function toggleGroup(g) {
  expandedGroup = (expandedGroup === g) ? null : g;
  renderTabbar();
}
function subTabButtonsFor(moduleId) {
  if (moduleId === "ders-programi") {
    return DERS_PROGRAMI_TABS.map(t =>
      `<button class="nav-btn sub ${t.id === activeTab ? 'active' : ''}" onclick="setTab('${t.id}')">${icon(t.icon)}<span>${t.label}</span></button>`
    ).join("");
  }
  if (moduleId === "dal-yerlestirme") {
    return DAL_YERLESTIRME_TABS.map(t =>
      `<button class="nav-btn sub ${t.id === activeDalYerlestirmeTab ? 'active' : ''}" onclick="setDalYerlestirmeTab('${t.id}')">${icon(t.icon)}<span>${t.label}</span></button>`
    ).join("");
  }
  if (moduleId === "staj-yerlestirme") {
    return STAJ_TABS.map(t =>
      `<button class="nav-btn sub ${t.id === activeStajTab ? 'active' : ''}" onclick="setStajTab('${t.id}')">${icon(t.icon)}<span>${t.label}</span></button>`
    ).join("");
  }
  if (moduleId === "staj-takip") {
    return STAJ_TAKIP_TABS.map(t =>
      `<button class="nav-btn sub ${t.id === activeStajTakipTab ? 'active' : ''}" onclick="setStajTakipTab('${t.id}')">${icon(t.icon)}<span>${t.label}</span></button>`
    ).join("");
  }
  return "";
}
function renderTabbar() {
  let lastGroup = null;
  const parts = [];
  MODULES.forEach(m => {
    if (!m.group) {
      const isActive = m.id === activeModule;
      parts.push(`<button class="nav-btn ${isActive ? 'active' : ''}" onclick="setModule('${m.id}')">${icon(m.icon)}<span>${m.label}</span></button>`);
      return;
    }
    if (m.group !== lastGroup) {
      lastGroup = m.group;
      const open = m.group === expandedGroup;
      parts.push(`<button class="nav-group-header ${open ? 'open' : ''}" onclick="toggleGroup('${jsq(m.group)}')"><span>${m.group}</span>${icon("chevron")}</button>`);
    }
    if (m.group !== expandedGroup) return;
    const isActive = m.id === activeModule || (m.id === 'ders-programi' && activeModule === 'ders-programi-secim');
    const hasSubTabs = ['ders-programi', 'dal-yerlestirme', 'staj-yerlestirme', 'staj-takip'].includes(m.id);
    if (isActive && hasSubTabs) {
      parts.push(`<div class="nav-btn active" style="cursor:default;">${icon(m.icon)}<span>${m.label}</span></div>`);
    } else {
      parts.push(`<button class="nav-btn ${isActive ? 'active' : ''}" onclick="setModule('${m.id}')">${icon(m.icon)}<span>${m.label}</span></button>`);
    }
    if (isActive) parts.push(subTabButtonsFor(m.id));
  });
  document.getElementById("tabbar").innerHTML = parts.join("");
  renderSubTabbar();
}
function renderSubTabbar() {
  document.getElementById("subtabbar").innerHTML = "";
}
function setModule(id) {
  activeModule = id;
  if (id === "ders-programi" && !DERS_PROGRAMI_TABS.some(t => t.id === activeTab)) activeTab = "havuz";
  if (id === "dal-yerlestirme" && !DAL_YERLESTIRME_TABS.some(t => t.id === activeDalYerlestirmeTab)) activeDalYerlestirmeTab = "ogrenciler";
  if (id === "staj-yerlestirme" && !STAJ_TABS.some(t => t.id === activeStajTab)) activeStajTab = "ogrenciler";
  if (id === "staj-takip" && !STAJ_TAKIP_TABS.some(t => t.id === activeStajTakipTab)) activeStajTakipTab = "ogrenciler";
  const grup = moduleGroupOf(id);
  if (grup) expandedGroup = grup;
  selectedTeacherCells.clear();
  multiSelectMode = false;
  renderTabbar();
  renderMain();
  window.scrollTo(0, 0);
}
function setTab(id) { activeTab = id; selectedTeacherCells.clear(); multiSelectMode = false; renderTabbar(); renderMain(); window.scrollTo(0, 0); }
function setDalYerlestirmeTab(id) { activeDalYerlestirmeTab = id; renderTabbar(); renderMain(); window.scrollTo(0, 0); }
function setStajTab(id) { activeStajTab = id; renderTabbar(); renderMain(); window.scrollTo(0, 0); }
function setStajTakipTab(id) { activeStajTakipTab = id; renderTabbar(); renderMain(); window.scrollTo(0, 0); }

// Birçok ekranda (Devamsızlık, Performans, Kalfalık/Ustalık vb.) tablo
// ekrandan taşıyor — önceden kullanıcı bunu ancak fare/trackpad ile elle
// sağa kaydırarak (ya da bazı ekranlarda sadece bir metin ipucuyla)
// keşfedebiliyordu, "sağa sola kaydır" butonu hiçbir yerde yoktu. Bu
// fonksiyon her render sonrası GERÇEKTEN taşan (scrollWidth>clientWidth)
// ve overflow-x:auto/scroll olan HER kapsayıcıyı otomatik bulup hemen
// üstüne iki buton ekler — tek tek her ekranı elle düzenlemeye gerek
// kalmadan, var olan ve ileride eklenecek her geniş tablo için çalışır.
// Yatay kaydırılabilir (overflow-x:auto/scroll) HER kapsayıcıyı DOM
// sırasına göre toplar — hem buton ekleme hem de aşağıdaki kaydırma
// konumu koruma (renderMain) AYNI listeyi, aynı sırayla kullanır.
function yatayKaydirmaKapsayicilari() {
  const main = document.getElementById("main");
  if (!main) return [];
  return Array.from(main.querySelectorAll("div")).filter(el => {
    if (el.classList.contains("yatay-kaydir-bar")) return false;
    const stil = getComputedStyle(el);
    return stil.overflowX === "auto" || stil.overflowX === "scroll";
  });
}
function yatayKaydirmaButonlariniGuncelle() {
  const main = document.getElementById("main");
  if (!main) return;
  let sayac = 0;
  main.querySelectorAll("div").forEach(el => {
    if (el.classList.contains("yatay-kaydir-bar")) return;
    if (el.scrollWidth <= el.clientWidth + 2) return;
    const stil = getComputedStyle(el);
    if (stil.overflowX !== "auto" && stil.overflowX !== "scroll") return;
    if (!el.id) el.id = "ykw-" + (++sayac) + "-" + Math.random().toString(36).slice(2, 7);
    const bar = document.createElement("div");
    bar.className = "yatay-kaydir-bar no-print";
    const hedefId = el.id;
    bar.innerHTML = `<button type="button" class="btn" onclick="document.getElementById('${hedefId}').scrollBy({left:-280,behavior:'smooth'})">◀ Sola Kaydır</button><button type="button" class="btn" onclick="document.getElementById('${hedefId}').scrollBy({left:280,behavior:'smooth'})">Sağa Kaydır ▶</button>`;
    el.parentNode.insertBefore(bar, el);
  });
}
// renderMain() her çağrıldığında içeriği doldurur, sonra (hangi dalda erken
// "return" olursa olsun) her zaman yatay kaydırma butonlarını güncelleyen
// tek giriş noktası — gerçek içerik doldurma mantığı renderMainIcerik()'te.
function renderMain() {
  // Kullanıcı isteği (2026 Aralık): Devamsızlık'ta "Kontrol Edildi" gibi
  // yerinde (in-place) bir durum değişikliğinde renderMain() tekrar
  // çağrılınca sayfa başa sıçrıyordu ("zaman kaybı oluyor, seri bir
  // şekilde işaretlensin"). İçerik yeniden basılsa da kaydırma konumu
  // artık korunuyor — gerçek bir SEKME/MODÜL değişikliği (bkz. setModule,
  // setTab, setDalYerlestirmeTab, setStajTab, setStajTakipTab) bu
  // çağrıdan SONRA kendi window.scrollTo(0,0)'ını açıkça yapar.
  const scrollY = window.scrollY;
  // (2026 Aralık, ikinci bulgu) Dikey kaydırma konumu korunsa da geniş
  // tabloların (Devamsızlık vb.) KENDİ yatay kaydırma konumu hep başa
  // dönüyordu — innerHTML tamamen yeniden basıldığı için içerideki
  // overflow-x:auto kapsayıcılar sıfırdan oluşuyor. Render'dan ÖNCE her
  // kapsayıcının scrollLeft'i DOM sırasına göre kaydedilip, render'dan
  // SONRA aynı sıradaki yeni kapsayıcılara geri uygulanıyor — grup/sınıf
  // sırası değişmediği sürece (ör. tek bir "Kontrol Edildi" tıklaması)
  // doğru kapsayıcıyla eşleşir.
  // Bu kaydırma-konumu-koruma GÜVENLİ (best-effort) olmalı — burada
  // oluşabilecek herhangi bir hata, altındaki asıl render'ı (ve dolayısıyla
  // kullanıcının az önceki işlemini — ör. Kontrol Edildi — ekrana
  // yansıtmayı) ASLA engellememeli. try/catch olmadan BİR KEZ bu adım
  // hata verip renderMainIcerik() hiç çalışmamış, buton "hiçbir şey
  // yapmıyormuş" gibi görünmüştü (kullanıcı bulgusu).
  let yatayKonumlar = [];
  try { yatayKonumlar = yatayKaydirmaKapsayicilari().map(el => el.scrollLeft); } catch (e) { console.error("yatayKaydirmaKapsayicilari (önce):", e); }
  renderArsivBanner();
  if (!arsivGoruntulemeId) tumSiniflaraOtomatikOgretmenSayisiUygula();
  renderMainIcerik();
  yatayKaydirmaButonlariniGuncelle();
  window.scrollTo(0, scrollY);
  try { yatayKaydirmaKapsayicilari().forEach((el, i) => { if (yatayKonumlar[i]) el.scrollLeft = yatayKonumlar[i]; }); } catch (e) { console.error("yatayKaydirmaKapsayicilari (sonra):", e); }
}
function renderMainIcerik() {
  const el = document.getElementById("main");
  if (activeModule === "ana") { el.innerHTML = viewAna(); return; }
  if (activeModule === "ders-programi-secim") { el.innerHTML = viewDersProgramiChooser(); return; }
  if (activeModule === "yillik-plan") { el.innerHTML = viewYillikPlanModule(); return; }
  if (activeModule === "gunluk-plan") { el.innerHTML = viewPlanModule(); return; }
  if (activeModule === "ders-bilgi-formu") { el.innerHTML = viewDersBilgiFormu(); return; }
  if (activeModule === "ogrenci-listesi") { el.innerHTML = viewOgrenciListesi(); return; }
  if (activeModule === "norm-kadro") { el.innerHTML = viewNormKadro(); return; }
  if (activeModule === "ders-dagitim-cizelgesi") { el.innerHTML = viewDersDagitimCizelgesi(); return; }
  if (activeModule === "derslik-cizelgesi") { el.innerHTML = viewDerslikCizelgesi(); return; }
  if (activeModule === "dal-yerlestirme") {
    el.innerHTML = activeDalYerlestirmeTab === "not-ortalamalari" ? viewDalYerlestirmeNotOrtalamalari()
      : activeDalYerlestirmeTab === "tercihler" ? viewDalYerlestirmeTercihler()
      : activeDalYerlestirmeTab === "kontenjanlar" ? viewDalYerlestirmeKontenjanlar()
      : activeDalYerlestirmeTab === "sonuc" ? viewDalYerlestirmeSonuc()
      : viewDalYerlestirmeOgrenciler();
    return;
  }
  if (activeModule === "staj-yerlestirme") {
    el.innerHTML = activeStajTab === "not-ortalamalari" ? viewStajNotOrtalamalari()
      : activeStajTab === "tercihler" ? viewStajTercihler()
      : activeStajTab === "kontenjanlar" ? viewStajKontenjanlar()
      : activeStajTab === "sonuc" ? viewStajSonuc()
      : viewStajOgrenciler();
    return;
  }
  if (activeModule === "staj-takip") {
    el.innerHTML = activeStajTakipTab === "isletmeler" ? viewStajTakipIsletmeler()
      : activeStajTakipTab === "devamsizlik" ? viewStajTakipDevamsizlik()
      : activeStajTakipTab === "not-fisi" ? viewStajTakipNotFisi()
      : viewStajTakipOgrenciler();
    return;
  }
  if (activeModule === "atolye-envanter") { el.innerHTML = viewAtolyeEnvanter(); return; }
  if (activeModule === "performans") { el.innerHTML = viewPerformans(); return; }
  if (activeModule === "performans-notlari") { el.innerHTML = viewPerformansNotlari(); return; }
  if (activeModule === "kalfalik-ustalik") { el.innerHTML = viewKalfalikUstalik(); return; }
  if (activeModule === "beceri-sinavi") { el.innerHTML = viewBeceriSinavi(); return; }
  if (activeModule === "sorumluluk-sinavi") { el.innerHTML = viewSorumlulukSinavi(); return; }
  if (activeModule === "donem-raporlari") { el.innerHTML = viewDonemRaporlari(); return; }
  if (activeModule === "seflik-raporu") { el.innerHTML = viewSeflikRaporlari(); return; }
  if (activeModule === "rehberlik-raporu") { el.innerHTML = viewRehberlikFaaliyetRaporu(); return; }
  if (activeModule === "sinav-havuzu") { el.innerHTML = viewSinavHavuzu(); return; }
  if (activeModule === "ayarlar") { el.innerHTML = viewAyarlar(); return; }
  const govde = activeTab === "havuz" ? viewHavuz()
    : activeTab === "ogretmen" ? viewOgretmen()
    : activeTab === "sinif" ? viewSinif()
    : activeTab === "koordinatorluk" ? viewKoordinatorluk()
    : activeTab === "programlar" ? viewProgramlar()
    : activeTab === "doluluk" ? viewDersDoluluk()
    : "";
  el.innerHTML = govde;
}

function hasUnsavedWork() {
  return S.classes.length > 0 || S.teachers.length > 0 || Object.keys(S.schedule).length > 0;
}
/* Electron'da window.prompt() desteklenmiyor (her zaman null/boş döner,
   hiçbir pencere göstermez) — bu yüzden isim sormamız gereken her yerde
   native prompt() yerine bu modal kullanılıyor. */
function promptModal(message, defaultValue, onSubmit) {
  const root = document.getElementById("modal-root");
  window._promptSubmit = () => {
    const el = document.getElementById("prompt-modal-input");
    const val = el ? el.value : "";
    closeModal();
    onSubmit(val);
  };
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:400px;">
        <p class="small" style="white-space:pre-wrap;">${escHtml(message)}</p>
        <input type="text" id="prompt-modal-input" style="width:100%;margin-top:8px;" value="${escHtml(defaultValue || "")}" onkeydown="if(event.key==='Enter'){window._promptSubmit();}else if(event.key==='Escape'){closeModal();}">
        <div class="row" style="margin-top:14px;">
          <button class="btn" onclick="closeModal()">Vazgeç</button>
          <button class="btn primary" onclick="window._promptSubmit()">Tamam</button>
        </div>
      </div>
    </div>`;
  setTimeout(() => {
    const el = document.getElementById("prompt-modal-input");
    if (el) { el.focus(); el.select(); }
  }, 30);
}
function confirmDestructive(message, onConfirm) {
  if (!hasUnsavedWork()) { onConfirm(); return; }
  window._confirmProceed = () => { closeModal(); onConfirm(); };
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg">
      <div class="modal" style="width:380px;">
        <h3 style="color:var(--warn);">Dikkat</h3>
        <p class="small">${message}</p>
        <div class="row">
          <button class="btn" onclick="closeModal()">Vazgeç</button>
          <button class="btn danger" onclick="window._confirmProceed();">Evet, Devam Et</button>
        </div>
      </div>
    </div>`;
}
function startNewProgram() {
  confirmDestructive("Şu anki çalışmanız (ders havuzu, öğretmenler, sınıflar, koordinatörlük — hepsi) silinip tertemiz, boş bir programla başlanacak. Bunun yerine mevcut verilerinizi korumak istiyorsanız Vazgeç deyip önce \"Kaydet\" yapın.", () => {
    S = normalizeState(emptyState());
    save();
    activeModule = "ders-programi";
    activeTab = "havuz";
    renderTabbar();
    renderMain();
  });
}
function continueCurrentProgram() {
  activeModule = "ders-programi";
  if (!DERS_PROGRAMI_TABS.some(t => t.id === activeTab)) activeTab = "havuz";
  renderTabbar();
  renderMain();
}

function viewDersProgramiChooser() {
  return `
  <div class="card">
    <h2>Ders Programı</h2>
    <p class="small">Nasıl devam etmek istiyorsunuz?</p>
    <div class="row" style="max-width:560px;flex-wrap:wrap;">
      <button class="btn primary" onclick="continueCurrentProgram()">${icon('play')} Kaldığım Yerden Devam Et</button>
      <button class="btn" onclick="restoreSchoolDefaults()">${icon('school')} Okulun Ders Havuzu/Öğretmen Listesiyle Başla</button>
      <button class="btn danger" onclick="startNewProgram()">${icon('new')} Tamamen Boş Bir Dosyayla Başla</button>
    </div>
    <p class="small" style="margin-top:8px;">Ortadaki buton, ders havuzunuzu (9-12. sınıf müfredatı) ve öğretmen listenizi (Ali Osman Koç, Arzu Kırıcı, Gökhan Arslan, Şerif Yetim, Seyit Ömer Şeker, Levent Ergin) hazır getirir — çalışma alanınız boşaldıysa kullanın.</p>
  </div>
  ${renderSavedProgramsCard()}
  ${renderBackupCard()}`;
}
function restoreSchoolDefaults() {
  confirmDestructive("Şu anki çalışma alanınızın üzerine, okulun standart ders havuzu ve öğretmen listesi yüklenecek (dağıtım/atamalarınız varsa onlar silinir). Devam edilsin mi?", () => {
    S = normalizeState(defaultState());
    save();
    activeModule = "ders-programi";
    activeTab = "havuz";
    renderTabbar();
    renderMain();
  });
}
function openSavedProgram(id) {
  confirmDestructive("Şu anki çalışmanız, açacağınız kayıtlı programın üzerine yazılıp değişecek. Emin değilseniz Vazgeç deyip önce \"Farklı Kaydet\" ile isimli bir kopya alın — isimli kaydedilmemiş hâliniz bu işlemle kaybolur.", () => {
    const versions = loadVersions();
    const v = versions.find(x => x.id === id);
    if (!v) return;
    S = normalizeState(JSON.parse(JSON.stringify(v.data)));
    save();
    activeModule = "ders-programi";
    activeTab = "programlar";
    arsivSenkronEt().then(() => {
      renderTabbar();
      renderMain();
      renderYilWidget();
    });
  });
}
function exportDataFile() {
  const payload = { exportedAt: new Date().toISOString(), state: S, versions: loadVersions() };
  const json = JSON.stringify(payload, null, 2);
  const dateStr = new Date().toISOString().slice(0, 10);
  const filename = `ali-osman-koc-yedek-${dateStr}.json`;
  if (window.desktop && window.desktop.isElectron) {
    window.desktop.saveBackupDialog(filename).then(filePath => {
      if (!filePath) return;
      window.desktop.writeFile(filePath, json).then(() => alert("Yedek kaydedildi: " + filePath));
    });
    return;
  }
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
function applyImportedPayload(raw) {
  try {
    const payload = JSON.parse(raw);
    const importedState = payload.state || payload;
    confirmDestructive("Bu yedek dosyası yüklenirse, şu anki çalışma alanınızın üzerine yazılacak. Devam edilsin mi?", () => {
      S = normalizeState(importedState);
      save();
      if (payload.versions && Array.isArray(payload.versions)) {
        saveVersionsList(payload.versions);
      }
      setModule("ana");
      arsivSenkronEt().then(() => {
        renderMain();
        renderYilWidget();
        alert("Yedek başarıyla yüklendi.");
      });
    });
  } catch (err) {
    alert("Bu dosya okunamadı — geçerli bir yedek dosyası olduğundan emin olun.");
  }
}
function triggerImportFile() {
  if (window.desktop && window.desktop.isElectron) {
    window.desktop.openBackupDialog().then(filePath => {
      if (!filePath) return;
      window.desktop.readFile(filePath).then(raw => applyImportedPayload(raw));
    });
    return;
  }
  document.getElementById("import-file-input").click();
}
function handleImportFile(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    applyImportedPayload(e.target.result);
    input.value = "";
  };
  reader.readAsText(file);
}
function renderBackupCard() {
  const fileInputHtml = (window.desktop && window.desktop.isElectron) ? "" :
    `<input type="file" id="import-file-input" accept=".json" style="display:none" onchange="handleImportFile(this)">`;
  return `
  <div class="card">
    <h2>Yedekle / Yükle</h2>
    <p class="small">Verilerinizi (ders havuzu, öğretmenler, sınıflar, koordinatörlük, kayıtlı programların hepsi) bir dosyaya indirip saklayabilir, farklı bir cihazda ya da farklı bir sürümde bu dosyadan geri yükleyebilirsiniz. Bu, bilgisayar/sürüm değiştiğinde verilerinizin kaybolmamasını sağlar.</p>
    <div class="row" style="max-width:500px;">
      <button class="btn primary" onclick="exportDataFile()">Verilerimi İndir (Yedek Al)</button>
      <button class="btn" onclick="triggerImportFile()">Yedek Dosyasından Yükle</button>
      ${fileInputHtml}
    </div>
  </div>`;
}
/* ---- Öğretmen Bilgisayarlarından İçe Aktar ----
   Atölye Envanter Takip ve Devamsızlık Takip, öğretmenler odasındaki ortak
   bilgisayara kurulan, GİRİŞ GEREKTİRMEYEN, bağımsız (bu sisteme hiç bağlı
   olmayan) programlar — bkz. /home/user/atolye-envanter-takip ve
   /home/user/devamsizlik-takip. Öğretmenler oraya veri girdikçe, o veriyi
   BU (buluta bağlı) sisteme taşımanın yolu: öğretmen o programda "Yedek
   Al" yapar, o .json dosyasını buraya getirir, Alan Şefi burada "İçe
   Aktar" düğmesine basar. applyImportedPayload'daki TAM yedek yüklemenin
   aksine bu fonksiyonlar S'nin TAMAMININ üzerine yazmaz — sadece ilgili
   alanları (makineler/bakım kartları/durum tespit formları ya da
   öğrenciler/işletmeler/devamsızlık) var olan veriyle BİRLEŞTİRİR, geri
   kalan her şeyi (Ders Programı, Yıllık Plan, Sınav vb.) olduğu gibi
   bırakır. Eşleştirme id ÜZERİNDEN yapılamaz (iki program birbirinden
   habersiz, id'leri bağımsız/rastgele üretiyor) — bunun yerine doğal
   anahtar (makine: ad+lab+marka+model+seriNo — notlar kasıtlı olarak
   anahtara DAHİL EDİLMEZ, çünkü notlar kullanıcı tarafından sonradan
   düzenlenebilen/doldurulabilen bir alan (aşağıdaki "zaten var mı"
   eşleştirmesinden sonraki eksik-alan-doldurma listesine bakın) — anahtara
   dahil edilseydi, alan sisteminde notlar'ı düzenlenmiş bir makine artık
   eşleşmeyip YANLIŞLIKLA YENİDEN eklenirdi. Bunun yerine aynı atölyede
   birden fazla BİREBİR AYNI (ad+lab+marka+model+seriNo) gerçek makine
   olabildiği durumlar (ör. 3 adet "ÜNİVERSAL TORNA TEZGAHI" / MAS 165 S,
   sadece notlar'daki "Dijital göstergeli (1)/(2)/(3)" ile ayrılıyor)
   aşağıda sırayla (karşılaşma sırasına göre) eşleştirilerek çözülür —
   bkz. ictakipAtolyeEnvanterBirlestir içindeki mevcutGruplar/tuketilenSayac;
   öğrenci: okulNo+ad; işletme/oda/öğretmen: ad)
   kullanılır. Aynı dosya yanlışlıkla iki kez yüklenirse veri ikiye
   katlanmasın diye her ekleme adımı önce "zaten var mı" kontrolü yapar. */
function makineDogalAnahtari(m) {
  return [m.ad, m.lab, m.marka, m.model, m.seriNo].map(v => (v || "").trim().toLowerCase()).join("|");
}
function ictakipAtolyeEnvanterBirlestir(disState) {
  let yeniMakine = 0, guncellenenMakine = 0, yeniLog = 0, yeniBakimKarti = 0, yeniDurumTespit = 0, yeniOda = 0, yeniOgretmen = 0;

  (disState.rooms || []).forEach(r => {
    if (r.name && !S.rooms.some(x => x.name === r.name)) { S.rooms.push({ id: uid("r"), name: r.name }); yeniOda++; }
  });
  (disState.teachers || []).forEach(t => {
    if (t.name && !S.teachers.some(x => x.name === t.name)) { S.teachers.push({ id: uid("t"), name: t.name }); yeniOgretmen++; }
  });

  const makineIdEslestirme = {}; // kaynak (standalone) makine id -> bu sistemdeki id
  const disMakineler = (disState.envanter && disState.envanter.makineler) || [];
  // İçe aktarım BAŞLAMADAN ÖNCEKİ mevcut makineleri anahtara göre grupla; bu
  // sayede bu turda YENİ eklenen bir makine, aynı anahtarlı bir sonraki
  // kaynak makineyle YANLIŞLIKLA eşleşmez (birebir aynı 2-3 makine olan
  // durumlarda karşılaşma sırasına göre 1'e 1 eşleştirme sağlanır).
  const mevcutGruplar = {};
  S.envanter.makineler.forEach(m => {
    const k = makineDogalAnahtari(m);
    (mevcutGruplar[k] = mevcutGruplar[k] || []).push(m);
  });
  const tuketilenSayac = {};
  disMakineler.forEach(dm => {
    const anahtar = makineDogalAnahtari(dm);
    const grup = mevcutGruplar[anahtar] || [];
    const sayac = tuketilenSayac[anahtar] || 0;
    let hedef = sayac < grup.length ? grup[sayac] : null;
    tuketilenSayac[anahtar] = sayac + 1;
    if (!hedef) {
      hedef = Object.assign({}, dm, { id: uid("mk") });
      S.envanter.makineler.push(hedef);
      makineIdEslestirme[dm.id] = hedef.id;
      yeniMakine++;
      return;
    }
    makineIdEslestirme[dm.id] = hedef.id;
    let degisti = false;
    ["marka", "model", "seriNo", "durum", "satinAlmaTarihi", "tedarikci", "garantiSuresi", "motorGucu", "calismaGerilimi", "agirlik", "sorumluPersonel", "notlar"].forEach(f => {
      if (dm[f] && !hedef[f]) { hedef[f] = dm[f]; degisti = true; }
    });
    if (dm.talimat) {
      Object.keys(dm.talimat).forEach(f => {
        if (dm.talimat[f] && !hedef.talimat[f]) { hedef.talimat[f] = dm.talimat[f]; degisti = true; }
      });
    }
    ["arizaKayitlari", "onarimKayitlari", "bakimKayitlari", "yedekParcalar"].forEach(key => {
      (dm[key] || []).forEach(kayit => {
        const icerikAnahtari = JSON.stringify(Object.assign({}, kayit, { id: undefined }));
        const varMi = (hedef[key] || []).some(x => JSON.stringify(Object.assign({}, x, { id: undefined })) === icerikAnahtari);
        if (!varMi) { hedef[key].push(Object.assign({}, kayit, { id: uid("log") })); degisti = true; yeniLog++; }
      });
    });
    if (degisti) guncellenenMakine++;
  });

  (disState.bakimKartlari || []).forEach(k => {
    const yeniMakineId = makineIdEslestirme[k.makineId];
    if (!yeniMakineId) return;
    const zatenVarMi = S.bakimKartlari.some(x => x.makineId === yeniMakineId && x.tur === k.tur && x.ay === k.ay && x.olusturmaTarihi === k.olusturmaTarihi);
    if (!zatenVarMi) {
      S.bakimKartlari.push(Object.assign({}, k, { id: uid("bk"), makineId: yeniMakineId }));
      yeniBakimKarti++;
    }
  });

  (disState.durumTespitFormlari || []).forEach(f => {
    const zatenVarMi = S.durumTespitFormlari.some(x => x.atolye === f.atolye && x.tarih === f.tarih);
    if (!zatenVarMi) {
      S.durumTespitFormlari.push(Object.assign({}, f, {
        id: uid("dtf"),
        satirlar: (f.satirlar || []).map(s => Object.assign({}, s, { id: uid("dtr") }))
      }));
      yeniDurumTespit++;
    }
  });

  return "İçe aktarma tamamlandı:\n"
    + "- " + yeniMakine + " yeni makine eklendi\n"
    + "- " + guncellenenMakine + " makinenin eksik bilgisi tamamlandı (" + yeniLog + " yeni arıza/onarım/bakım/parça kaydı dahil)\n"
    + "- " + yeniBakimKarti + " yeni bakım kartı eklendi\n"
    + "- " + yeniDurumTespit + " yeni durum tespit formu eklendi"
    + (yeniOda || yeniOgretmen ? "\n- " + yeniOda + " yeni oda, " + yeniOgretmen + " yeni öğretmen eklendi" : "");
}
function ogrenciDogalAnahtari(o) { return (o.okulNo || "").trim() + "|" + (o.ad || "").trim().toLowerCase(); }
function ictakipDevamsizlikBirlestir(disState) {
  let yeniIsletme = 0, yeniOgretmen = 0, yeniOgrenci = 0, guncellenenOgrenci = 0;

  (disState.teachers || []).forEach(t => {
    if (t.name && !S.teachers.some(x => x.name === t.name)) { S.teachers.push({ id: uid("t"), name: t.name }); yeniOgretmen++; }
  });
  (disState.isletmeler || []).forEach(isl => {
    if (isl.name && !S.isletmeler.some(x => x.name === isl.name)) {
      S.isletmeler.push(Object.assign({}, isl, { id: uid("isletme") }));
      yeniIsletme++;
    }
  });

  (disState.stajdakiOgrenciler || []).forEach(o => {
    const anahtar = ogrenciDogalAnahtari(o);
    let hedef = S.stajdakiOgrenciler.find(x => ogrenciDogalAnahtari(x) === anahtar);
    if (!hedef) {
      hedef = Object.assign({}, o, { id: uid("sdo") });
      S.stajdakiOgrenciler.push(hedef);
      yeniOgrenci++;
      return;
    }
    // Devamsızlık/Kontrol Edildi/Not Fişi günlük-dönemlik girişlerde
    // KAYNAK (öğretmenin standalone programda girdiği) taraf kazanır —
    // orada hiç girilmemiş bir tarih buradaki mevcut veriyi SİLMEZ, ama
    // orada girilmiş bir tarih buradakini (varsa) günceller; tek veri
    // giriş noktası öğretmenler odasındaki bilgisayar olduğu sürece bu
    // güvenlidir.
    Object.assign(hedef.devamsizlik, o.devamsizlik || {});
    Object.assign(hedef.devamKontrol, o.devamKontrol || {});
    ["1", "2"].forEach(d => {
      if (o.notFisi && o.notFisi[d]) Object.assign(hedef.notFisi[d], o.notFisi[d]);
    });
    guncellenenOgrenci++;
  });

  return "İçe aktarma tamamlandı:\n"
    + "- " + yeniOgrenci + " yeni öğrenci eklendi\n"
    + "- " + guncellenenOgrenci + " öğrencinin devamsızlık/not bilgisi güncellendi\n"
    + "- " + yeniIsletme + " yeni işletme eklendi\n"
    + "- " + yeniOgretmen + " yeni öğretmen eklendi";
}
function applyCompanionImport(raw, tip) {
  let payload;
  try { payload = JSON.parse(raw); } catch (e) { alert("Bu dosya okunamadı — geçerli bir yedek dosyası olduğundan emin olun."); return; }
  const disState = payload.state || payload;
  if (!disState || typeof disState !== "object") { alert("Bu dosya okunamadı — geçerli bir yedek dosyası olduğundan emin olun."); return; }
  const programAdi = tip === "atolye" ? "Atölye Envanter Takip" : "Devamsızlık Takip";
  if (!confirm(programAdi + " yedeğindeki bilgiler sisteme eklenecek/birleştirilecek (var olan farklı verileriniz silinmez, sadece eksik olanlar eklenir). Devam edilsin mi?")) return;
  try {
    const ozet = tip === "atolye" ? ictakipAtolyeEnvanterBirlestir(disState) : ictakipDevamsizlikBirlestir(disState);
    save();
    renderMain();
    alert(ozet);
  } catch (e) {
    alert("İçe aktarma sırasında bir hata oluştu: " + (e && e.message ? e.message : "bilinmeyen hata"));
  }
}
function triggerCompanionImport(tip) {
  if (window.desktop && window.desktop.isElectron) {
    window.desktop.openBackupDialog().then(filePath => {
      if (!filePath) return;
      window.desktop.readFile(filePath).then(raw => applyCompanionImport(raw, tip));
    });
    return;
  }
  document.getElementById(tip === "atolye" ? "companion-import-atolye-input" : "companion-import-devamsizlik-input").click();
}
function handleCompanionImportFile(input, tip) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    applyCompanionImport(e.target.result, tip);
    input.value = "";
  };
  reader.readAsText(file);
}
function renderCompanionImportCard() {
  const fileInputHtml = (window.desktop && window.desktop.isElectron) ? "" :
    `<input type="file" id="companion-import-atolye-input" accept=".json" style="display:none" onchange="handleCompanionImportFile(this,'atolye')">
     <input type="file" id="companion-import-devamsizlik-input" accept=".json" style="display:none" onchange="handleCompanionImportFile(this,'devamsizlik')">`;
  return `
  <div class="card">
    <h2>Öğretmen Bilgisayarlarından İçe Aktar</h2>
    <p class="small">Atölye Envanter Takip ve Devamsızlık Takip (öğretmenler odasındaki ortak bilgisayara kurulan, girişsiz, bağımsız programlar) kullanılıyorsa: önce o programda "Verilerimi İndir (Yedek Al)" yapın, sonra o .json dosyasını buradan yükleyin. Bu, şu anki verilerinizin ÜZERİNE YAZMAZ — sadece yeni/eksik makine, bakım kartı, durum tespit formu, öğrenci, işletme vb. bilgileri sisteme ekler/birleştirir. Aynı dosyayı tekrar yüklerseniz veriler ikiye katlanmaz.</p>
    <div class="row" style="max-width:640px;flex-wrap:wrap;">
      <button class="btn primary" onclick="triggerCompanionImport('atolye')">Atölye Envanter Takip'ten İçe Aktar</button>
      <button class="btn primary" onclick="triggerCompanionImport('devamsizlik')">Devamsızlık Takip'ten İçe Aktar</button>
      ${fileInputHtml}
    </div>
  </div>`;
}
function renderSavedProgramsCard() {
  const versions = loadVersions();
  const rows = versions.slice().reverse().map(v => {
    const d = new Date(v.savedAt);
    const dateStr = isNaN(d.getTime()) ? "" : d.toLocaleString('tr-TR');
    return `<tr>
      <td>${escHtml(v.name)}</td>
      <td class="small">${dateStr}</td>
      <td>
        <button class="btn" onclick="openSavedProgram('${v.id}')">Aç</button>
        <button class="btn" onclick="surumAdiniDuzenle('${v.id}')">Yeniden Adlandır</button>
        <button class="btn danger" onclick="deleteVersion('${v.id}')">Sil</button>
      </td>
    </tr>`;
  }).join("") || `<tr><td colspan="3" class="small">Henüz kayıtlı bir kopyanız yok.</td></tr>`;
  return `
  <div class="card">
    <h2>Kayıtlı Programlarım</h2>
    <p class="small">Çalışma alanınız zaten her değişiklikte otomatik kaydediliyor — bu kart, bunun dışında, o anki hâlin TAMAMININ isimli, ayrı bir kopyasını almak içindir (ör. yıl sonunda bir "yedek" almak, ya da tamamen farklı bir deneme programı yürütmek istediğinizde). "Farklı Kaydet" ile yeni bir kopya alın; buradan istediğiniz kopyayı <b>açabilir</b> (o anki çalışmanızın üzerine yazar) ya da silebilirsiniz.</p>
    <div class="row"><button class="btn primary" onclick="farkliKaydetSurum()">Farklı Kaydet</button></div>
    <table style="margin-top:10px;"><tr><th>Ad</th><th>Kaydedilme Tarihi</th><th></th></tr>${rows}</table>
    <p class="small" style="margin-top:10px;">Tamamen sıfırdan, boş bir programla başlamak isterseniz: <button class="btn danger" onclick="startNewProgram()">Boş Bir Programla Başla</button></p>
  </div>`;
}

/* ---- Staj Yerleştirme ---- */
function studentIsletmeOptions(selected) {
  const names = S.isletmeler.map(i => i.name);
  if (selected && !names.includes(selected)) names.unshift(selected);
  return `<option value="">— seçilmedi —</option>` + names.map(n => `<option value="${n}" ${n === selected ? 'selected' : ''}>${n}</option>`).join("");
}
function stajBySinif() {
  const bySinif = {};
  S.students.forEach(st => {
    const key = st.sinif || "—";
    if (!bySinif[key]) bySinif[key] = [];
    bySinif[key].push(st);
  });
  if (dalFiltresi !== "ALL") {
    Object.keys(bySinif).forEach(key => {
      const dal = dalTanimiForSinifAdi(key);
      if (dal && dal.id !== dalFiltresi) delete bySinif[key];
    });
  }
  return bySinif;
}
/* -- Sekme 1: Öğrenciler (roster + ekleme) -- */
function viewStajOgrenciler() {
  const bySinif = stajBySinif();
  const sinifKeys = Object.keys(bySinif).sort();
  const listHtml = sinifKeys.length ? sinifKeys.map(sinif => {
    const rows = bySinif[sinif].map(st => `
      <tr>
        <td>${st.okulNo || ''}</td>
        <td>${escHtml(st.ad)}</td>
        <td>${st.dal || ''}</td>
        <td class="no-print"><div class="row" style="margin:0;"><button class="btn" onclick="editStudent('${st.id}')">Düzenle</button><button class="btn danger" onclick="deleteStudent('${st.id}')">Sil</button></div></td>
      </tr>`).join("");
    return `<div class="card"><div class="row no-print" style="justify-content:space-between;align-items:center;margin-top:0;"><h2 style="margin:0;">${escHtml(sinif)}</h2><button class="btn danger" onclick="deleteStajSinifi('${jsq(sinif)}')">Bu Sınıfı Topluca Sil</button></div><h2 class="print-only" style="margin-top:0;">${escHtml(sinif)}</h2><table><tr><th>Okul No</th><th>Ad Soyad</th><th>Dal</th><th class="no-print"></th></tr>${rows}</table></div>`;
  }).join("") : `<div class="card"><p class="small">Henüz öğrenci eklenmedi.</p></div>`;

  return `
  <div class="card no-print">
    <h2>Staj Yerleştirme — Öğrenciler</h2>
    <p class="small">Staj yerleştirmesi yapılacak öğrenci listesi. Not ortalamalarını "Not Ortalamaları", işletme tercihlerini "Tercihler" sekmesinden girin; sonuç ve yerleştirme "Sonuç / Yerleştirme" sekmesinde.</p>
    ${belgeAracCubugu("Staj Yerleştirme - Öğrenciler")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Staj Yerleştirme — Öğrenciler")}
    ${listHtml}
  </div>
  <div class="card no-print">
    <h2>Öğrenci Listesinden Ekle</h2>
    <p class="small">Öğrenci Listesi modülüne aktardığınız e-Okul listesinden bu sınıfın tüm öğrencilerini tek seferde ekleyin.</p>
    <div class="row" style="max-width:260px"><button class="btn primary" onclick="stajListedenTopluEkleModal()">Öğrenci Listesinden Toplu Ekle</button></div>
    <p class="small" style="margin-top:12px;">Öğrenci Listesi'nde bir isim/sınıf düzeltildiyse (okulNo ile eşleştirip) buradaki kayıtları güncelleyin — işletme/tercih bilgilerine dokunulmaz.</p>
    <div class="row" style="max-width:260px"><button class="btn" onclick="stajListesiniOgrenciListesiyleGuncelle()">Listeyle Güncelle</button></div>
  </div>
  <div class="card no-print">
    <h2>Öğrenci Ekle</h2>
    <div class="grid3">
      <div><label class="small">Sınıf</label>
        <select id="ns-sinif" style="width:100%" onchange="nsSinifDegisti()">
          <option value="">— seçin —</option>
          ${ogrenciListesiSiniflari().map(s => `<option value="${escHtml(s)}">${escHtml(s)}</option>`).join("")}
        </select>
      </div>
      <div><label class="small">Okul No</label><input type="text" id="ns-okulno" style="width:100%"></div>
      <div><label class="small">Ad Soyad</label><input type="text" id="ns-ad" style="width:100%"></div>
      <div><label class="small">Dal</label>
        <select id="ns-dal" style="width:100%">
          <option value="">— —</option>
          ${havuzDalSecenekleri().map(d => `<option value="${d.value}">${escHtml(d.label)}</option>`).join("")}
        </select>
      </div>
      <div><label class="small">İşletme (opsiyonel)</label><select id="ns-isletme" style="width:100%">${studentIsletmeOptions()}</select></div>
    </div>
    <div class="row" style="max-width:200px"><button class="btn primary" onclick="addStudent()">Ekle</button></div>
  </div>
  <div class="card no-print">
    <h2>Excel / Word'den Toplu Ekle</h2>
    <p class="small">Excel veya Word dosyanızdaki Sınıf, Okul No, Ad Soyad, Dal, İşletme sütunlarını doğrudan "Word Yükle" ile yükleyebilir, ya da seçip kopyalayıp (Ctrl+C) aşağıya yapıştırıp (Ctrl+V) "Evrak Yükle"ye basabilirsiniz. Her satır bir öğrenci olmalı.</p>
    <textarea id="bulk-student-paste" style="width:100%;height:120px;font-family:monospace;font-size:11.5px;" placeholder="12/A&#9;23014&#9;Ramazan Övek&#9;MBO&#9;TKİ Ege Linyitleri İşletmesi Müdürlüğü"></textarea>
    <div class="row" style="max-width:320px"><button class="btn" onclick="wordDosyasiniTextareayaYukle('bulk-student-paste', bulkImportStudents)">Word Yükle</button><button class="btn primary" onclick="bulkImportStudents()">Evrak Yükle</button></div>
  </div>`;
}
/* -- Sekme 2: Not Ortalamaları -- */
function viewStajNotOrtalamalari() {
  const bySinif = stajBySinif();
  const sinifKeys = Object.keys(bySinif).sort();
  const listHtml = sinifKeys.length ? sinifKeys.map(sinif => {
    const rows = bySinif[sinif].map(st => `
      <tr>
        <td>${st.okulNo || ''}</td>
        <td>${escHtml(st.ad)}</td>
        <td>${st.dal || ''}</td>
        <td class="no-print"><input type="text" value="${escHtml(st.not)}" style="width:70px;text-align:center;" onchange="updateStudentAlan('${st.id}','not',this.value)"></td>
        <td class="print-only-cell">${escHtml(st.not || '—')}</td>
      </tr>`).join("");
    return `<div class="card"><h2 style="margin-top:0;">${escHtml(sinif)}</h2><table><tr><th>Okul No</th><th>Ad Soyad</th><th>Dal</th><th>Not Ortalaması</th></tr>${rows}</table></div>`;
  }).join("") : `<div class="card"><p class="small">Henüz öğrenci eklenmedi — önce Öğrenciler sekmesinden ekleyin.</p></div>`;
  return `
  <div class="card no-print">
    <h2>Not Ortalamaları</h2>
    <p class="small">Her öğrencinin staj yerleştirmesinde önceliğini belirleyecek not ortalamasını girin — "Sonuç / Yerleştirme" sekmesindeki Otomatik Yerleştir, öğrencileri bu nota göre yüksekten düşüğe sıralayarak tercihleriyle eşleştirir.</p>
    ${belgeAracCubugu("Staj Yerleştirme - Not Ortalamaları")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Staj Yerleştirme — Not Ortalamaları")}
    ${listHtml}
  </div>
  <div class="card no-print">
    <h2>e-Okul'dan Not Ortalamalarını Yükle</h2>
    <p class="small">Programın e-Okul'a doğrudan bağlantısı yok (e-Okul'un böyle bir açık bağlantı/API imkanı yok, giriş bilgilerinizi de isteyip saklamayız). Ama e-Okul'dan indirdiğiniz not çizelgesi Excel dosyasını doğrudan buraya yükleyebilirsiniz — dosyada bir yerde <b>Okul No</b> ve <b>Not/Ortalama</b> sütunlarını arar, okul numarası burada kayıtlı bir öğrenciyle eşleşince notunu otomatik günceller.</p>
    <div class="row" style="max-width:400px"><button class="btn primary" onclick="notOrtalamalariExcelYukle()">Excel Yükle</button><button class="btn" onclick="wordDosyasiniTextareayaYukle('not-ort-paste', () => notOrtalamalariIceAktar())">Word Yükle</button></div>
    <p class="small" style="margin-top:14px;">Excel/Word dosyanız yoksa, Okul No ve Not sütunlarını elle kopyalayıp (Ctrl+C) aşağıya yapıştırabilirsiniz (Ctrl+V):</p>
    <textarea id="not-ort-paste" style="width:100%;height:80px;font-family:monospace;font-size:11.5px;" placeholder="57&#9;90&#10;68&#9;50"></textarea>
    <div class="row" style="max-width:200px"><button class="btn" onclick="notOrtalamalariIceAktar()">Yapıştırılanı Yükle</button></div>
  </div>`;
}
/* -- Sekme 3: Tercihler -- */
function viewStajTercihler() {
  const bySinif = stajBySinif();
  const sinifKeys = Object.keys(bySinif).sort();
  const listHtml = sinifKeys.length ? sinifKeys.map(sinif => {
    const rows = bySinif[sinif].map(st => `
      <tr>
        <td>${st.okulNo || ''}</td>
        <td>${escHtml(st.ad)}</td>
        <td>${tercihHucresiHtml(st, "tercihler", true)}</td>
        <td>${tercihHucresiHtml(st, "istemiyor", false)}</td>
      </tr>`).join("");
    return `<div class="card" style="overflow-x:auto;"><h2 style="margin-top:0;">${escHtml(sinif)}</h2><table><tr><th>Okul No</th><th>Ad Soyad</th><th>Tercihleri (öncelik sırasıyla virgülle)</th><th>İstemediği İşletmeler (virgülle)</th></tr>${rows}</table></div>`;
  }).join("") : `<div class="card"><p class="small">Henüz öğrenci eklenmedi — önce Öğrenciler sekmesinden ekleyin.</p></div>`;
  return `
  <div class="card no-print">
    <h2>Tercihler</h2>
    <p class="small">Her öğrencinin hangi işletmeleri, hangi sırayla tercih ettiğini girin (1. tercih önce). Otomatik Yerleştirme önce bu tercihlere göre eşleştirme dener, kontenjan dolmuşsa sıradaki tercihe bakar.</p>
    ${belgeAracCubugu("Staj Yerleştirme - Tercihler")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Staj Yerleştirme — Tercihler")}
    ${listHtml}
  </div>`;
}
/* -- Sekme 4: İşletme Kontenjanları -- */
function isletmeTalepListesi(isl) { return (isl.talep || "").split(",").map(s => s.trim()).filter(Boolean); }
function isletmeTalepYaz(isl, liste) { isl.talep = liste.join(", "); save(); renderMain(); }
function isletmeTalepEkle(isletmeId, ogrenciAdi) {
  if (!ogrenciAdi) return;
  const isl = isletmeById(isletmeId);
  if (!isl) return;
  const liste = isletmeTalepListesi(isl);
  if (!liste.includes(ogrenciAdi)) liste.push(ogrenciAdi);
  isletmeTalepYaz(isl, liste);
}
function isletmeTalepKaldir(isletmeId, index) {
  const isl = isletmeById(isletmeId);
  if (!isl) return;
  const liste = isletmeTalepListesi(isl);
  liste.splice(index, 1);
  isletmeTalepYaz(isl, liste);
}
function isletmeTalepHucresiHtml(isl) {
  const liste = isletmeTalepListesi(isl);
  const kalanlar = S.students.map(s => s.ad).filter(ad => ad && !liste.includes(ad));
  const chipler = liste.map((ad, i) => `
    <div style="display:flex;align-items:center;gap:4px;background:var(--panel-2);border-radius:6px;padding:2px 5px;margin-bottom:3px;font-size:11.5px;">
      <span style="flex:1;">${escHtml(ad)}</span>
      <span onclick="isletmeTalepKaldir('${isl.id}',${i})" style="cursor:pointer;color:var(--warn);" title="Kaldır">✕</span>
    </div>`).join("");
  const ekleDropdown = kalanlar.length
    ? `<select class="no-print" onchange="if(this.value){isletmeTalepEkle('${isl.id}',this.value);this.value='';}" style="width:100%;font-size:11px;">
        <option value="">+ Öğrenci ekle…</option>
        ${kalanlar.map(ad => `<option value="${escHtml(ad)}">${escHtml(ad)}</option>`).join("")}
      </select>`
    : (S.students.length ? `<span class="small no-print">Tüm öğrenciler eklendi</span>` : `<span class="small no-print">Önce Öğrenciler sekmesinden öğrenci ekleyin</span>`);
  return `<div class="no-print" style="min-width:170px;">${chipler}${ekleDropdown}</div><span class="print-only-inline">${escHtml(liste.join(", ") || "—")}</span>`;
}
/* Bu sekmede ÜÇ AYRI belge var (Kontenjanlar, Komisyon Tutanağı, Talep
   Formu). Yazdırma mekanizması (printCurrentView -> window.print()) sayfa
   genelinde çalışır: sayfada hangi .print-area'lar varsa HEPSİNİ birden
   yazdırır. Bu yüzden üçü de aynı anda DOM'da dururSA, biri yazdırılınca
   üçü de çıkar. Çözüm: activeIsletmeBelge'ye göre HER ZAMAN SADECE BİRİNİN
   HTML'i üretilir, diğer ikisi sayfada hiç var olmaz (CSS ile gizlemek
   yetmez, window.print() CSS'i uygular ama DOM'da olanı yine de basar). */
let activeIsletmeBelge = "kontenjan";
function setIsletmeBelge(id) { activeIsletmeBelge = id; renderMain(); }
function isletmeBelgeSeciciBar() {
  const secenekler = [
    { id: "kontenjan", label: "İşletme Kontenjanları" },
    { id: "komisyon-tutanak", label: "İşletme Belirleme Komisyon Tutanağı" },
    { id: "talep-formu", label: "Öğrenci Talep Formu" }
  ];
  return `<div class="row no-print" style="flex-wrap:wrap;">${secenekler.map(s => `<button class="btn ${s.id === activeIsletmeBelge ? 'primary' : ''}" onclick="setIsletmeBelge('${s.id}')">${s.label}</button>`).join("")}</div>`;
}
function viewStajKontenjanlar() {
  if (activeIsletmeBelge === "komisyon-tutanak") return isletmeBelgeSeciciBar() + renderIsletmeBelirlemeKarti();
  if (activeIsletmeBelge === "talep-formu") return isletmeBelgeSeciciBar() + renderIsletmeTalepFormuKarti();
  // Kontenjan sütunları Ayarlar > Dallar'da TANIMLI olan tüm dalları gösterir
  // (bu yıl o dalda staj öğrencisi olmasa da) — böylece gelecek yıl o dalda
  // öğrenci çıkarsa kontenjan zaten girilmiş olur. Öğrenci kayıtlarında
  // (eski dönemlerden) hâlâ geçen ama artık tanımlı dal olmayan kodlar da
  // kaybolmasın diye ek olarak eklenir.
  const dallar = [...new Set([...kuDalSecenekleri().map(d => d.id), ...S.students.map(s => s.dal).filter(Boolean)])];
  const bosUyarilar = isletmeKontenjanBosUyarilari(dallar);
  const kontenjanRows = S.isletmeler.map(isl => `
    <tr>
      <td>${escHtml(isl.name)}</td>
      ${dallar.map(d => { const bos = isletmeKontenjanBosMu(isl, d); return `<td><input type="number" min="0" value="${escHtml(isl.kontenjanlar[d] || '')}" style="width:60px;${bos ? 'border-color:var(--warn);' : ''}" title="${bos ? 'Kontenjan girilmedi' : ''}" onchange="setIsletmeKontenjan('${isl.id}','${jsq(d)}',this.value)"></td>`; }).join("")}
      <td>${isletmeTalepHucresiHtml(isl)}</td>
    </tr>`).join("") || `<tr><td colspan="${dallar.length + 2}" class="small">Önce Ders Programı &gt; Koordinatörlük'ten işletme ekleyin.</td></tr>`;
  return `
  <div class="card no-print">
    <h2>İşletme Kontenjanları</h2>
    <p class="small">Her işletmenin dal başına kaç öğrenci alabileceğini ve varsa özellikle istediği (isimle talep ettiği) öğrencileri buradan girin. İşletme listesi <b>Koordinatörlük</b> sekmesine eklediğiniz işletmelerden gelir.</p>
    ${bosUyarilar.length ? `<p class="small" style="color:var(--warn);font-weight:600;">⚠ Kontenjan girilmemiş (${bosUyarilar.length}): ${escHtml(bosUyarilar.join(", "))} — bu kombinasyonlara Otomatik Yerleştirme'de hiçbir öğrenci atanamaz. Gerçekten kontenjan yoksa "0" yazın, yoksa gerçek sayıyı girin.</p>` : ""}
    ${isletmeBelgeSeciciBar()}
    ${belgeAracCubugu("Staj Yerleştirme - İşletme Kontenjanları")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Staj Yerleştirme — İşletme Kontenjanları")}
    <div class="card">
      <table><thead><tr><th>İşletme</th>${dallar.map(d => `<th>${escHtml(eskiDalKoduEtiketi(d))} Kontenjanı</th>`).join("")}<th>Talep Ettiği Öğrenciler</th></tr></thead>
      <tbody>${kontenjanRows}</tbody></table>
    </div>
  </div>`;
}

/* ---- İşletme Belirleme Komisyon Tutanağı ----
   Yıl başında hangi işletmelerin staj için onaylandığını gösteren resmî
   tutanak (Ortaöğretim Kurumları Yönetmeliği Madde 142 dayanağı). Her
   tutanak OLUŞTURULDUĞU ANDAKİ işletme listesini (ad+adres) donmuş bir
   kopya olarak saklar — tıpkı Dönem Arşivi gibi, sonradan işletme listesi
   değişse de imzalanmış bu tutanağın içeriği asla sessizce değişmez.
   Komisyon üyeleri, Ayarlar > İmza Sirküsü'nden "İmza Sirkülerinden Ekle"
   ile tek tıkla eklenir (Toplantılar modülündeki addKatilimciFromSirku ile
   aynı desen), ya da elle de eklenebilir. */
function isletmeBelirlemeTutanagiById(id) { return S.isletmeBelirlemeTutanaklari.find(x => x.id === id); }
function addIsletmeBelirlemeTutanagi() {
  if (!S.isletmeler.length) { alert("Önce Koordinatörlük sekmesinden işletme ekleyin."); return; }
  const t = {
    id: uid("ibt"),
    tarih: "",
    ogretimYili: S.akademikTakvim ? S.akademikTakvim.ogretimYili : "",
    isletmeler: S.isletmeler.map(isl => ({ ad: isl.name, adres: isl.adres || "" })),
    katilimcilar: []
  };
  S.isletmeBelirlemeTutanaklari.push(t);
  activeIsletmeBelirlemeTutanakId = t.id;
  save(); renderMain();
}
function deleteIsletmeBelirlemeTutanagi(id) {
  if (!confirm("Bu komisyon tutanağı silinsin mi? Bu işlem geri alınamaz.")) return;
  S.isletmeBelirlemeTutanaklari = S.isletmeBelirlemeTutanaklari.filter(x => x.id !== id);
  if (activeIsletmeBelirlemeTutanakId === id) activeIsletmeBelirlemeTutanakId = null;
  save(); renderMain();
}
function selectIsletmeBelirlemeTutanagi(id) { activeIsletmeBelirlemeTutanakId = id; renderMain(); }
function updateIsletmeBelirlemeAlan(id, field, value) {
  const t = isletmeBelirlemeTutanagiById(id);
  if (t) t[field] = value;
  save(); renderMain();
}
function ibtKatilimciEkle(tutanakId) {
  const t = isletmeBelirlemeTutanagiById(tutanakId);
  if (!t) return;
  t.katilimcilar.push({ id: uid("ibtk"), ad: "", unvan: "" });
  save(); renderMain();
}
function ibtKatilimciSirkudenEkle(tutanakId, imzaId) {
  const t = isletmeBelirlemeTutanagiById(tutanakId);
  const im = S.imzaSirkuleri.find(x => x.id === imzaId);
  if (!t || !im) return;
  t.katilimcilar.push({ id: uid("ibtk"), ad: im.adSoyad, unvan: im.unvan });
  save(); renderMain();
}
function ibtKatilimciGuncelle(tutanakId, id, field, value) {
  const t = isletmeBelirlemeTutanagiById(tutanakId);
  const k = t && t.katilimcilar.find(x => x.id === id);
  if (k) k[field] = value;
  save();
}
function ibtKatilimciSil(tutanakId, id) {
  const t = isletmeBelirlemeTutanagiById(tutanakId);
  if (!t) return;
  t.katilimcilar = t.katilimcilar.filter(x => x.id !== id);
  save(); renderMain();
}
function renderIsletmeBelirlemeDetay(t) {
  const k = S.kurumBilgileri;
  const isletmeRows = t.isletmeler.map((i, idx) => `<tr><td>${idx + 1}</td><td>${escHtml(i.ad)}</td><td>${escHtml(i.adres || "—")}</td></tr>`).join("")
    || `<tr><td colspan="3" class="small">Bu tutanak oluşturulduğunda kayıtlı işletme yoktu.</td></tr>`;
  const sirkuOptions = S.imzaSirkuleri.map(im => `<option value="${im.id}">${escHtml(im.adSoyad)} — ${escHtml(im.unvan)}</option>`).join("");
  const katilimciRows = t.katilimcilar.map(kt => `
    <tr>
      <td class="no-print"><input type="text" value="${escHtml(kt.ad)}" style="width:100%" onchange="ibtKatilimciGuncelle('${t.id}','${kt.id}','ad',this.value)"></td>
      <td class="print-only-cell">${escHtml(kt.ad)}</td>
      <td class="no-print"><input type="text" value="${escHtml(kt.unvan)}" style="width:100%" onchange="ibtKatilimciGuncelle('${t.id}','${kt.id}','unvan',this.value)"></td>
      <td class="print-only-cell">${escHtml(kt.unvan)}</td>
      <td class="print-only" style="width:90px;">İmza</td>
      <td class="no-print"><button class="btn danger" onclick="ibtKatilimciSil('${t.id}','${kt.id}')">Sil</button></td>
    </tr>`).join("");
  return `
  <div class="card no-print" style="margin-bottom:10px;">
    <div class="row" style="flex-wrap:wrap;">
      <div><label class="small">Tarih</label><input type="text" placeholder="gg.aa.yyyy" value="${escHtml(t.tarih)}" style="width:120px" onchange="updateIsletmeBelirlemeAlan('${t.id}','tarih',this.value)"></div>
      <div><label class="small">Öğretim Yılı</label><input type="text" value="${escHtml(t.ogretimYili)}" style="width:120px" onchange="updateIsletmeBelirlemeAlan('${t.id}','ogretimYili',this.value)"></div>
    </div>
  </div>
  <div style="text-align:center;margin-bottom:12px;">
    <div style="font-weight:700;">${escHtml((k.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">İŞLETME BELİRLEME KOMİSYONU KARAR TUTANAĞI</div>
  </div>
  <p class="small" style="margin-bottom:10px;"><b>Tarih:</b> ${escHtml(t.tarih || '-')} &nbsp;&nbsp; <b>Öğretim Yılı:</b> ${escHtml(t.ogretimYili || '-')}</p>
  <p class="small" style="margin-bottom:14px;">${escHtml(k.okulAdi)} ${escHtml(k.alanAdi)} öğrencilerinin ${escHtml(t.ogretimYili)} eğitim-öğretim yılında işletmelerde mesleki eğitim/staj eğitimi görecekleri işletmeler, Millî Eğitim Bakanlığı Ortaöğretim Kurumları Yönetmeliği'nin 142. maddesi hükmü uyarınca komisyonumuzca incelenmiş olup, aşağıda adı ve adresi yazılı işletmelerin bu eğitim için uygun olduğuna komisyonumuzca oybirliği ile karar verilmiştir.</p>
  <table style="margin-bottom:16px;"><thead><tr><th style="width:36px;">No</th><th>İşletme Adı</th><th>Adresi</th></tr></thead><tbody>${isletmeRows}</tbody></table>
  <h3>Komisyon Üyeleri</h3>
  <table><thead><tr><th>Ad Soyad</th><th>Unvan</th><th class="print-only">İmza</th><th class="no-print"></th></tr></thead>
  <tbody>${katilimciRows || `<tr><td colspan="4" class="small">Henüz komisyon üyesi eklenmedi.</td></tr>`}</tbody></table>
  <div class="row no-print" style="margin-top:8px;align-items:center;">
    <button class="btn" onclick="ibtKatilimciEkle('${t.id}')">Üye Ekle</button>
    ${S.imzaSirkuleri.length ? `
    <select onchange="if(this.value){ibtKatilimciSirkudenEkle('${t.id}', this.value); this.value='';}">
      <option value="">İmza Sirkülerinden Ekle...</option>
      ${sirkuOptions}
    </select>` : `<span class="small">İmza Sirküsü boş — Ayarlar'dan ekleyebilirsiniz.</span>`}
  </div>`;
}
function renderIsletmeBelirlemeKarti() {
  const entries = S.isletmeBelirlemeTutanaklari.slice().sort((a, b) => (b.tarih || "").localeCompare(a.tarih || ""));
  if (entries.length && !entries.some(e => e.id === activeIsletmeBelirlemeTutanakId)) activeIsletmeBelirlemeTutanakId = entries[0].id;
  if (!entries.length) activeIsletmeBelirlemeTutanakId = null;
  const active = isletmeBelirlemeTutanagiById(activeIsletmeBelirlemeTutanakId);
  const listHtml = entries.length === 0 ? "" : `
    <div class="row no-print" style="flex-wrap:wrap;">
      ${sekmeDropdown("ibt", entries.map(e => ({ value: e.id, label: (e.ogretimYili || "?") + (e.tarih ? " · " + e.tarih : "") })), activeIsletmeBelirlemeTutanakId, "selectIsletmeBelirlemeTutanagi('{v}')")}
    </div>`;
  const dosyaAdi = active ? "İşletme Belirleme Komisyon Tutanağı - " + (active.ogretimYili || "") : "İşletme Belirleme Komisyon Tutanağı";
  return `
  <div class="card no-print" style="margin-top:16px;">
    <h2>İşletme Belirleme Komisyon Tutanağı</h2>
    <p class="small">Yıl başında hangi işletmelerin staj için onaylandığını gösteren resmî tutanak. Oluşturduğunuzda, o anki işletme listesi (ad+adres) donmuş bir kopya olarak bu tutanağa kaydedilir — daha sonra işletme listeniz değişse de bu tutanağın içeriği değişmez.</p>
    <div class="row">
      <button class="btn primary" onclick="addIsletmeBelirlemeTutanagi()">Yeni Tutanak Oluştur</button>
      ${active ? `<button class="btn danger" onclick="deleteIsletmeBelirlemeTutanagi('${active.id}')">Bu Tutanağı Sil</button>` : ""}
    </div>
    ${active ? belgeAracCubugu(dosyaAdi) : ""}
    ${listHtml}
  </div>
  ${active ? `<div class="print-area">${belgeYazdirmaBasligi("")}<div class="card">${renderIsletmeBelirlemeDetay(active)}</div></div>` : ""}`;
}
/* ---- İşletme Öğrenci Talep Formu ----
   Gönderilen gerçek "Öğrenci Talep Formu" örneklerinden (Ek-1): işletmenin
   doldurup okula gönderdiği bir form. Okulun TÜM alanlarını kapsayan ALAN/
   DAL tablosu vardı — biz sadece bu sistemin kapsadığı alanı/dalları
   (S.dalTanimlari) gösteriyoruz, alakasız alanları kopyalamadık. İşletme
   adı/adresi S.isletmeler'den otomatik gelir; telefon/İSG/banka/vergi gibi
   işletmenin KENDİSİNİN dolduracağı alanlar kasıtlı olarak BOŞ bırakılır
   (sistemde ayrıca tutulmasına gerek yok) — sadece "bu yıl/gelecek yıl
   istenen öğrenci sayısı" sayıları, yazdırmadan önce hızlıca girilebilsin
   diye işletme kaydının üzerinde saklanır. */
let activeTalepFormuIsletmeId = null;
function setTalepFormuIsletme(id) { activeTalepFormuIsletmeId = id; renderMain(); }
function updateTalepFormuSayi(isletmeId, dalId, alan, value) {
  const isl = isletmeById(isletmeId);
  if (!isl) return;
  if (!isl.talepFormuSayilari || typeof isl.talepFormuSayilari !== "object") isl.talepFormuSayilari = {};
  if (!isl.talepFormuSayilari[dalId]) isl.talepFormuSayilari[dalId] = { buYil: "", gelecekYil: "" };
  isl.talepFormuSayilari[dalId][alan] = value.trim();
  save();
}
function renderIsletmeTalepFormuKarti() {
  if (!activeTalepFormuIsletmeId || !isletmeById(activeTalepFormuIsletmeId)) {
    activeTalepFormuIsletmeId = S.isletmeler[0] ? S.isletmeler[0].id : null;
  }
  const isl = activeTalepFormuIsletmeId ? isletmeById(activeTalepFormuIsletmeId) : null;
  const k = S.kurumBilgileri;
  const ogretimYili = S.akademikTakvim ? S.akademikTakvim.ogretimYili : "";
  const gelecekYil = (() => { const m = String(ogretimYili).match(/^(\d{4})-(\d{4})$/); return m ? (parseInt(m[1], 10) + 1) + "-" + (parseInt(m[2], 10) + 1) : ""; })();
  const dalSatirlari = isl ? S.dalTanimlari.map(d => {
    const sayilar = (isl.talepFormuSayilari || {})[d.id] || { buYil: "", gelecekYil: "" };
    return `<tr>
      <td>${escHtml(k.alanAdi)}</td>
      <td>${escHtml(d.ad)}</td>
      <td class="no-print"><input type="number" min="0" style="width:70px" value="${escHtml(sayilar.buYil)}" onchange="updateTalepFormuSayi('${isl.id}','${d.id}','buYil',this.value)"></td>
      <td class="print-only-cell">${escHtml(sayilar.buYil || '—')}</td>
      <td class="no-print"><input type="number" min="0" style="width:70px" value="${escHtml(sayilar.gelecekYil)}" onchange="updateTalepFormuSayi('${isl.id}','${d.id}','gelecekYil',this.value)"></td>
      <td class="print-only-cell">${escHtml(sayilar.gelecekYil || '—')}</td>
    </tr>`;
  }).join("") : "";
  const dosyaAdi = isl ? "İşletme Öğrenci Talep Formu - " + isl.name : "İşletme Öğrenci Talep Formu";
  return `
  <div class="card no-print" style="margin-top:16px;">
    <h2>İşletme Öğrenci Talep Formu</h2>
    <p class="small">Bir işletme seçip, o işletmeye göndereceğiniz boş talep formunu (Ek-1) hazırlayın — işletme adı/adresi otomatik gelir, öğrenci sayılarını (varsa) siz önceden doldurabilirsiniz, kalan alanları (telefon, İSG, banka vb.) işletme kendisi elle doldurup size geri gönderir.</p>
    <label class="small">İşletme</label>
    <select style="max-width:360px;" onchange="setTalepFormuIsletme(this.value)">
      ${S.isletmeler.map(i => `<option value="${i.id}" ${i.id === activeTalepFormuIsletmeId ? "selected" : ""}>${escHtml(i.name)}</option>`).join("") || `<option value="">— işletme yok —</option>`}
    </select>
    ${isl ? belgeAracCubugu(dosyaAdi) : ""}
  </div>
  ${isl ? `
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    <div class="card">
      <div style="text-align:right;"><b>Ek-1</b></div>
      <p style="text-align:center;font-weight:700;">${escHtml((k.okulAdi || "").toLocaleUpperCase("tr-TR"))} MÜDÜRLÜĞÜNE</p>
      <p class="small">${escHtml(ogretimYili)} Eğitim-Öğretim Yılı İşletmelerde Beceri Eğitimi Uygulamaları için işletmemizde aşağıda belirtilen sayıda ve belirtilen bölümlerde beceri eğitimi yaptırmak üzere stajyer öğrenci talebimizin değerlendirilmesini, bilgilerinize arz/rica ederim.</p>
      <p class="small" style="text-align:right;">Yetkili isim-imza-kaşe</p>
      <table style="margin-top:10px;">
        <tr><td style="width:220px;"><b>İŞLETMENİN ADI</b></td><td>${escHtml(isl.name)}</td></tr>
        <tr><td><b>ADRES</b></td><td>${escHtml(isl.adres || "")}</td></tr>
        <tr><td><b>TELEFON / FAKS NO</b></td><td class="no-print">&nbsp;</td><td class="print-only-cell">&nbsp;</td></tr>
        <tr><td><b>FAALİYET ALANI</b></td><td>&nbsp;</td></tr>
        <tr><td><b>İŞLETME PERSONEL SAYISI</b></td><td>&nbsp;</td></tr>
        <tr><td><b>İŞLETMENİZDEKİ İSG HİZMET DURUMU</b></td><td>☐ Kendimiz Sağlıyoruz &nbsp;&nbsp; ☐ Dışarıdan Sağlanıyor &nbsp;&nbsp; ☐ Sağlanmıyor</td></tr>
        <tr><td><b>İŞLETMEYE AİT BANKA – IBAN BİLGİSİ</b></td><td>……………… BANKASI …………… ŞUBESİ &nbsp;&nbsp; TR……</td></tr>
        <tr><td><b>İŞLETME SGK SİCİL NO</b> (yoksa VERGİ NO)</td><td>&nbsp;</td></tr>
        <tr><td><b>DEVLET KATKISI İLE İLGİLİ TERCİHİ</b></td><td>☐ Devlet katkısından yararlanmak istiyorum &nbsp;&nbsp; ☐ İstemiyorum</td></tr>
        <tr><td><b>İŞLETME YETKİLİSİ ADI SOYADI</b></td><td>&nbsp;</td></tr>
        <tr><td><b>EĞİTİM SORUMLUSU ADI SOYADI</b></td><td>&nbsp;</td></tr>
      </table>
      <h3 style="margin-top:14px;">Stajyer Öğrenci Talep Detayları</h3>
      <table><thead><tr><th>Alan</th><th>Dal</th><th>Öğrenci Sayısı (${escHtml(ogretimYili)})</th><th>Öğrenci Sayısı (${escHtml(gelecekYil)})</th></tr></thead>
      <tbody>${dalSatirlari || `<tr><td colspan="4" class="small">Ayarlar'dan dal tanımlayın.</td></tr>`}</tbody></table>
      <p class="small" style="margin-top:14px;">
        1- Bu form taahhüt niteliğinde olmayıp, öğrenci verilmesi uygun görülen işletmeler okulumuzdaki kurul tarafından değerlendirilerek ayrıca sözleşme yapılacaktır.<br>
        2- Öğrencinin tüm sigorta ve devlet katkısı işlemleri okulumuz tarafından yürütülecektir.<br>
        3- Formun işleme konulması için ilgili yerlerin eksiksiz doldurulması ve okulumuza ulaştırılması gerekmektedir.
      </p>
    </div>
  </div>` : `<div class="card small" style="text-align:center;padding:20px;">Önce Koordinatörlük sekmesinden işletme ekleyin.</div>`}`;
}
/* -- Sekme 5: Sonuç / Yerleştirme (çıktı) -- */
function viewStajSonuc() {
  const bySinif = stajBySinif();
  const sinifKeys = Object.keys(bySinif).sort();
  const listHtml = sinifKeys.length ? sinifKeys.map(sinif => {
    const rows = bySinif[sinif].map(st => `
      <tr>
        <td>${st.okulNo || ''}</td>
        <td>${escHtml(st.ad)}</td>
        <td>${st.dal || ''}</td>
        <td class="no-print"><select onchange="setStudentIsletme('${st.id}', this.value)">${studentIsletmeOptions(st.isletme)}</select>${st.yerlestirmeSirasi ? `<div class="small">${yerlestirmeSirasiPill(st.yerlestirmeSirasi)}</div>` : ""}</td>
        <td class="print-only-cell">${escHtml(st.isletme || '—')}</td>
      </tr>`).join("");
    return `<div class="card"><h2 style="margin-top:0;">${escHtml(sinif)}</h2><table><tr><th>Okul No</th><th>Ad Soyad</th><th>Dal</th><th>İşletme</th></tr>${rows}</table></div>`;
  }).join("") : `<div class="card"><p class="small">Henüz öğrenci eklenmedi.</p></div>`;

  const k = S.kurumBilgileri;
  return `
  <div class="card no-print">
    <h2>Sonuç / Yerleştirme</h2>
    <p class="small">Not Ortalamaları ve Tercihler sekmelerinden girdiğiniz bilgilere göre, İşletme Kontenjanları sekmesindeki kontenjanları dikkate alarak otomatik işletme ataması yapar. Sırasıyla: önce işletmenin özellikle istediği öğrenciler, sonra nota göre sıralı tercih eşleştirmesi, sonra kalan kontenjana göre döngüsel dağıtım (istemediği işletmeler elenir), son çare olarak zorunlu atama. <b>Zaten işletmesi atanmış öğrenciler değiştirilmez</b>. İstediğiniz öğrencinin işletmesini buradan elle de değiştirebilirsiniz. İşlem bitince kaç öğrencinin nasıl yerleştiği size ayrıca bildirilir.</p>
    <div class="row" style="max-width:260px"><button class="btn primary" onclick="stajOtomatikYerlestir()">Otomatik Yerleştir</button></div>
    ${belgeAracCubugu("Staj Yerleştirme - Sonuç")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Staj Yerleştirme — Sonuç")}
    ${listHtml}
    <table class="print-no-break" style="width:100%;border:none;margin-top:16px;"><colgroup><col style="width:50%"><col style="width:50%"></colgroup><tr>
      <td style="border:none;">
        <div>.../…/....</div>
        <div style="margin-top:24px;font-weight:600;">${escHtml(k.alanSefiAdi)}</div>
        <div>${escHtml(k.alanSefiUnvani)}</div>
      </td>
      <td style="border:none;text-align:right;">
        <div>UYGUNDUR</div>
        <div style="margin-top:24px;font-weight:600;">${escHtml(k.mudurAdi)}</div>
        <div>Okul Müdürü</div>
      </td>
    </tr></table>
  </div>`;
}
function dalForSinif(sinif) {
  // "12/B" (e-Okul'dan gelen format) ile "12-B" (S.classes'ın kendi format)
  // aynı sınıf olsun diye ayraç farkı yok sayılır — bkz. sinifAdindanSubeAyikla.
  const norm = s => String(s || "").replace(/\//g, "-");
  const hedef = norm(sinif);
  const cls = S.classes.find(c => norm(c.name) === hedef);
  return cls ? cls.dal : "";
}
function stajListedenTopluEkleModal() {
  const siniflar = ogrenciListesiSiniflariDalaGore();
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:380px;">
        <h3>Öğrenci Listesinden Toplu Ekle</h3>
        <p class="small">Öğrenci Listesi modülünde kayıtlı bir sınıf seçin — o sınıftaki, burada henüz olmayan tüm öğrenciler tek seferde eklensin (işletme ataması boş gelir, siz atarsınız).</p>
        <label class="small">Sınıf</label>
        <select id="staj-liste-sinif" style="width:100%">
          ${siniflar.map(s => `<option value="${jsq(s)}">${escHtml(s)} (${ogrencilerForSinif(s).length} öğrenci)</option>`).join("")}
        </select>
        <div class="row">
          <button class="btn primary" onclick="stajListedenTopluEkleUygula()">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function stajListedenTopluEkleUygula() {
  const secim = document.getElementById("staj-liste-sinif");
  if (!secim) return;
  const sinif = secim.value;
  const mevcut = new Set(S.students.filter(s => s.sinif === sinif && s.okulNo).map(s => s.okulNo));
  const dal = dalForSinif(sinif);
  let eklenen = 0;
  ogrencilerForSinif(sinif).forEach(o => {
    if (mevcut.has(o.okulNo)) return;
    S.students.push({ id: uid("st"), sinif, okulNo: o.okulNo, ad: (o.ad + " " + o.soyad).trim(), dal, isletme: "" });
    eklenen++;
  });
  save(); closeModal(); renderMain();
  alert(eklenen ? `${eklenen} öğrenci eklendi.` : "Eklenecek yeni öğrenci bulunamadı (hepsi zaten listede ya da seçilen sınıfta kayıt yok).");
}
// Öğrenci Listesi'nde bir isim düzeltilirse veya öğrenci sınıf değiştirirse
// (ogrenciSinifiDegistir), Staj Yerleştirme/Staj Takip'teki kopyası hiç
// güncellenmiyordu — staj belgelerinde eski isim/sınıf basılı kalabilirdi.
// okulNo eşleşen kayıtları güncel ad/sınıf/dal ile eşitler; işletme/tercih
// gibi staj'a özgü alanlara dokunmaz.
function ogrenciListesindenGuncelBilgi(okulNo) {
  if (!okulNo) return null;
  const o = S.ogrenciListesi.find(x => x.okulNo === okulNo);
  if (!o) return null;
  return { ad: (o.ad + " " + o.soyad).replace(/\s+/g, " ").trim(), sinif: o.sinif, dal: dalForSinif(o.sinif) || "" };
}
function stajListesiniOgrenciListesiyleGuncelle() {
  let n = 0;
  S.students.forEach(s => {
    const g = ogrenciListesindenGuncelBilgi(s.okulNo);
    if (!g) return;
    if (s.ad !== g.ad || s.sinif !== g.sinif || (g.dal && s.dal !== g.dal)) {
      s.ad = g.ad; s.sinif = g.sinif; if (g.dal) s.dal = g.dal;
      n++;
    }
  });
  save(); renderMain();
  alert(n ? `${n} öğrencinin adı/sınıfı/dalı Öğrenci Listesi'ndeki güncel haliyle eşleştirildi.` : "Güncellenecek bir fark bulunamadı.");
}
function stajTakipListesiniOgrenciListesiyleGuncelle() {
  let n = 0;
  S.stajdakiOgrenciler.forEach(s => {
    const g = ogrenciListesindenGuncelBilgi(s.okulNo);
    if (!g) return;
    if (s.ad !== g.ad || s.sinif !== g.sinif || (g.dal && s.dal !== g.dal)) {
      s.ad = g.ad; s.sinif = g.sinif; if (g.dal) s.dal = g.dal;
      n++;
    }
  });
  save(); renderMain();
  alert(n ? `${n} öğrencinin adı/sınıfı/dalı Öğrenci Listesi'ndeki güncel haliyle eşleştirildi.` : "Güncellenecek bir fark bulunamadı.");
}
function nsSinifDegisti() {
  const sinif = document.getElementById("ns-sinif").value;
  const dalSel = document.getElementById("ns-dal");
  const kod = dalForSinif(sinif);
  if (kod && Array.from(dalSel.options).some(o => o.value === kod)) dalSel.value = kod;
}

/* ============================================================
   STAJDA OLAN ÖĞRENCİLER (ayrı modül — bkz. STAJ_TAKIP_TABS)
   "Staj Yerleştirme" gelecek yılın planlamasıdır; burası ise bu yıl
   GERÇEKTEN işletmede staj yapan öğrencilerin takibi: sorumlu öğretmen
   ataması, işletme başına öğrenci sayısı, gün/ay bazlı devamsızlık.
   ============================================================ */
function stajTakipBySinif() {
  const bySinif = {};
  S.stajdakiOgrenciler.forEach(st => {
    const key = st.sinif || "—";
    if (!bySinif[key]) bySinif[key] = [];
    bySinif[key].push(st);
  });
  Object.keys(bySinif).forEach(k => bySinif[k].sort((a, b) => (Number(a.okulNo) || 0) - (Number(b.okulNo) || 0)));
  return bySinif;
}
function stajTakipOgretmenOptions(selected) {
  return `<option value="">— atanmadı —</option>` + S.teachers.map(t => `<option value="${t.id}" ${t.id === selected ? "selected" : ""}>${escHtml(t.name)}</option>`).join("");
}
function setStajTakipSorumluOgretmen(id, ogretmenId) {
  const st = S.stajdakiOgrenciler.find(x => x.id === id);
  if (st) st.sorumluOgretmenId = ogretmenId;
  save(); renderMain();
}
function setStajTakipIsletme(id, isletme) {
  const st = S.stajdakiOgrenciler.find(x => x.id === id);
  if (st) st.isletme = isletme;
  save(); renderMain();
}
// İşletmenin Koordinatörlük'te birden fazla gün grubuna (psc/cpc/mesem)
// ait olduğu durumlarda hangisini TAKİP ettiğini netleştirir — bkz.
// stajTakipOtomatikDurum (Devamsızlık'ta okul günlerini otomatik basan
// fonksiyon). Tek gruplu işletmelerde bu alan boş bırakılabilir, otomatik
// olarak işletmenin tek grubu kullanılır.
function setStajTakipGunGrubu(id, grup) {
  const st = S.stajdakiOgrenciler.find(x => x.id === id);
  if (st) st.gunGrubu = grup;
  save(); renderMain();
}
// AMP (okul-temelli, Anadolu Meslek Programı) / MESEM (işletme-temelli,
// Mesleki Eğitim Merkezi) ayrımı — Dönem Not Fişi'nde ikisi AYRI çıktı
// almak için süzülebiliyor (bkz. viewStajTakipNotFisi).
function setStajTakipProgram(id, program) {
  const st = S.stajdakiOgrenciler.find(x => x.id === id);
  if (st && (program === "AMP" || program === "MESEM")) st.program = program;
  save(); renderMain();
}
function deleteStajTakipOgrenci(id) {
  if (!confirm("Bu öğrenci \"Stajda Olan Öğrenciler\" listesinden silinsin mi? (Devamsızlık kayıtları da silinir. Staj Yerleştirme'deki kaydı etkilenmez.)")) return;
  S.stajdakiOgrenciler = S.stajdakiOgrenciler.filter(x => x.id !== id);
  save(); renderMain();
}
function editStajTakipOgrenci(id) {
  const st = S.stajdakiOgrenciler.find(x => x.id === id);
  if (!st) return;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:380px;">
        <h3>Öğrenciyi Düzenle</h3>
        <label class="small">Sınıf</label><input type="text" id="sdo-sinif" style="width:100%" value="${escHtml(st.sinif)}">
        <label class="small">Okul No</label><input type="text" id="sdo-okulno" style="width:100%" value="${escHtml(st.okulNo)}">
        <label class="small">Ad Soyad</label><input type="text" id="sdo-ad" style="width:100%" value="${escHtml(st.ad)}">
        <label class="small">Dal</label><input type="text" id="sdo-dal" style="width:100%" value="${escHtml(st.dal)}">
        <div class="row">
          <button class="btn primary" onclick="saveStajTakipOgrenciDuzenle('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">Vazgeç</button>
        </div>
      </div>
    </div>`;
}
function saveStajTakipOgrenciDuzenle(id) {
  const st = S.stajdakiOgrenciler.find(x => x.id === id);
  if (!st) return;
  st.sinif = document.getElementById("sdo-sinif").value.trim();
  st.okulNo = document.getElementById("sdo-okulno").value.trim();
  st.ad = document.getElementById("sdo-ad").value.trim();
  st.dal = document.getElementById("sdo-dal").value.trim();
  save(); closeModal(); renderMain();
}
function addStajTakipOgrenci() {
  const sinif = document.getElementById("sdo-new-sinif").value.trim();
  const okulNo = document.getElementById("sdo-new-okulno").value.trim();
  const ad = document.getElementById("sdo-new-ad").value.trim();
  const dal = document.getElementById("sdo-new-dal").value.trim();
  const isletme = document.getElementById("sdo-new-isletme").value;
  if (!ad) { alert("Öğrenci adı girin."); return; }
  S.stajdakiOgrenciler.push({ id: uid("sdo"), sinif, okulNo, ad, dal, isletme, sorumluOgretmenId: "", gunGrubu: "", program: "AMP", devamsizlik: {}, devamKontrol: {}, notFisi: {} });
  save(); renderMain();
}
// Staj Yerleştirme'de (gelecek/planlama listesi) otomatik ya da elle
// işletmesi atanmış bir öğrenci, staj gerçekten başlayınca Staj Takip'e
// sıfırdan elle yeniden giriliyordu — zaten hesaplanmış veri tekrar
// yazılıyordu. okulNo varsa ona, yoksa sınıf+ad'a göre (tekrar tıklanırsa
// mükerrer eklemeyi önlemek için) eşleştirilir; Staj Takip'te zaten var
// olan bir kayda dokunulmaz (sorumlu öğretmen/devamsızlık gibi kendine
// özgü alanları ezilmesin diye) — sadece EKSİK olanlar eklenir.
function stajTakipEslesmeAnahtari(s) {
  const no = String(s.okulNo || "").trim();
  if (no) return "no:" + no;
  return "ad:" + String(s.sinif || "").trim().toLocaleLowerCase("tr-TR") + "|" + String(s.ad || "").trim().toLocaleLowerCase("tr-TR");
}
function stajYerlestirmedenAktarUygula() {
  const mevcutAnahtarlar = new Set(S.stajdakiOgrenciler.map(stajTakipEslesmeAnahtari));
  let eklenen = 0;
  S.students.filter(s => s.isletme).forEach(s => {
    if (mevcutAnahtarlar.has(stajTakipEslesmeAnahtari(s))) return;
    S.stajdakiOgrenciler.push({ id: uid("sdo"), sinif: s.sinif || "", okulNo: s.okulNo || "", ad: s.ad, dal: s.dal || "", isletme: s.isletme || "", sorumluOgretmenId: "", gunGrubu: "", program: "AMP", devamsizlik: {}, devamKontrol: {}, notFisi: {} });
    mevcutAnahtarlar.add(stajTakipEslesmeAnahtari(s));
    eklenen++;
  });
  save(); renderMain();
  alert(eklenen ? `${eklenen} öğrenci Staj Yerleştirme'den aktarıldı (işletmesi atanmış olanlar arasından, burada zaten olanlar hariç).` : "Aktarılacak yeni öğrenci bulunamadı — Staj Yerleştirme'de işletmesi atanmış ve burada henüz kaydı olmayan kimse yok.");
}
function stajTakipListedenTopluEkleModal() {
  const siniflar = ogrenciListesiSiniflariDalaGore();
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:380px;">
        <h3>Öğrenci Listesinden Toplu Ekle</h3>
        <p class="small">Öğrenci Listesi modülünde kayıtlı bir sınıf seçin — o sınıftaki, burada henüz olmayan tüm öğrenciler tek seferde eklensin (işletme ve sorumlu öğretmen boş gelir, siz atarsınız).</p>
        <label class="small">Sınıf</label>
        <select id="sdo-liste-sinif" style="width:100%">
          ${siniflar.map(s => `<option value="${jsq(s)}">${escHtml(s)} (${ogrencilerForSinif(s).length} öğrenci)</option>`).join("")}
        </select>
        <div class="row">
          <button class="btn primary" onclick="stajTakipListedenTopluEkleUygula()">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function stajTakipListedenTopluEkleUygula() {
  const secim = document.getElementById("sdo-liste-sinif");
  if (!secim) return;
  const sinif = secim.value;
  const mevcut = new Set(S.stajdakiOgrenciler.filter(s => s.sinif === sinif && s.okulNo).map(s => s.okulNo));
  const dal = dalForSinif(sinif);
  let eklenen = 0;
  ogrencilerForSinif(sinif).forEach(o => {
    if (mevcut.has(o.okulNo)) return;
    S.stajdakiOgrenciler.push({ id: uid("sdo"), sinif, okulNo: o.okulNo, ad: (o.ad + " " + o.soyad).trim(), dal, isletme: "", sorumluOgretmenId: "", gunGrubu: "", program: "AMP", devamsizlik: {}, devamKontrol: {}, notFisi: {} });
    eklenen++;
  });
  save(); closeModal(); renderMain();
  alert(eklenen ? `${eklenen} öğrenci eklendi.` : "Eklenecek yeni öğrenci bulunamadı (hepsi zaten listede ya da seçilen sınıfta kayıt yok).");
}
function viewStajTakipOgrenciler() {
  const bySinif = stajTakipBySinif();
  const sinifKeys = Object.keys(bySinif).sort();
  const listHtml = sinifKeys.length ? sinifKeys.map(sinif => {
    const rows = bySinif[sinif].map(st => {
      const isl = S.isletmeler.find(i => i.name === st.isletme);
      const islGruplari = (isl && isl.groups) || [];
      // İşletme tek bir gün grubuna aitse öğrencinin kendi seçimi gerekmez
      // (Devamsızlık'ta otomatik o grup kullanılır) — birden fazla ya da hiç
      // gruba ait değilse kullanıcı burada netleştirmezse Devamsızlık'ta o
      // öğrenci için okul günü otomatik basılamaz, sadece bu durumda uyarılır.
      const belirsiz = !st.gunGrubu && islGruplari.length !== 1;
      const gunGrubuSecenekleri = `<option value="">${islGruplari.length === 1 ? "— (otomatik: " + GROUP_LABELS[islGruplari[0]] + ") —" : "— seçin —"}</option>`
        + Object.keys(GROUP_LABELS).map(g => `<option value="${g}" ${st.gunGrubu === g ? "selected" : ""}>${GROUP_LABELS[g]}</option>`).join("");
      return `
      <tr>
        <td>${st.okulNo || ''}</td>
        <td>${escHtml(st.ad)}</td>
        <td>${st.dal || ''}</td>
        <td class="no-print"><select onchange="setStajTakipIsletme('${st.id}', this.value)">${studentIsletmeOptions(st.isletme)}</select><div><button class="btn" style="padding:2px 6px;font-size:10px;margin-top:3px;" onclick="stajTakipIsletmeDegistirModal('${st.id}')" title="Öğrenci bir işletmeden fesih alıp başka bir işletmeye başladıysa — aradaki günler otomatik İşletmesiz işaretlenir">İşletme Değiştir (Fesih)</button></div></td>
        <td class="print-only-cell">${escHtml(st.isletme || '—')}</td>
        <td class="no-print"><select onchange="setStajTakipGunGrubu('${st.id}', this.value)" title="Devamsızlık'ta okul günlerinin otomatik 'Okulda' gösterilmesi için — bir işletme birden fazla gün grubu öğrencisi alıyorsa burada netleştirin.">${gunGrubuSecenekleri}</select>${belirsiz ? '<div class="small" style="color:var(--warn);">Gün grubu belirsiz, Devamsızlık otomatik dolmaz</div>' : ''}</td>
        <td class="print-only-cell">${escHtml(st.gunGrubu ? GROUP_LABELS[st.gunGrubu] : (islGruplari.length === 1 ? GROUP_LABELS[islGruplari[0]] : '—'))}</td>
        <td class="no-print"><select onchange="setStajTakipSorumluOgretmen('${st.id}', this.value)">${stajTakipOgretmenOptions(st.sorumluOgretmenId)}</select></td>
        <td class="print-only-cell">${escHtml(st.sorumluOgretmenId ? ((teacherById(st.sorumluOgretmenId) || {}).name || '—') : '—')}</td>
        <td class="no-print"><select onchange="setStajTakipProgram('${st.id}', this.value)" title="Dönem Not Fişi'nde AMP/MESEM ayrı çıktı almak için"><option value="AMP" ${st.program !== "MESEM" ? "selected" : ""}>AMP</option><option value="MESEM" ${st.program === "MESEM" ? "selected" : ""}>MESEM</option></select></td>
        <td class="print-only-cell">${escHtml(st.program === "MESEM" ? "MESEM" : "AMP")}</td>
        <td class="no-print"><div class="row" style="margin:0;"><button class="btn" onclick="editStajTakipOgrenci('${st.id}')">Düzenle</button><button class="btn danger" onclick="deleteStajTakipOgrenci('${st.id}')">Sil</button></div></td>
      </tr>`;
    }).join("");
    return `<div class="card" style="overflow-x:auto;"><h2 style="margin-top:0;">${escHtml(sinif)}</h2><table><tr><th>Okul No</th><th>Ad Soyad</th><th>Dal</th><th>İşletme</th><th>Gün Grubu</th><th>Sorumlu Öğretmen</th><th>Program</th><th class="no-print"></th></tr>${rows}</table></div>`;
  }).join("") : `<div class="card"><p class="small">Henüz öğrenci eklenmedi.</p></div>`;

  return `
  <div class="card no-print">
    <h2>Stajda Olan Öğrenciler</h2>
    <p class="small">Bu yıl işletmede gerçekten staj yapan öğrencilerin listesi. Her öğrenciye bir işletme ve bir sorumlu öğretmen atayın — "Devamsızlık" sekmesinde sorumlu öğretmene göre süzebilirsiniz. Gün Grubu, Devamsızlık'ta okul günlerinin otomatik "Okulda" gösterilmesi içindir; işletme tek bir gün grubuna aitse boş bırakabilirsiniz (otomatik kullanılır), birden fazla gruba aitse burada seçin. ("Staj Yerleştirme" modülü ayrı bir listedir; gelecek yılın planlaması için kullanılır.)</p>
    ${belgeAracCubugu("Stajda Olan Öğrenciler")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Stajda Olan Öğrenciler")}
    ${listHtml}
  </div>
  <div class="card no-print">
    <h2>Öğrenci Listesinden Ekle</h2>
    <p class="small">Öğrenci Listesi modülüne aktardığınız e-Okul listesinden bu sınıfın tüm öğrencilerini tek seferde ekleyin.</p>
    <div class="row" style="max-width:260px"><button class="btn primary" onclick="stajTakipListedenTopluEkleModal()">Öğrenci Listesinden Toplu Ekle</button></div>
  </div>
  <div class="card no-print">
    <h2>Staj Yerleştirme'den Aktar</h2>
    <p class="small">Staj Yerleştirme'de (Otomatik Yerleştirme ile) işletmesi zaten atanmış öğrencileri, buraya işletme bilgisiyle birlikte tek tıkla aktarır — burada zaten kaydı olanlara dokunmaz.</p>
    <div class="row" style="max-width:260px"><button class="btn primary" onclick="stajYerlestirmedenAktarUygula()">Staj Yerleştirme'den Aktar</button></div>
    <p class="small" style="margin-top:12px;">Öğrenci Listesi'nde bir isim/sınıf düzeltildiyse (okulNo ile eşleştirip) buradaki kayıtları güncelleyin — işletme/sorumlu öğretmen/devamsızlık bilgilerine dokunulmaz.</p>
    <div class="row" style="max-width:260px"><button class="btn" onclick="stajTakipListesiniOgrenciListesiyleGuncelle()">Listeyle Güncelle</button></div>
  </div>
  <div class="card no-print">
    <h2>Öğrenci Ekle</h2>
    <div class="grid3">
      <div><label class="small">Sınıf</label>
        <input type="text" id="sdo-new-sinif" list="sdo-new-sinif-list" style="width:100%" placeholder="örn. 12-C — listede yoksa elle yazın">
        <datalist id="sdo-new-sinif-list">${ogrenciListesiSiniflari().map(s => `<option value="${escHtml(s)}">`).join("")}</datalist>
      </div>
      <div><label class="small">Okul No</label><input type="text" id="sdo-new-okulno" style="width:100%"></div>
      <div><label class="small">Ad Soyad</label><input type="text" id="sdo-new-ad" style="width:100%"></div>
      <div><label class="small">Dal</label>
        <input type="text" id="sdo-new-dal" list="sdo-new-dal-list" style="width:100%" placeholder="örn. Metal Teknolojisi — listede yoksa elle yazın">
        <datalist id="sdo-new-dal-list">${havuzDalSecenekleri().map(d => `<option value="${d.value}" label="${escHtml(d.label)}">`).join("")}</datalist>
      </div>
      <div><label class="small">İşletme</label><select id="sdo-new-isletme" style="width:100%">${studentIsletmeOptions()}</select></div>
    </div>
    <div class="row" style="max-width:200px"><button class="btn primary" onclick="addStajTakipOgrenci()">Ekle</button></div>
  </div>`;
}
function viewStajTakipIsletmeler() {
  const gruplar = {};
  S.stajdakiOgrenciler.forEach(st => {
    const key = st.isletme || "— İşletmesi Atanmamış —";
    if (!gruplar[key]) gruplar[key] = [];
    gruplar[key].push(st);
  });
  // Henüz hiç öğrencisi olmayan işletmeler de görünsün — "kaç öğrencim var"
  // sorusuna 0 cevabı da bir cevaptır, sessizce gizlenmemeli.
  S.isletmeler.forEach(isl => { if (!gruplar[isl.name]) gruplar[isl.name] = []; });
  const anahtarlar = Object.keys(gruplar).sort((a, b) => a.localeCompare(b, "tr"));
  const kartlar = anahtarlar.map(isletmeAdi => {
    const ogrenciler = gruplar[isletmeAdi];
    const rows = ogrenciler.length ? ogrenciler.map(st => `
      <tr><td>${escHtml(st.sinif || '')}</td><td>${escHtml(st.ad)}</td><td>${escHtml(st.sorumluOgretmenId ? ((teacherById(st.sorumluOgretmenId) || {}).name || '—') : '—')}</td></tr>`).join("")
      : `<tr><td colspan="3" class="small">Bu işletmede henüz öğrenci yok.</td></tr>`;
    return `<div class="card print-no-break"><h2 style="margin-top:0;">${escHtml(isletmeAdi)} <span class="small" style="font-weight:400;">(${ogrenciler.length} öğrenci)</span></h2><table><tr><th>Sınıf</th><th>Ad Soyad</th><th>Sorumlu Öğretmen</th></tr>${rows}</table></div>`;
  }).join("") || `<div class="card"><p class="small">Önce Koordinatörlük'ten işletme ekleyin ya da Öğrenciler sekmesinden işletme atayın.</p></div>`;
  return `
  <div class="card no-print">
    <h2>İşletmelere Göre</h2>
    <p class="small">Her işletmede kaç öğrenciniz olduğunu ve kimler olduğunu burada görürsünüz. "İşletmesi Atanmamış" grubu, henüz işletme ataması yapılmamış öğrencileri gösterir.</p>
    ${belgeAracCubugu("Stajda Olan Öğrenciler - İşletmelere Göre")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Stajda Olan Öğrenciler — İşletmelere Göre")}
    ${kartlar}
  </div>`;
}
let stajTakipDevamYil = new Date().getFullYear();
let stajTakipDevamAy = new Date().getMonth() + 1;
let stajTakipDevamOgretmenFiltre = "ALL";
// Kullanıcı isteği (2026 Aralık): Devamsızlık çizelgesi tek bir karışık
// listeydi (sınıf+ad sırasıyla, işletmeler birbirine karışmış) — artık
// Sınıf ve Program (AMP/MESEM) süzgeçleriyle her sınıfın/programın
// çizelgesi AYRI çıktı alınabiliyor (12-A ayrı sayfa, 12-B ayrı sayfa,
// MESEM öğrencileri ayrı sayfa gibi) — bkz. Dönem Not Fişi'ndeki aynı
// mantık (Program süzgeci).
let stajTakipDevamSinifFiltre = "ALL";
let stajTakipDevamProgramFiltre = "ALL";
// Kullanıcı isteği (2026 Aralık): bazı işletmeler (ör. TKİ) devamsızlık
// bilgisini okula hiç bildirmiyor; öğretmen her ay bu öğrencilerin
// günlerini teker teker "bilinmiyor" yapmak zorunda kalmasın diye, seçili
// işletmenin seçili aydaki TÜM işletme günlerini tek butonla "Bilinmiyor"
// durumuna getiren toplu işlem. Sadece gerçekten işletme günü olan (hafta
// sonu/resmi tatil/okul günü OLMAYAN) günlere dokunur.
let stajTakipDevamIsletmeTemizleSecimi = "";
function setStajTakipDevamIsletmeTemizleSecimi(v) {
  stajTakipDevamIsletmeTemizleSecimi = v || "";
  renderMain();
}
// Kullanıcı isteği (2026 Aralık): günlük ızgaradaki "Dönem Toplam" sütunu
// kaldırıldı (kafa karıştırıyordu — ay bazlı Toplam ile aynı satırda
// karışıyordu); bunun yerine SADECE aylık toplamları (ay ay, yan yana)
// gösteren ayrı bir görünüm eklendi.
let stajTakipDevamAltGorunum = "gunluk";
function setStajTakipDevamAltGorunum(v) { stajTakipDevamAltGorunum = v === "aylik" ? "aylik" : "gunluk"; renderMain(); }
// Bir öğrenci listesinde (zaten süzülmüş) fiilen devamsızlık kaydı geçen
// TÜM ayları ("YYYY-AA") toplar — sadece halihazırda veri olan aylar
// sütun olarak gösterilsin diye (okulun ilk gününden beri boş sütunlar
// basılmasın). Seçili ay/yıl, veri olmasa bile her zaman dahil edilir.
function stajTakipTumAylarListesi(liste) {
  const ayAnahtarlari = new Set();
  // Kullanıcı isteği (2026 Aralık): sadece devamsızlık GİRİLMİŞ aylar değil,
  // öğretim yılının TÜM ayları (Eylül'den itibaren) baştan sütun olarak
  // görünsün — devamsızlık o ay girildikçe otomatik olarak ilgili sütuna
  // işlensin, önceden hangi aylarda veri olduğuna bakılmasın. Akademik
  // Takvim'deki GERÇEK haftalar (S.akademikTakvim.haftalar[].pazartesi —
  // bu alan zaten her haftanın kendi "Tarih Aralığı" metninden türetiliyor,
  // bkz. normalizeState) taranıp her haftanın ayı eklenir; tatil haftaları
  // da dahildir (o ayda ders günü olmasa da sütun yine de görünsün diye).
  const haftalar = (S.akademikTakvim && Array.isArray(S.akademikTakvim.haftalar)) ? S.akademikTakvim.haftalar : [];
  haftalar.forEach(h => {
    if (!h.pazartesi) return;
    const d = parseTrTarih(h.pazartesi);
    if (!d || isNaN(d)) return;
    ayAnahtarlari.add(d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"));
  });
  liste.forEach(st => Object.keys(st.devamsizlik || {}).forEach(tarih => { if (/^\d{4}-\d{2}/.test(tarih)) ayAnahtarlari.add(tarih.slice(0, 7)); }));
  ayAnahtarlari.add(stajTakipDevamYil + "-" + String(stajTakipDevamAy).padStart(2, "0"));
  return [...ayAnahtarlari].sort();
}
function renderStajTakipDevamAylikToplamlar(liste, baslikEk, ekSinif) {
  const ayAdlari = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const aylar = stajTakipTumAylarListesi(liste);
  const ayBasliklari = aylar.map(a => { const [y, m] = a.split("-").map(Number); return `<th style="min-width:60px;">${ayAdlari[m - 1]}<br>${y}</th>`; }).join("");
  const ayGenislik = (43 / Math.max(aylar.length, 1)).toFixed(3);
  const aylikColgroup = `<colgroup><col style="width:8%"><col style="width:14%"><col style="width:14%"><col style="width:11%">${
    aylar.map(() => `<col style="width:${ayGenislik}%">`).join("")
  }<col style="width:10%"></colgroup>`;
  const rows = liste.length ? liste.map(st => {
    const ogretmenAdi = st.sorumluOgretmenId ? ((teacherById(st.sorumluOgretmenId) || {}).name || "—") : "—";
    const ayHucreleri = aylar.map(a => {
      const [y, m] = a.split("-").map(Number);
      const { tamYok, yarimYok } = stajTakipDevamsizlikOzet(st, y, m);
      const esdeger = tamYok + yarimYok * 0.5;
      if (!esdeger) return `<td class="small" style="text-align:center;color:var(--ink-soft);">—</td>`;
      return `<td class="small" style="text-align:center;" title="${tamYok} tam gün, ${yarimYok} yarım gün">${stajGunSayisiMetni(esdeger)}</td>`;
    }).join("");
    const donemToplam = stajTakipDevamsizlikDonemToplam(st);
    const esikAsildi = S.stajDevamsizlikEsigi && donemToplam.esdeger >= S.stajDevamsizlikEsigi;
    return `<tr><td>${escHtml(st.sinif || "")}</td><td>${escHtml(st.ad)}</td><td class="staj-devam-isletme" title="${escHtml(st.isletme || "")}">${escHtml(st.isletme || "—")}</td><td>${escHtml(ogretmenAdi)}</td>${ayHucreleri}<td class="small" style="text-align:center;">${esikAsildi ? `<span class="pill warn" title="Devamsızlık uyarı eşiği aşıldı">${stajGunSayisiMetni(donemToplam.esdeger)}</span>` : stajGunSayisiMetni(donemToplam.esdeger)}</td></tr>`;
  }).join("") : `<tr><td colspan="${5 + aylar.length}" class="small">Önce Öğrenciler sekmesinden öğrenci ekleyin.</td></tr>`;
  return `
  <div class="card${ekSinif || ""}" style="overflow-x:auto;">
    ${belgeYazdirmaBasligi("Staj Devamsızlık — Aylık Toplamlar" + (baslikEk || ""))}
    <table class="staj-devam-tablo">${aylikColgroup}<thead><tr><th>Sınıf</th><th>Ad Soyad</th><th>İşletme</th><th>Sorumlu Öğretmen</th>${ayBasliklari}<th title="Tüm dönem, tam gün eşdeğeri">Dönem Toplam</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <p class="small" style="margin-top:8px;">Her ay sütunu o ayın tam gün eşdeğeri devamsızlığını gösterir (yarım gün = 0.5) — fareyle üzerine gelince tam/yarım gün dağılımı görünür. "—": o ay için hiç devamsızlık kaydı yok. Dönem Toplam, kayıtlı TÜM ayların toplamıdır.</p>
  </div>`;
}
function stajTakipIsletmeDevamsizlikBilinmiyorYap() {
  const isletmeAdi = stajTakipDevamIsletmeTemizleSecimi;
  if (!isletmeAdi) { alert("Önce bir işletme seçin."); return; }
  const yil = stajTakipDevamYil, ay = stajTakipDevamAy;
  // İşletme Geçmişi (2026 Aralık) ile artık bir öğrencinin bu AYDAKİ
  // işletmesi st.isletme (güncel/son) ile aynı olmayabilir (ör. öğrenci bu
  // ay içinde başka bir işletmeye geçmiş olabilir) — bu yüzden "bu ay,
  // seçili işletmede olan" kontrolü segment bazında yapılır; sadece o
  // segmentin GÜN ARALIĞI etkilenir (tüm ay değil).
  const etkilenenler = [];
  S.stajdakiOgrenciler.forEach(st => {
    const eslesenler = stajTakipAySegmentleri(st, yil, ay).filter(aySeg => (aySeg.seg.isletme || "") === isletmeAdi);
    if (eslesenler.length) etkilenenler.push({ st, segmentler: eslesenler });
  });
  if (!etkilenenler.length) { alert(isletmeAdi + " işletmesinde bu ay kayıtlı öğrenci yok."); return; }
  const ayAdlari = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  if (!confirm(isletmeAdi + " işletmesindeki " + etkilenenler.length + " öğrencinin " + ayAdlari[ay - 1] + " " + yil + " ayındaki (sadece bu işletmede olduğu tarih aralığındaki) işletme günleri "
    + "\"Bilinmiyor\" (veri gelmedi) olarak işaretlenecek — o günlerin mevcut işaretleri (varsa) üzerine yazılacak. "
    + "Gerektiğinde yine açılır listeden elle düzeltebilirsiniz. Devam edilsin mi?")) return;
  let etkilenenGun = 0;
  etkilenenler.forEach(({ st, segmentler }) => {
    if (!st.devamsizlik || typeof st.devamsizlik !== "object") st.devamsizlik = {};
    segmentler.forEach(aySeg => {
      for (let g = aySeg.gunBas; g <= aySeg.gunBit; g++) {
        if (haftaSonuMu(yil, ay, g)) continue;
        const otomatik = stajTakipOtomatikDurum(st, yil, ay, g);
        if (otomatik === "resmiTatil" || otomatik === "okulda") continue;
        st.devamsizlik[stajTakipTarihAnahtari(yil, ay, g)] = "bilinmiyor";
        etkilenenGun++;
      }
    });
  });
  save(); renderMain();
  alert(etkilenenler.length + " öğrencinin toplam " + etkilenenGun + " günü \"Bilinmiyor\" olarak işaretlendi.");
}
function setStajTakipDevamDonem(yil, ay) {
  stajTakipDevamYil = parseInt(yil, 10) || stajTakipDevamYil;
  stajTakipDevamAy = parseInt(ay, 10) || stajTakipDevamAy;
  renderMain();
}
function setStajTakipDevamOgretmenFiltre(id) {
  stajTakipDevamOgretmenFiltre = id || "ALL";
  renderMain();
}
function setStajTakipDevamSinifFiltre(v) {
  stajTakipDevamSinifFiltre = v || "ALL";
  renderMain();
}
function setStajTakipDevamProgramFiltre(v) {
  stajTakipDevamProgramFiltre = v || "ALL";
  renderMain();
}
function ayGunSayisi(yil, ay) { return new Date(yil, ay, 0).getDate(); }
function stajTakipTarihAnahtari(yil, ay, gun) { return yil + "-" + String(ay).padStart(2, "0") + "-" + String(gun).padStart(2, "0"); }
function haftaSonuMu(yil, ay, gun) { const d = new Date(yil, ay - 1, gun).getDay(); return d === 0 || d === 6; }
// Koordinatörlük'teki işletme gün grubu (psc/cpc/mesem, S.isletmeler[].groups)
// İŞLETME günlerini tanımlıyor — okul günü bunun TAMAMLAYICISI: psc (işletme
// Pzt-Salı-Çar) → okul Per-Cum; cpc (işletme Çar-Per-Cum) → okul Pzt-Salı;
// mesem (işletme Pzt-Salı-Per-Cum) → okul sadece Çarşamba. getDay(): 1=Pzt..5=Cum.
const KOORD_GRUP_OKUL_GUNLERI = { psc: [4, 5], cpc: [1, 2], mesem: [3] };
// Bir öğrencinin belirli bir tarihte otomatik (kullanıcı hiç dokunmamışsa
// gösterilecek) devamsızlık durumunu hesaplar: önce akademik takvimde o
// hafta tatil mi (ör. ara tatil) bakılır, sonra işletmesinin Koordinatörlük
// gün grubuna göre o gün okul günü mü bakılır. İkisi de değilse "" (Tam Gün
// Var/işletmede) döner — kullanıcı isteği: "pazartesi salı okula gelenlerin
// hepsini sabit okulda yap... ara tatili de tatil olarak yazabilirsin, bana
// ekstra iş çıkarma" — bu yüzden her hafta/öğrenci için elle işaretlemeye
// gerek kalmadan ekranda ve yazdırmada doğru durum kendiliğinden görünür.
function stajTakipOtomatikDurum(st, yil, ay, gun) {
  // Özel Kapalı Günler (Ayarlar > Akademik Takvim) en yüksek öncelikli —
  // haftalık tatil/gün grubu kuralından BAĞIMSIZ, kullanıcının "bu tek
  // günü kapat" demesiyle eklenen bir istisna (bkz. ozelKapaliGunMu).
  if (ozelKapaliGunMu(yil, ay, gun)) return "resmiTatil";
  const t = S.akademikTakvim;
  if (t && Array.isArray(t.haftalar)) {
    const tarihD = new Date(yil, ay - 1, gun);
    const hafta = t.haftalar.find(h => {
      if (!h.pazartesi) return false;
      const pzt = parseTrTarih(h.pazartesi);
      if (!pzt) return false;
      const fark = Math.round((tarihD - pzt) / 86400000);
      return fark >= 0 && fark <= 4;
    });
    if (hafta && hafta.tatilMi) return "resmiTatil";
  }
  // Öğrencinin kendi gün grubu (Öğrenciler sekmesinde elle seçilmiş) varsa o
  // esas alınır. Yoksa işletmenin tek bir gün grubuna ait olması hâlinde
  // (çoğu işletme öyle) o grup kullanılır. Bir işletme BİRDEN FAZLA gruba
  // aitse (bazı işletmeler hem Pzt-Salı-Çar hem Çar-Per-Cum öğrencisi
  // alabiliyor, bkz. Koordinatörlük) hangi öğrencinin hangi grupta olduğu
  // işletmeden belli olmaz — yanlış "Okulda" basmaktansa otomatik atlanır,
  // öğrencinin kendi gunGrubu alanı elle seçilsin diye.
  const isl = S.isletmeler.find(i => i.name === st.isletme);
  const grup = st.gunGrubu || (isl && Array.isArray(isl.groups) && isl.groups.length === 1 ? isl.groups[0] : "");
  if (grup && KOORD_GRUP_OKUL_GUNLERI[grup]) {
    const gunIndex = new Date(yil, ay - 1, gun).getDay();
    if (KOORD_GRUP_OKUL_GUNLERI[grup].includes(gunIndex)) return "okulda";
  }
  return "";
}
// --- İşletme Geçmişi (2026 Aralık, kullanıcı isteği) ---
// Bir öğrenci yıl içinde işletme değiştirebilir (fesih + yeni işletmeye
// başlama). st.isletmeGecmisi, başlangıç/bitiş tarihli ("GG.AA.YYYY",
// parseTrTarih ile uyumlu) segment listesidir; bitis:null "hâlâ devam
// ediyor" demektir. Boş dizi = "hiç değiştirmedi" — bu durumda st.isletme
// (tekil, türev "güncel işletme" alanı) SINIRSIZ tek bir segment gibi ele
// alınır, davranış eskisiyle birebir aynı kalır.
function stajTakipIsletmeSegmentleri(st) {
  if (Array.isArray(st.isletmeGecmisi) && st.isletmeGecmisi.length) return st.isletmeGecmisi;
  return [{ id: "_varsayilan", isletme: st.isletme || "", baslangic: null, bitis: null }];
}
// Belirli bir (yil,ay) ile KESİŞEN segmentleri, o ayın gün numarasına
// (1..ayGunSayisi) kırpılmış aralıklarıyla döndürür — bir segment ayın
// sadece bir kısmını kapsayabilir (ay ortasında başlamış/bitmiş olabilir).
// Tek segment yoksa (öğrenci hiç değiştirmediyse) TEK bir satır, ayın TÜM
// günlerini kapsayacak şekilde döner — mevcut davranışla birebir aynı.
function stajTakipAySegmentleri(st, yil, ay) {
  const gunSayisi = ayGunSayisi(yil, ay);
  const ayBas = new Date(yil, ay - 1, 1), aySon = new Date(yil, ay - 1, gunSayisi);
  const sonuc = [];
  stajTakipIsletmeSegmentleri(st).forEach(seg => {
    const segBas = seg.baslangic ? parseTrTarih(seg.baslangic) : null;
    const segBit = seg.bitis ? parseTrTarih(seg.bitis) : null;
    if (segBas && segBas > aySon) return;
    if (segBit && segBit < ayBas) return;
    const etkinBas = segBas && segBas > ayBas ? segBas : ayBas;
    const etkinBit = segBit && segBit < aySon ? segBit : aySon;
    sonuc.push({ seg, gunBas: etkinBas.getDate(), gunBit: etkinBit.getDate() });
  });
  if (!sonuc.length) sonuc.push({ seg: { isletme: st.isletme || "", baslangic: null, bitis: null }, gunBas: 1, gunBit: gunSayisi });
  return sonuc;
}
// Fesih tarihinden yeni başlangıç tarihine kadar (ikisi hariç) kalan
// günlerden sadece GERÇEKTEN işletme/okul günü olanları (hafta sonu/resmi
// tatil/okul günü HARİÇ) "isletmesiz" devamsızlık durumu olarak işaretler —
// mevcut bir işaret varsa üzerine yazar (bu aralıkta zaten normal şartlarda
// hiç veri olmaz, yeni öğrenci/ilk kayıt durumu hariç).
function stajTakipBosluklariIsletmesizIsaretle(st, basTarihD, bitTarihDHaric) {
  if (!st.devamsizlik || typeof st.devamsizlik !== "object") st.devamsizlik = {};
  for (let d = new Date(basTarihD); d < bitTarihDHaric; d.setDate(d.getDate() + 1)) {
    const yil = d.getFullYear(), ay = d.getMonth() + 1, gun = d.getDate();
    if (haftaSonuMu(yil, ay, gun)) continue;
    const otomatik = stajTakipOtomatikDurum(st, yil, ay, gun);
    if (otomatik === "resmiTatil" || otomatik === "okulda") continue;
    st.devamsizlik[stajTakipTarihAnahtari(yil, ay, gun)] = "isletmesiz";
  }
}
// Bir öğrencinin işletmesini, fesih tarihi + yeni işletme + yeni başlangıç
// tarihiyle DEĞİŞTİRİR (basit setStajTakipIsletme'nin aksine, bu bir GEÇİŞ
// kaydı oluşturur): eski (açık) segment fesih tarihinde kapatılır, aradaki
// boşluk (varsa) "İşletmesiz" bir segment olarak eklenir ve o aralığın
// gerçek işletme/okul günleri otomatik "isletmesiz" işaretlenir, sonra yeni
// işletme için yeni (açık uçlu) bir segment eklenir.
function stajTakipIsletmeGecisiUygula(ogrenciId, fesihTarihi, yeniIsletme, yeniBaslangic) {
  const st = S.stajdakiOgrenciler.find(x => x.id === ogrenciId);
  if (!st) return;
  if (!fesihTarihi || !yeniIsletme || !yeniBaslangic) { alert("Fesih tarihi, yeni işletme ve yeni başlangıç tarihinin hepsi girilmelidir."); return; }
  const fesihD = parseTrTarih(fesihTarihi), basD = parseTrTarih(yeniBaslangic);
  if (!fesihD || !basD) { alert("Tarih formatı okunamadı (GG.AA.YYYY bekleniyor)."); return; }
  if (basD <= fesihD) { alert("Yeni başlangıç tarihi, fesih tarihinden SONRA olmalı."); return; }
  if (!Array.isArray(st.isletmeGecmisi) || !st.isletmeGecmisi.length) {
    st.isletmeGecmisi = [{ id: uid("ig"), isletme: st.isletme || "", baslangic: null, bitis: fesihTarihi }];
  } else {
    st.isletmeGecmisi[st.isletmeGecmisi.length - 1].bitis = fesihTarihi;
  }
  const bosBaslangicD = new Date(fesihD); bosBaslangicD.setDate(bosBaslangicD.getDate() + 1);
  if (bosBaslangicD < basD) {
    const bosBitisD = new Date(basD); bosBitisD.setDate(bosBitisD.getDate() - 1);
    st.isletmeGecmisi.push({ id: uid("ig"), isletme: "", baslangic: formatTrTarih(bosBaslangicD), bitis: formatTrTarih(bosBitisD) });
    stajTakipBosluklariIsletmesizIsaretle(st, bosBaslangicD, basD);
  }
  st.isletmeGecmisi.push({ id: uid("ig"), isletme: yeniIsletme, baslangic: yeniBaslangic, bitis: null });
  st.isletme = yeniIsletme;
  save(); closeModal(); renderMain();
}
// Yanlışlıkla girilen SON geçişi geri alır — hem yeni işletme segmentini
// hem (varsa) araya otomatik eklenen "İşletmesiz" segmentini kaldırır, o
// aralıkta otomatik yazılmış "isletmesiz" işaretlerini siler, ve bir önceki
// segmenti yeniden açar (bitis:null). Yalnızca EN SON geçiş için güvenlidir.
function stajTakipIsletmeGecisiGeriAl(ogrenciId) {
  const st = S.stajdakiOgrenciler.find(x => x.id === ogrenciId);
  if (!st || !Array.isArray(st.isletmeGecmisi) || !st.isletmeGecmisi.length) return;
  if (!confirm("En son işletme geçişi geri alınacak, aradaki otomatik \"İşletmesiz\" işaretleri de silinecek. Devam edilsin mi?")) return;
  st.isletmeGecmisi.pop();
  if (st.isletmeGecmisi.length && st.isletmeGecmisi[st.isletmeGecmisi.length - 1].isletme === "") {
    const bos = st.isletmeGecmisi.pop();
    const basD = parseTrTarih(bos.baslangic), bitD = parseTrTarih(bos.bitis);
    if (basD && bitD && st.devamsizlik) {
      for (let d = new Date(basD); d <= bitD; d.setDate(d.getDate() + 1)) {
        const tarih = stajTakipTarihAnahtari(d.getFullYear(), d.getMonth() + 1, d.getDate());
        if (st.devamsizlik[tarih] === "isletmesiz") delete st.devamsizlik[tarih];
      }
    }
  }
  if (st.isletmeGecmisi.length) {
    const son = st.isletmeGecmisi[st.isletmeGecmisi.length - 1];
    son.bitis = null;
    st.isletme = son.isletme;
  }
  save(); closeModal(); renderMain();
}
function stajTakipIsletmeDegistirModal(ogrenciId) {
  const st = S.stajdakiOgrenciler.find(x => x.id === ogrenciId);
  if (!st) return;
  const gecmis = stajTakipIsletmeSegmentleri(st).filter(s => s.baslangic || s.bitis);
  const gecmisHtml = gecmis.length ? `
    <table style="margin-bottom:10px;"><tr><th>İşletme</th><th>Başlangıç</th><th>Bitiş</th></tr>
    ${gecmis.map(s => `<tr><td>${escHtml(s.isletme || "İşletmesiz")}</td><td>${escHtml(s.baslangic || "—")}</td><td>${escHtml(s.bitis || "devam ediyor")}</td></tr>`).join("")}
    </table>
    <div class="row" style="margin-bottom:10px;"><button class="btn" onclick="stajTakipIsletmeGecisiGeriAl('${st.id}')">Son Geçişi Geri Al</button></div>` : "";
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>İşletme Değiştir — ${escHtml(st.ad)}</h3>
        <p class="small">Öğrenci bir işletmeden fesih alıp başka bir işletmeye başladıysa burayı kullanın — aradaki günler otomatik "İşletmesiz" (devamsızlık) olarak işaretlenir, Devamsızlık çizelgesinde her işletme kendi tarih aralığıyla ayrı satırda görünür.</p>
        ${gecmisHtml}
        <label class="small">Fesih Tarihi (mevcut işletmeden ayrıldığı SON gün — GG.AA.YYYY)</label>
        <input type="text" id="ig-fesih" placeholder="örn. 14.12.2026" style="width:100%">
        <label class="small">Yeni İşletme</label>
        <select id="ig-yeni-isletme" style="width:100%">${studentIsletmeOptions()}</select>
        <label class="small">Yeni İşletmeye Başlangıç Tarihi (GG.AA.YYYY)</label>
        <input type="text" id="ig-yeni-baslangic" placeholder="örn. 28.12.2026" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="stajTakipIsletmeGecisiUygula('${st.id}', document.getElementById('ig-fesih').value.trim(), document.getElementById('ig-yeni-isletme').value, document.getElementById('ig-yeni-baslangic').value.trim())">Uygula</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
/* Hücreye her tıklamada sırayla ilerler: boş (Tam Gün Var) → Tam Gün Yok →
   Sabah Yok → Öğleden Sonra Yok → Okulda (işletme günü değil) → Resmi Tatil
   → tekrar boş. Hafta sonu günleri ayrıca otomatik gösterilir, tıklanamaz. */
const DEVAMSIZLIK_SIRASI = ["", "tamYok", "sabahYok", "ogledenSonraYok", "bilinmiyor", "isletmesiz", "okulda", "resmiTatil"];
const DEVAMSIZLIK_ETIKET = {
  "": { kisa: "✓", yazdir: "✓", ad: "Tam Gün Var (işletmede)" },
  tamYok: { kisa: "YOK", yazdir: "Y", ad: "Tam Gün Yok" },
  sabahYok: { kisa: "S.Yok", yazdir: "S", ad: "Sabah Yok" },
  ogledenSonraYok: { kisa: "ÖS.Yok", yazdir: "Ö", ad: "Öğleden Sonra Yok" },
  // Kullanıcı isteği (2026 Aralık): bir öğrenci eski işletmeden fesih alıp
  // yeni işletmeye başlayana kadar geçen (hiçbir işletmede kayıtlı olmadığı)
  // günler — İşletme Değiştir ekranından (stajTakipIsletmeGecisiUygula)
  // OTOMATİK işaretlenir, devamsızlık sayılır (tamYok ile aynı ağırlıkta
  // toplamlara yansır) ama ayrı bir durum olarak tutulur ki "öğrenci
  // gelmedi" ile "öğrencinin o gün için işletmesi yoktu" karışmasın.
  isletmesiz: { kisa: "İşl.Yok", yazdir: "İY", ad: "İşletmesiz (iki işletme arasında — devamsızlık sayılır)" },
  // Kullanıcı isteği (2026 Aralık): bazı işletmeler (ör. TKİ/İl/İlçe Milli
  // Eğitim'e bağlı kamu kurumları) günlük devamsızlık bilgisini OKULA HİÇ
  // BİLDİRMİYOR — öğretmen her gün için gerçek bilgisi olmadan "Var"
  // görünmesin diye BOŞ bırakabilsin istendi. Basit silme (delete
  // st.devamsizlik[tarih]) işe yaramaz çünkü otomatik varsayılan zaten "Var"
  // (bkz. stajTakipOtomatikDurum'un boş dönen hali) — bu yüzden AYRI bir
  // durum değeri olarak tutuluyor. "okulda"/"resmiTatil" gibi kapalı/elle
  // değiştirilemez DEĞİL — açılır listeden istenen an gerçek bir duruma
  // (Var/Yok vb.) çevrilebilir ("gerekirse yeniden elden gireriz").
  bilinmiyor: { kisa: "—", yazdir: "—", ad: "Bilinmiyor (işletmeden veri gelmiyor, gerektiğinde elle girilir)" },
  okulda: { kisa: "Okul", yazdir: "Okul", ad: "Okulda (işletme günü değil)" },
  resmiTatil: { kisa: "Tatil", yazdir: "Tatil", ad: "Resmi Tatil" }
};
// Önceden hücreye her tıklamada DEVAMSIZLIK_SIRASI boyunca sırayla
// ilerliyordu — istenen durum son sıradaysa 5 kez tıklamak gerekiyordu.
// Artık açılır listeden istenen durum doğrudan, tek seferde seçiliyor.
function stajTakipDevamsizlikDurumSec(ogrenciId, tarih, durum) {
  const st = S.stajdakiOgrenciler.find(x => x.id === ogrenciId);
  if (!st) return;
  if (!st.devamsizlik || typeof st.devamsizlik !== "object") st.devamsizlik = {};
  if (durum === "") delete st.devamsizlik[tarih];
  else st.devamsizlik[tarih] = durum;
  // Kullanıcı isteği (2026 Aralık): bir ayın verisi elle değiştiğinde o ay
  // için "Kontrol Edildi" işareti varsa otomatik kalkar — öğretmenin daha
  // önce kontrol ettiği veri artık değişmiş olabilir, yeniden kontrol
  // gerekir (bkz. toggleStajTakipDevamKontrol).
  const ayAnahtari = tarih.slice(0, 7);
  if (st.devamKontrol && st.devamKontrol[ayAnahtari]) delete st.devamKontrol[ayAnahtari];
  save(); renderMain();
}
// Devamsızlık'ta her öğrenci/ay için "sorumlu öğretmen bu ayın verisini
// gözden geçirdi mi" işareti — kullanıcı isteği: "öğretmen iyi kötü bir
// işlem yapsın, kontrol edilmeyenler sarı/belirgin kalsın." Devamsızlık
// VERİSİNDEN (Var/Yok) bağımsız, salt bir inceleme/onay işareti — hiçbir
// hesaplamayı (Toplam/Dönem Toplam) etkilemez.
function stajTakipDevamKontrolAnahtari(yil, ay) { return yil + "-" + String(ay).padStart(2, "0"); }
function stajTakipDevamKontrolEdildiMi(st, yil, ay) {
  return !!(st.devamKontrol && st.devamKontrol[stajTakipDevamKontrolAnahtari(yil, ay)]);
}
// Kullanıcı isteği (2026 Aralık): "Kontrol Edildi" artık hangi öğretmenin
// kontrol ettiğini de göstersin — "başkası da benim yerime attı diyebilir"
// riskine karşı. Elle öğretmen SEÇİLMEZ (kullanıcı bunu istemedi) — buton
// tıklandığında öğrencinin ZATEN kayıtlı sorumlu öğretmeni otomatik
// okunup adı+tarih damgalanır.
function stajTakipDevamKontrolBilgisi(st, yil, ay) {
  const kayit = st.devamKontrol && st.devamKontrol[stajTakipDevamKontrolAnahtari(yil, ay)];
  if (!kayit) return null;
  if (kayit === true) return { ogretmenAd: "", tarihMetni: "" };
  const tarihMetni = kayit.tarih ? new Date(kayit.tarih).toLocaleDateString("tr-TR") : "";
  return { ogretmenAd: kayit.ogretmenAd || "", tarihMetni };
}
function stajTakipDevamKontrolOnayla(ogrenciId, yil, ay) {
  const st = S.stajdakiOgrenciler.find(x => x.id === ogrenciId);
  if (!st) return;
  if (!st.sorumluOgretmenId) { alert("Bu öğrencinin sorumlu öğretmeni atanmamış.\nÖnce Staj Yerleştirme sekmesinden bu öğrenciye bir sorumlu öğretmen seçin."); return; }
  const ogretmen = teacherById(st.sorumluOgretmenId);
  if (!ogretmen) { alert("Bu öğrencinin sorumlu öğretmeni sistemde bulunamadı."); return; }
  if (!st.devamKontrol || typeof st.devamKontrol !== "object") st.devamKontrol = {};
  st.devamKontrol[stajTakipDevamKontrolAnahtari(yil, ay)] = { ogretmenId: ogretmen.id, ogretmenAd: ogretmen.name, tarih: new Date().toISOString() };
  save(); renderMain();
}
function stajTakipDevamKontrolGeriAl(ogrenciId, yil, ay) {
  const st = S.stajdakiOgrenciler.find(x => x.id === ogrenciId);
  if (!st || !st.devamKontrol) return;
  delete st.devamKontrol[stajTakipDevamKontrolAnahtari(yil, ay)];
  save(); renderMain();
}
function stajTakipDevamsizlikOzet(st, yil, ay) {
  const prefix = yil + "-" + String(ay).padStart(2, "0");
  let tamYok = 0, yarimYok = 0;
  Object.keys(st.devamsizlik || {}).forEach(tarih => {
    if (!tarih.startsWith(prefix)) return;
    const durum = st.devamsizlik[tarih];
    if (durum === "tamYok" || durum === "isletmesiz") tamYok++;
    else if (durum === "sabahYok" || durum === "ogledenSonraYok") yarimYok++;
  });
  return { tamYok, yarimYok };
}
// Aylık özetten farklı olarak TÜM dönemi (seçili aya bakmadan) toplar —
// resmi devamsızlık eşiği aya göre değil dönem/yıl geneline göre
// değerlendirilir. Yarım gün 0.5 tam gün sayılır.
function stajTakipDevamsizlikDonemToplam(st) {
  let tamYok = 0, yarimYok = 0;
  Object.values(st.devamsizlik || {}).forEach(durum => {
    if (durum === "tamYok" || durum === "isletmesiz") tamYok++;
    else if (durum === "sabahYok" || durum === "ogledenSonraYok") yarimYok++;
  });
  return { tamYok, yarimYok, esdeger: tamYok + yarimYok * 0.5 };
}
// Kullanıcı isteği (2026 Aralık): "X tam / Y yarım" iki satırlık gösterim
// yerine tek, sade bir "N gün" ifadesi (0.5'lik yarım günler Türkçe
// virgülle, ör. "2,5 gün") — hem günlük ızgaranın Toplam hücresinde hem
// Aylık Toplamlar'da kullanılıyor.
function stajGunSayisiMetni(esdeger) {
  const n = Math.round(esdeger * 2) / 2;
  const metin = Number.isInteger(n) ? String(n) : String(n).replace(".", ",");
  return metin + " gün";
}
function setStajDevamsizlikEsigi(value) {
  const n = parseFloat(String(value).replace(",", "."));
  S.stajDevamsizlikEsigi = Number.isFinite(n) && n > 0 ? n : null;
  save(); renderMain();
}
// Eşiği aşan öğrencileri hem bu ekranda hem Ana Sayfa'da işaretlemek için
// paylaşılan tek kaynak — eşik girilmemişse (null) kimse işaretlenmez.
function stajTakipDevamsizlikEsikAsanOgrenciler() {
  if (!S.stajDevamsizlikEsigi) return [];
  return S.stajdakiOgrenciler.filter(st => stajTakipDevamsizlikDonemToplam(st).esdeger >= S.stajDevamsizlikEsigi);
}
function viewStajTakipDevamsizlik() {
  const yil = stajTakipDevamYil, ay = stajTakipDevamAy;
  const gunSayisi = ayGunSayisi(yil, ay);
  const ayAdlari = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const aySecenekleri = ayAdlari.map((ad, i) => `<option value="${i + 1}" ${i + 1 === ay ? "selected" : ""}>${ad}</option>`).join("");
  const ogretmenSecenekleri = S.teachers.map(t => `<option value="${t.id}" ${t.id === stajTakipDevamOgretmenFiltre ? "selected" : ""}>${escHtml(t.name)}</option>`).join("");
  const sinifAdlari = [...new Set(S.stajdakiOgrenciler.map(st => st.sinif).filter(Boolean))].sort((a, b) => a.localeCompare(b, "tr"));
  if (stajTakipDevamSinifFiltre !== "ALL" && !sinifAdlari.includes(stajTakipDevamSinifFiltre)) stajTakipDevamSinifFiltre = "ALL";
  const sinifSecenekleri = sinifAdlari.map(s => `<option value="${escHtml(s)}" ${s === stajTakipDevamSinifFiltre ? "selected" : ""}>${escHtml(s)}</option>`).join("");
  // Kullanıcı isteği: liste artık Sınıf+Ad yerine İşletme'ye göre
  // sıralanıyor — aynı işletmedeki öğrenciler alt alta, karışık değil
  // (önceki sıralamada aynı sınıftaki öğrenciler farklı işletmelere
  // dağılmış olabildiğinden işletmeler satır satır birbirine karışıyordu).
  let liste = S.stajdakiOgrenciler.slice().sort((a, b) => (a.isletme || "").localeCompare(b.isletme || "", "tr") || (a.ad || "").localeCompare(b.ad || "", "tr"));
  if (stajTakipDevamOgretmenFiltre !== "ALL") liste = liste.filter(st => st.sorumluOgretmenId === stajTakipDevamOgretmenFiltre);
  if (stajTakipDevamSinifFiltre !== "ALL") liste = liste.filter(st => st.sinif === stajTakipDevamSinifFiltre);
  if (stajTakipDevamProgramFiltre !== "ALL") liste = liste.filter(st => (st.program === "MESEM" ? "MESEM" : "AMP") === stajTakipDevamProgramFiltre);
  const baslikParcalari = [
    stajTakipDevamSinifFiltre !== "ALL" ? `${escHtml(stajTakipDevamSinifFiltre)} sınıfı` : "",
    stajTakipDevamProgramFiltre !== "ALL" ? stajTakipDevamProgramFiltre : "",
    stajTakipDevamOgretmenFiltre !== "ALL" ? `${escHtml((teacherById(stajTakipDevamOgretmenFiltre) || {}).name || "")} öğretmenin öğrencileri` : ""
  ].filter(Boolean);
  const baslikAciklama = baslikParcalari.length ? ` — ${baslikParcalari.join(", ")}` : "";
  const headerGunler = Array.from({ length: gunSayisi }, (_, i) => i + 1)
    .map(g => `<th style="${haftaSonuMu(yil, ay, g) ? "background:var(--panel-2);color:var(--ink-soft);" : ""}min-width:36px;">${g}</th>`).join("");
  const colCount = 6 + gunSayisi;
  // Sınıf+Ad Soyad+İşletme+Sorumlu Öğretmen+gün sayısı kadar gün+Toplam+
  // Kontrol = değişken sayıda (28-31 gün) sütun. colgroup olmadan yazdırmada
  // tarayıcı her sütunü içeriğine göre genişletip tabloyu sayfa genişliğinin
  // (ör. A4 yatay) 2-3 katına çıkarıyordu — son günler ve en kritik sütunlar
  // sayfa kenarından kırpılıp tamamen kayboluyordu (denetimde bulundu,
  // gerçek PDF'te doğrulandı). Gün sayısı aya göre değiştiği için colgroup
  // JS'te dinamik üretiliyor. (2026 Aralık: "Dönem Toplam" sütunu kullanıcı
  // isteğiyle bu günlük ızgaradan kaldırıldı — bkz. aşağıdaki "Aylık
  // Toplamlar" görünümü; boşalan 8% gün sütunlarına eklendi.)
  const gunGenislik = (49 / gunSayisi).toFixed(3);
  const devamColgroup = `<colgroup><col style="width:5%"><col style="width:11%"><col style="width:11%"><col style="width:9%">${
    Array.from({ length: gunSayisi }, () => `<col style="width:${gunGenislik}%">`).join("")
  }<col style="width:7%"><col style="width:8%"></colgroup>`;
  // Bir öğrenci listesinden (zaten süzülmüş/İşletme'ye göre sıralanmış)
  // tam bir devamsızlık tablosu kartı üretir — tek seçili grup görünümüyle
  // (aşağıdaki "gruplanmış" görünüm) AYNI fonksiyonu paylaşır, kopya kod
  // yerine (bkz. Dönem Not Fişi'ndeki notFisiKarti ile aynı desen).
  const devamsizlikKarti = (liste, baslikEk, ekSinif) => {
    // Kullanıcı isteği (2026 Aralık, işletme geçmişi): bir öğrenci bu ay
    // içinde işletme değiştirdiyse (bkz. stajTakipIsletmeGecisiUygula),
    // TEK satır yerine HER işletme segmenti için AYRI bir satır basılır —
    // her satır SADECE kendi gün aralığındaki günleri gösterir/düzenlenebilir
    // kılar, aralığın dışındaki günler (başka bir segmente ait olduğu için)
    // kapalı/gri basılır. Hiç değiştirmemiş öğrenciler için bu zaten TEK
    // satır üretir (ayın TÜM günlerini kapsayan tek segment) — davranış
    // eskisiyle birebir aynı kalır.
    const satirlar = liste.flatMap(st => stajTakipAySegmentleri(st, yil, ay).map(aySeg => ({ st, aySeg })));
    satirlar.sort((a, b) => (a.aySeg.seg.isletme || "İşletmesiz").localeCompare(b.aySeg.seg.isletme || "İşletmesiz", "tr") || (a.st.ad || "").localeCompare(b.st.ad || "", "tr"));
    const rows = satirlar.length ? satirlar.map(({ st, aySeg }) => {
      const ogretmenAdi = st.sorumluOgretmenId ? ((teacherById(st.sorumluOgretmenId) || {}).name || "—") : "—";
      const { tamYok, yarimYok } = stajTakipDevamsizlikOzet(st, yil, ay);
      const donemToplam = stajTakipDevamsizlikDonemToplam(st);
      const esikAsildi = S.stajDevamsizlikEsigi && donemToplam.esdeger >= S.stajDevamsizlikEsigi;
      // Kullanıcı isteği (2026 Aralık): "Dönem Toplam" artık bu günlük
      // ızgarada ayrı bir sütun değil (bkz. "Aylık Toplamlar" görünümü) —
      // eşik aşıldı uyarısı kaybolmasın diye aynı ay'ın Toplam hücresine
      // bir rozet olarak taşındı.
      const gunler = Array.from({ length: gunSayisi }, (_, i) => i + 1).map(g => {
        // Bu gün, bu satırın işletme segmentinin DIŞINDAysa (öğrenci o gün
        // başka bir işletmede/aralıkta) — okulda/resmiTatil ile aynı
        // kapalı/gri hücre, ama ayrı bir başlıkla (karışmasın diye).
        if (g < aySeg.gunBas || g > aySeg.gunBit) {
          return `<td style="background:var(--panel-2);" title="Bu gün, bu işletme/aralık dönemine ait değil"></td>`;
        }
        const haftaSonu = haftaSonuMu(yil, ay, g);
        const tarih = stajTakipTarihAnahtari(yil, ay, g);
        const manuelDurum = (st.devamsizlik || {})[tarih];
        const otomatikMi = !manuelDurum;
        const durum = haftaSonu ? "resmiTatil" : (manuelDurum || stajTakipOtomatikDurum(st, yil, ay, g));
        // Kullanıcı isteği (2026 Aralık): öğrencinin zaten işletmede OLMADIĞI
        // günler (hafta sonu, resmi tatil, okul günü) tamamen KAPALI —
        // hiçbir metin, hiçbir tıklanabilir seçenek basılmıyor; ekranda da
        // yazdırmada da sadece GERÇEKTEN işletmede olması gereken günler
        // (Var/Yok/Sabah Yok/Öğleden Sonra Yok) görünür/düzenlenebilir
        // kalıyor — amaç hem ekranı hem çıktıyı sadeleştirip hızlı iş
        // yapılabilmesini sağlamak (kullanıcı bulgusu: "her şey birbirine
        // karışıyor"). Bu da demek oluyor ki bir gün artık BU ekrandan elle
        // "Okul"/"Tatil" olarak işaretlenemiyor — yanlış otomatik tespit
        // varsa düzeltme yeri Akademik Takvim (tatil haftaları) ya da
        // öğrencinin Gün Grubu alanı (Öğrenciler sekmesi).
        if (durum === "okulda" || durum === "resmiTatil") {
          const baslik = haftaSonu ? "Hafta Sonu" : (durum === "okulda" ? "Okulda (işletme günü değil)" : "Resmi Tatil");
          return `<td style="background:var(--panel-2);" title="${baslik}"></td>`;
        }
        const etiket = DEVAMSIZLIK_ETIKET[durum] || DEVAMSIZLIK_ETIKET[""];
        // "Var" artık kelime yerine onay tiki (✓) ile gösteriliyor — kullanıcı
        // isteği: işletmede olduğu her gün için "Var Var Var" yazısı çıktıda
        // göz kirliliği yapıyordu, kısa/belirgin bir onay işareti istendi.
        const renk = durum === "tamYok" || durum === "sabahYok" || durum === "ogledenSonraYok" || durum === "isletmesiz" ? "color:var(--warn);font-weight:600;"
          : durum === "bilinmiyor" ? "color:var(--ink-soft);font-weight:400;"
          : "color:var(--teal-ink);font-weight:700;";
        const baslik = otomatikMi && durum ? etiket.ad + " (otomatik — gün grubuna/takvime göre, elle değiştirilebilir)" : etiket.ad;
        // Önceden tıklandıkça sırayla ilerliyordu (istenen durum son sıradaysa
        // 5 kez tıklamak gerekiyordu) — artık açılır listeden istenen durum
        // doğrudan, tek seferde seçilebiliyor. "Okul"/"Tatil" seçenekleri
        // listeden kaldırıldı (yukarıdaki kapalı-hücre kuralıyla tutarlı —
        // artık sadece otomatik olarak belirleniyorlar, elle seçilemiyor).
        const secenekler = DEVAMSIZLIK_SIRASI.filter(d => d !== "okulda" && d !== "resmiTatil")
          .map(d => `<option value="${d}" ${d === durum ? "selected" : ""}>${DEVAMSIZLIK_ETIKET[d].kisa}</option>`).join("");
        // Native <select> oku (▾), varsayılan select{padding:6px 8px} kuralıyla
        // (app.css) birleşince bu kadar dar bir hücrede (36px) seçili etiketin
        // kendisine yer bırakmıyor, sadece ok görünüyordu (kullanıcı bulgusu) —
        // appearance:none + sıfıra yakın padding ile seçili kısa etiket (✓,
        // YOK vb.) artık ekranda da okunuyor, yazdırmada zaten
        // .print-only-inline kullanılıyor (bu select no-print).
        return `<td class="small" style="text-align:center;padding:1px;${renk}" title="${escHtml(baslik)}">
          <select class="no-print" style="width:100%;border:none;background:transparent;text-align:center;font-size:11px;padding:1px 0;-webkit-appearance:none;-moz-appearance:none;appearance:none;${otomatikMi ? 'font-style:italic;' : ''}${renk}" onchange="stajTakipDevamsizlikDurumSec('${st.id}','${tarih}',this.value)">${secenekler}</select>
          <span class="print-only-inline">${etiket.yazdir}</span>
        </td>`;
      }).join("");
      // Kullanıcı isteği (2026 Aralık): devamsızlık verisinden BAĞIMSIZ,
      // sorumlu öğretmenin "bu ayı gözden geçirdim" demesi için bir buton —
      // kontrol edilmemiş ayda buton SARI (dikkat çeksin), tıklanınca
      // kontrol edildi işaretlenir ve sarı kaybolur (tekrar tıklayınca geri
      // alınabilir). Herhangi bir gün elle değiştirilirse (bkz.
      // stajTakipDevamsizlikDurumSec) bu işaret otomatik kalkar — kontrol
      // edilmiş veri artık değişmiş olabilir, yeniden gözden geçirilmeli.
      // (2026 Aralık — ikinci güncelleme) Artık öğretmen SEÇİLMİYOR: buton
      // öğrencinin kayıtlı sorumlu öğretmenini otomatik okuyup adı+tarihi
      // damgalıyor — "başkası benim yerime attı" riskine karşı.
      const kontrolBilgi = stajTakipDevamKontrolBilgisi(st, yil, ay);
      const kontrolHucresi = kontrolBilgi
        ? `<td class="small" style="text-align:center;">
            <div class="no-print" style="line-height:1.3;">✓ ${escHtml(kontrolBilgi.ogretmenAd || "Kontrol Edildi")}${kontrolBilgi.tarihMetni ? `<br><span style="color:var(--ink-soft);font-size:9.5px;">${kontrolBilgi.tarihMetni}</span>` : ""}</div>
            <button class="btn no-print" style="padding:2px 6px;font-size:10px;white-space:nowrap;margin-top:2px;" onclick="stajTakipDevamKontrolGeriAl('${st.id}',${yil},${ay})" title="Kontrolü geri al">Geri Al</button>
            <span class="print-only-cell">✓ ${escHtml(kontrolBilgi.ogretmenAd || "")}</span>
          </td>`
        : `<td class="small" style="text-align:center;background:var(--pending-bg);">
            <button class="btn no-print" style="padding:2px 6px;font-size:10px;white-space:nowrap;color:var(--pending-ink);border-color:var(--pending-ink);" onclick="stajTakipDevamKontrolOnayla('${st.id}',${yil},${ay})" title="Bu öğrencinin sorumlu öğretmeni adına, bu ayı kontrol ettim olarak işaretle">Kontrol Edildi</button>
            <span class="print-only-cell" style="color:var(--pending-ink);">Bekliyor</span>
          </td>`;
      const buAyEsdeger = tamYok + yarimYok * 0.5;
      const toplamHucresi = esikAsildi
        ? `<span class="pill warn" title="Dönem eşiği aşıldı — tüm dönem toplamı: ${stajGunSayisiMetni(donemToplam.esdeger)} (ayrıntı için Aylık Toplamlar görünümüne bakın)">${stajGunSayisiMetni(buAyEsdeger)} ⚠</span>`
        : stajGunSayisiMetni(buAyEsdeger);
      const isletmeAdi = aySeg.seg.isletme || "İşletmesiz";
      return `<tr><td>${escHtml(st.sinif || "")}</td><td>${escHtml(st.ad)}</td><td class="staj-devam-isletme" title="${escHtml(isletmeAdi)}">${escHtml(isletmeAdi)}</td><td>${escHtml(ogretmenAdi)}</td>${gunler}<td class="small" style="text-align:center;">${toplamHucresi}</td>${kontrolHucresi}</tr>`;
    }).join("") : `<tr><td colspan="${colCount}" class="small">Önce Öğrenciler sekmesinden öğrenci ekleyin.</td></tr>`;
    // DİKKAT: bu kart KASITLI OLARAK .print-no-break AL MIYOR — Devamsızlık
    // tablosu bir sınıfta onlarca öğrenci/satır içerebilir, tek sayfadan
    // uzun olabilir. app.css'teki genel kural (table{page-break-inside:
    // auto} + tr{page-break-inside:avoid}) zaten satır bütünlüğünü koruyarak
    // tabloların sayfa sınırında doğal akmasını sağlıyor — kartın TAMAMINI
    // bölünmez kılmaya çalışmak (Not Fişi'ndeki KISA kartların aksine)
    // "neredeyse boş sayfa" hatasını geri getirir (bkz. app.css'teki aynı
    // uyarı, daha önce Norm Kadro/Devamsızlık için zaten yaşanmış).
    return `
    <div class="card${ekSinif}" style="overflow-x:auto;">
      ${belgeYazdirmaBasligi("Staj Devamsızlık Çizelgesi — " + ayAdlari[ay - 1] + " " + yil + baslikEk)}
      <table class="staj-devam-tablo">${devamColgroup}<thead><tr><th>Sınıf</th><th>Ad Soyad</th><th>İşletme</th><th>Sorumlu Öğretmen</th>${headerGunler}<th title="Bu ayın toplamı — tüm dönem toplamı için Aylık Toplamlar görünümüne bakın">Toplam</th><th>Kontrol</th></tr></thead>
      <tbody>${rows}</tbody></table>
      <p class="small" style="margin-top:8px;">✓: Tam Gün Var (işletmede) · Y: Tam Gün Yok (devamsızlık) · S: Sabah Yok (devamsızlık) · Ö: Öğleden Sonra Yok (devamsızlık) · İY: İşletmesiz (iki işletme arasında, devamsızlık) · —: Bilinmiyor (işletmeden veri gelmiyor, gerektiğinde elle girilir) · Boş/gri hücre: Okulda ya da Resmi Tatil/Hafta Sonu (işletme günü değil, otomatik belirlenir) ya da bu satırın işletme aralığına ait olmayan bir gün (öğrenci bu ay içinde işletme değiştirdiyse, bkz. Öğrenciler sekmesindeki "İşletme Değiştir")</p>
    </div>`;
  };
  // Kullanıcı isteği (2026 Aralık): Sınıf/Program süzgeçlerinden biri elle
  // seçiliyse (tek bir grup isteniyor demektir) TEK kart basılır. İkisi de
  // "Tümü" bırakılmışsa — yani kullanıcı "Yazdır"a tek seferde basıp HER
  // sınıfı/programı görmek istiyorsa — tek, karışık bir tabloya basmak
  // yerine MESEM önce, sonra her AMP sınıfı kendi ayrı sayfasında/kartında
  // (print-page-break ile) OTOMATİK bölünür — "aynı anda tabloda
  // yazdırılmasınlar" isteği. Her kart kendi içinde zaten İşletme'ye göre
  // sıralı (yukarıdaki genel sıralama korunuyor, filter sırayı bozmaz).
  const tekGrupSecili = stajTakipDevamSinifFiltre !== "ALL" || stajTakipDevamProgramFiltre !== "ALL";
  const kartFonksiyonu = stajTakipDevamAltGorunum === "aylik" ? renderStajTakipDevamAylikToplamlar : devamsizlikKarti;
  let gruplarHtml;
  if (tekGrupSecili) {
    gruplarHtml = kartFonksiyonu(liste, baslikAciklama, "");
  } else {
    const mesemListe = liste.filter(st => st.program === "MESEM");
    const ampListe = liste.filter(st => st.program !== "MESEM");
    const ampSiniflari = [...new Set(ampListe.map(st => st.sinif || "—"))].sort((a, b) => a.localeCompare(b, "tr"));
    const kartlar = [];
    if (mesemListe.length) kartlar.push({ liste: mesemListe, baslik: " — MESEM Öğrencileri" });
    ampSiniflari.forEach(sinif => kartlar.push({ liste: ampListe.filter(st => (st.sinif || "—") === sinif), baslik: ` — ${escHtml(sinif)} sınıfı` }));
    gruplarHtml = kartlar.length
      ? kartlar.map((k, i) => kartFonksiyonu(k.liste, k.baslik, i > 0 ? " print-page-break" : "")).join("")
      : kartFonksiyonu([], "", "");
  }
  return `
  <div class="card no-print">
    <h2>Devamsızlık</h2>
    <p class="small">Her gün <b>otomatik olarak doldurulur</b> — staj/işletme günlerinde ✓, okul günlerinde (Koordinatörlük'teki gün grubuna göre) ve hafta sonu/akademik takvimdeki tatil haftalarında (ör. ara tatil) hücre tamamen boş/kapalı kalır; hiçbir şeye tıklamanıza gerek yoktur. Öğrenci gelmediyse SADECE o günü açılır listeden <b>Tam Gün Yok / Sabah Yok / Öğleden Sonra Yok</b> olarak değiştirin — bu devamsızlık olarak kaydedilir ve Toplam'a yansır (italik yazı = otomatik dolan, düz yazı = sizin elle değiştirdiğiniz). Dönem (tüm ayların) toplamını ay ay görmek için aşağıdan <b>Aylık Toplamlar</b> görünümüne geçin. Liste İşletme'ye göre sıralanır (aynı işletmedeki öğrenciler alt alta). Sınıf/Program süzgeçleri "Tümü" bırakılırsa, yazdırırken MESEM ve her sınıf OTOMATİK olarak ayrı sayfalarda çıkar, karışmaz — tek bir grubu görmek isterseniz süzgeçlerden seçin. En sağdaki <b>Kontrol</b> sütunu, devamsızlık verisinden bağımsız — sorumlu öğretmenin "bu ayı gözden geçirdim" demesi için: kontrol edilmemiş öğrenciler SARI, dikkat çeksin diye; tıklayınca kontrol edildi işaretlenir ve sarı kaybolur. Bir gün elle değiştirilirse o öğrencinin kontrolü otomatik olarak yeniden "bekliyor" durumuna döner.</p>
    <div class="row no-print" style="gap:0;margin-bottom:10px;">
      <button class="btn ${stajTakipDevamAltGorunum === "gunluk" ? "primary" : ""}" style="border-radius:6px 0 0 6px;" onclick="setStajTakipDevamAltGorunum('gunluk')">Günlük Çizelge</button>
      <button class="btn ${stajTakipDevamAltGorunum === "aylik" ? "primary" : ""}" style="border-radius:0 6px 6px 0;" onclick="setStajTakipDevamAltGorunum('aylik')">Aylık Toplamlar</button>
    </div>
    <div class="row" style="flex-wrap:wrap;gap:10px;align-items:flex-end;">
      <div><label class="small">Ay</label><select onchange="setStajTakipDevamDonem(${yil}, this.value)">${aySecenekleri}</select></div>
      <div><label class="small">Yıl</label><input type="number" value="${yil}" style="width:90px" onchange="setStajTakipDevamDonem(this.value, ${ay})"></div>
      <div><label class="small">Sınıf</label><select onchange="setStajTakipDevamSinifFiltre(this.value)"><option value="ALL" ${stajTakipDevamSinifFiltre === "ALL" ? "selected" : ""}>Tüm Sınıflar</option>${sinifSecenekleri}</select></div>
      <div><label class="small">Program</label><select onchange="setStajTakipDevamProgramFiltre(this.value)"><option value="ALL" ${stajTakipDevamProgramFiltre === "ALL" ? "selected" : ""}>Tümü (AMP + MESEM)</option><option value="AMP" ${stajTakipDevamProgramFiltre === "AMP" ? "selected" : ""}>Sadece AMP</option><option value="MESEM" ${stajTakipDevamProgramFiltre === "MESEM" ? "selected" : ""}>Sadece MESEM</option></select></div>
      <div><label class="small">Sorumlu Öğretmen</label><select onchange="setStajTakipDevamOgretmenFiltre(this.value)"><option value="ALL" ${stajTakipDevamOgretmenFiltre === "ALL" ? "selected" : ""}>Tüm Öğretmenler</option>${ogretmenSecenekleri}</select></div>
      <div><label class="small" title="Dönem toplamında (yarım gün = 0.5) bu sayıya ulaşan/geçen öğrenci kırmızı işaretlenir ve Ana Sayfa'da uyarı verir. Boş bırakılırsa uyarı kapalı kalır.">Devamsızlık Uyarı Eşiği (tam gün)</label><input type="number" min="0" step="0.5" placeholder="kapalı" value="${S.stajDevamsizlikEsigi || ''}" style="width:110px" onchange="setStajDevamsizlikEsigi(this.value)"></div>
    </div>
    <div class="row no-print" style="flex-wrap:wrap;gap:10px;align-items:flex-end;margin-top:10px;padding-top:10px;border-top:1px solid var(--line);">
      <div>
        <label class="small" title="Devamsızlık bilgisini okula hiç bildirmeyen işletmeler için (ör. TKİ) — o işletmedeki öğrencilerin seçili aydaki işletme günlerini tek seferde 'Bilinmiyor' yapar.">İşletmeden Veri Gelmiyorsa</label>
        <select onchange="setStajTakipDevamIsletmeTemizleSecimi(this.value)">
          <option value="">— işletme seç —</option>
          ${S.isletmeler.map(i => `<option value="${escHtml(i.name)}" ${i.name === stajTakipDevamIsletmeTemizleSecimi ? "selected" : ""}>${escHtml(i.name)}</option>`).join("")}
        </select>
      </div>
      <div><button class="btn" onclick="stajTakipIsletmeDevamsizlikBilinmiyorYap()" title="Seçili işletmedeki öğrencilerin bu ayki işletme günlerini 'Bilinmiyor' yapar">Bu Ayı "Bilinmiyor" Yap</button></div>
    </div>
    ${belgeAracCubugu("Devamsızlık - " + ayAdlari[ay - 1] + " " + yil, true)}
  </div>
  <div class="print-area">
    ${gruplarHtml}
  </div>`;
}

/* ---- Stajda Olan Öğrenciler: Dönem Not Fişi ----
   Gönderilen gerçek "İşletmelerde Meslek Eğitimi Gören Öğrencilere Ait
   Dönem Not Fişi" (Mesleki ve Teknik Eğitim Yönetmeliği Madde 82) örneğinden
   — işletme bazında, dönem bazında 6 alt puan: Temrin/İş-Hizmet/Proje/Deney
   (işletme doldurur), Telafi Eğitim Puanı/Beceri Yarışması Puanı (okul
   doldurur, (*) işaretli) — ortalaması otomatik hesaplanır. */
let activeStajNotFisiDonem = "1";
let activeStajNotFisiIsletme = "ALL";
// Program: AMP/MESEM öğrencileri aynı işletmede karışık olabiliyor, ayrı
// çıktı almak için süzülebiliyor. Öğretmen: sorumlu öğretmen imzalatıp
// getirdiği için müdür yardımcıları dosyaları öğretmen bazında ayırıyor —
// o öğretmenin öğrencileri tek çıktıda, diğerleri hariç (kullanıcı isteği).
let activeStajNotFisiProgram = "ALL";
let activeStajNotFisiOgretmen = "ALL";
function setStajNotFisiDonem(d) { activeStajNotFisiDonem = d; renderMain(); }
function setStajNotFisiIsletme(v) { activeStajNotFisiIsletme = v; renderMain(); }
function setStajNotFisiProgram(v) { activeStajNotFisiProgram = v; renderMain(); }
function setStajNotFisiOgretmen(v) { activeStajNotFisiOgretmen = v; renderMain(); }
function stajNotFisiBosAlan() {
  return { temrin1: "", temrin2: "", isHizmet1: "", isHizmet2: "", proje: "", deney: "", telafiPuani: "", telafiYok: false, beceriYarismasiPuani: "", beceriYok: false };
}
function updateStajTakipNotFisiAlan(ogrenciId, donem, alan, value) {
  const st = S.stajdakiOgrenciler.find(x => x.id === ogrenciId);
  if (!st) return;
  if (!st.notFisi) st.notFisi = {};
  if (!st.notFisi[donem]) st.notFisi[donem] = stajNotFisiBosAlan();
  st.notFisi[donem][alan] = value.trim();
  save(); renderMain();
}
// (2026 Aralık, kullanıcı isteği) Telafi Eğitim Puanı ve Beceri Yarışması
// Puanı bazı öğrencilere hiç verilmiyor olabilir — boş kutu bırakmak
// "unutuldu" izlenimi veriyordu. Bu işaret çıktıda boş kutu yerine "X"
// bastırıyor; alttaki stajNotFisiOrtalama zaten bu iki alanı hiç
// hesaba katmadığı için (bkz. aşağıda) işaretli olsun olmasın ortalamayı
// etkilemiyor.
function toggleStajTakipNotFisiYok(ogrenciId, donem, yokAlan) {
  const st = S.stajdakiOgrenciler.find(x => x.id === ogrenciId);
  if (!st) return;
  if (!st.notFisi) st.notFisi = {};
  if (!st.notFisi[donem]) st.notFisi[donem] = stajNotFisiBosAlan();
  st.notFisi[donem][yokAlan] = !st.notFisi[donem][yokAlan];
  save(); renderMain();
}
// Resmi "Dönem Not Fişi" dört kategori üzerinden ortalama alır: Temrin,
// İş-Hizmet, Proje, Deney (bkz. Kalfalık/Ustalık-Beceri Sınavı'ndaki
// snDonemOrt ile AYNI yöntem, aynı resmi formül). Temrin ve İş-Hizmet'in
// her biri kendi İKİ ölçümünün ortalaması, sonra dört kategori eşit
// ağırlıkla ortalanıyor — düz 8 değeri birlikte ortalamak (eski hata)
// Temrin+İş-Hizmet'e fiilen 2 kat ağırlık verirdi. Telafi Eğitim Puanı
// ve Beceri Yarışması Puanı kasıtlı olarak bu hesaba HİÇ KATILMIYOR
// (okul tarafından her öğrenciye verilmeyebilen, ayrı/opsiyonel puanlar).
function stajNotFisiOrtalama(notFisiDonem) {
  const nf = notFisiDonem || {};
  const sayi = v => { const n = parseFloat(v); return v === "" || v === null || v === undefined || isNaN(n) ? null : n; };
  const ortalamaDegeri = vals => {
    const nums = vals.filter(v => v !== null);
    return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : null;
  };
  const temrin = ortalamaDegeri([sayi(nf.temrin1), sayi(nf.temrin2)]);
  const isHizmet = ortalamaDegeri([sayi(nf.isHizmet1), sayi(nf.isHizmet2)]);
  const proje = sayi(nf.proje);
  const deney = sayi(nf.deney);
  const kategoriler = [temrin, isHizmet, proje, deney].filter(v => v !== null);
  if (!kategoriler.length) return null;
  return kategoriler.reduce((a, b) => a + b, 0) / kategoriler.length;
}
function viewStajTakipNotFisi() {
  const donem = activeStajNotFisiDonem;
  const k = S.kurumBilgileri;
  const ogretimYili = S.akademikTakvim ? S.akademikTakvim.ogretimYili : "";
  const isletmeAdlari = [...new Set(S.stajdakiOgrenciler.map(st => st.isletme).filter(Boolean))].sort((a, b) => a.localeCompare(b, "tr"));
  if (activeStajNotFisiIsletme !== "ALL" && activeStajNotFisiIsletme !== "BLANK" && activeStajNotFisiIsletme !== "BLANK_NOALAN" && !isletmeAdlari.includes(activeStajNotFisiIsletme)) activeStajNotFisiIsletme = "ALL";
  const gosterilecekIsletmeler = activeStajNotFisiIsletme === "ALL" ? isletmeAdlari : [activeStajNotFisiIsletme];
  // Bu 6 alan (Temrin/İş-Hizmet/Proje/Deney işletme, Telafi/Beceri okul
  // tarafından) kağıt çıktıda İŞLETMEYE/OKULA GÖNDERİLİP ELLE DOLDURULACAK
  // boş kutular — henüz girilmemişse "—" basmak "bilerek boş bırakıldı/
  // ilgisi yok" izlenimi veriyordu, oysa "buraya yaz" demek gerekiyordu
  // (kullanıcı bulgusu). Hesaplanan Ortalama sütunları (ortGosterim/
  // ortYazi, aşağıda) da AYNI sebepten artık "—" basmıyor, boş kalıyor —
  // notlar girildikçe ortalama kendiliğinden görünecek, baştan sütun
  // boyunca alt alta dizilen "—" işaretleri kesik çizgi gibi görünüp göz
  // kirliliği yapıyordu (kullanıcı bulgusu, 2026 Aralık).
  const alanInput = (st, field, label) => {
    const nf = (st.notFisi && st.notFisi[donem]) || {};
    return `<td class="no-print"><input type="number" min="0" max="100" style="width:50px;text-align:center;" value="${escHtml(nf[field] || '')}" title="${label}" onchange="updateStajTakipNotFisiAlan('${st.id}','${donem}','${field}',this.value)"></td><td class="print-only-cell" style="text-align:center;">${escHtml(nf[field] || '')}</td>`;
  };
  // Telafi Eğitim Puanı/Beceri Yarışması Puanı: bazı öğrencilere hiç
  // verilmiyor — "Yok" işaretlenirse çıktıda boş kutu yerine kalın "X"
  // basılır (ortalamayı zaten etkilemiyor, bkz. stajNotFisiOrtalama).
  const yokAlanInput = (st, field, yokField, label) => {
    const nf = (st.notFisi && st.notFisi[donem]) || {};
    const yok = !!nf[yokField];
    return `<td class="no-print" style="text-align:center;">
        <input type="number" min="0" max="100" style="width:50px;text-align:center;" ${yok ? "disabled" : ""} value="${escHtml(nf[field] || '')}" title="${label}" onchange="updateStajTakipNotFisiAlan('${st.id}','${donem}','${field}',this.value)">
        <label class="small" style="display:block;margin-top:2px;white-space:nowrap;cursor:pointer;"><input type="checkbox" ${yok ? "checked" : ""} onchange="toggleStajTakipNotFisiYok('${st.id}','${donem}','${yokField}')"> Yok</label>
      </td>
      <td class="print-only-cell" style="text-align:center;${yok ? "font-weight:700;" : ""}">${yok ? "X" : escHtml(nf[field] || '')}</td>`;
  };
  // Ortak kart gövdesi (başlık + meta tablo + not tablosu + imza sirküsü) —
  // gerçek işletme kartları ile aşağıdaki iki "Boş" şablon AYNI yapıyı
  // kullanır, farkları işletme adı/satırlar ve (alanGoster=false ise) Alan
  // bilgisinin hiç basılmaması.
  const notFisiKarti = (isletmeAdiGoster, rowsHtml, ekSinif, alanGoster, dalEtiket) => `
    <div class="card${ekSinif} print-no-break" style="overflow-x:auto;margin-bottom:14px;">
      ${belgeYazdirmaBasligi("Dönem Not Fişi — " + donem + ". Dönem", alanGoster)}
      <p style="text-align:center;font-weight:700;margin:0 0 6px 0;">İŞLETMELERDE MESLEK EĞİTİMİ GÖREN ÖĞRENCİLERE AİT DÖNEM NOT FİŞİ</p>
      <table style="margin-bottom:10px;"><tr><td><b>Okul/Kurumun Adı</b></td><td>${alanGoster === false ? escHtml(k.okulAdi) : escHtml(k.okulAdi) + " / " + escHtml(k.alanAdi)}</td><td><b>Öğretim Yılı</b></td><td>${escHtml(ogretimYili)}</td><td><b>Dönemi</b></td><td>${donem}. Dönem</td></tr>
      <tr><td><b>İşletmenin Adı</b></td><td colspan="${dalEtiket ? 3 : 5}">${isletmeAdiGoster}</td>${dalEtiket ? `<td><b>Dal</b></td><td colspan="2">${escHtml(dalEtiket)}</td>` : ""}</tr></table>
      <table style="table-layout:fixed;"><colgroup>
        <col style="width:5%"><col style="width:19%"><col style="width:6%">
        <col style="width:6%"><col style="width:6%"><col style="width:6%"><col style="width:6%">
        <col style="width:6%"><col style="width:6%">
        <col style="width:9%"><col style="width:9%">
        <col style="width:8%"><col style="width:8%">
      </colgroup>
      <thead>
        <tr>
          <th rowspan="2">No</th><th rowspan="2">Adı Soyadı</th><th rowspan="2">Dal</th>
          <th colspan="2" style="text-align:center;">Temrin</th><th colspan="2" style="text-align:center;">İş-Hizmet</th>
          <th rowspan="2">Proje</th><th rowspan="2">Deney</th>
          <th rowspan="2">Telafi Eğt. P. (*)</th><th rowspan="2">Beceri Yarş. P. (*)</th>
          <th rowspan="2">Ortalama<br>(Rakam)</th><th rowspan="2">Ortalama<br>(Yazı)</th>
        </tr>
        <tr><th style="text-align:center;">1. Not</th><th style="text-align:center;">2. Not</th><th style="text-align:center;">1. Not</th><th style="text-align:center;">2. Not</th></tr>
      </thead>
      <tbody>${rowsHtml}</tbody></table>
      <table class="small" style="width:100%;border:none;margin-top:26px;"><colgroup><col style="width:25%"><col style="width:25%"><col style="width:25%"><col style="width:25%"></colgroup><tr>
        <td style="border:none;padding-top:34px;">Usta Öğretici / Eğitici Personel<br><br>İmza</td>
        <td style="border:none;padding-top:34px;">İşletme Yetkilisi<br><br>İmza</td>
        <td style="border:none;padding-top:34px;">${alanGoster === false ? "İlgili Alan Şefi" : escHtml(k.alanSefiUnvani || "Koor. Müdür Yardımcısı")}<br><br>İmza</td>
        <td style="border:none;padding-top:34px;">Okul/Kurum Müdürü<br><br>İmza</td>
      </tr></table>
    </div>`;
  // "Boş" şablonlar seçili: gerçek öğrenci/işletme verisi hiç okunmaz —
  // elle doldurulmak üzere 6 tamamen boş satırlı, tek kartlık bir şablon
  // basılır (kullanıcı isteği: bazı işletmeler için önceden kayıtlı öğrenci
  // yokken bile boş bir Dönem Not Fişi çıktısı elde edebilsin). İki ayrı
  // seçenek var: kendi Alan'ımızın başlığıyla ("BLANK") ya da — bazı
  // işletmeler hem bizim Alan'ımızdan hem BAŞKA alanlardan öğrenci alıyor,
  // bu yüzden yanlış/eksik alan bilgisi basılmasın diye — Alan hiç
  // belirtilmeden ("BLANK_NOALAN", kullanıcı isteği 2026 Aralık).
  const bosSatirlarHtml = Array.from({ length: 6 }).map(() =>
    `<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>`
  ).join("");
  // Program (AMP/MESEM) ve sorumlu Öğretmen süzgeçleri — işletme bazında
  // gruplamadan ÖNCE tüm öğrenci listesine uygulanır, her işletme kartı
  // sonra sadece kendi işletmesindeki (zaten süzülmüş) öğrencileri gösterir.
  // Kullanıcı isteği: aynı işletmede AMP/MESEM karışık olabiliyor (ayrı
  // çıktı istendi) ve öğretmenler kendi öğrencisini imzalatıp getirdiği
  // için müdür yardımcıları dosyaları öğretmen bazında ayırabiliyor.
  let notFisiBaseOgrenciler = S.stajdakiOgrenciler;
  if (activeStajNotFisiProgram !== "ALL") notFisiBaseOgrenciler = notFisiBaseOgrenciler.filter(st => (st.program === "MESEM" ? "MESEM" : "AMP") === activeStajNotFisiProgram);
  if (activeStajNotFisiOgretmen !== "ALL") notFisiBaseOgrenciler = notFisiBaseOgrenciler.filter(st => st.sorumluOgretmenId === activeStajNotFisiOgretmen);
  // İşletme bazında gruplamadan sonra, AYNI işletmede Dal'ı FARKLI öğrenciler
  // varsa (ör. aynı işletme hem Makine Bakım Onarım hem Bilgisayarlı Makine
  // İmalatı dalından öğrenci alıyorsa) bunlar da birbirine karışmadan AYRI
  // kartlarda/sayfalarda basılsın isteniyor (kullanıcı isteği, 2026 Aralık)
  // — işletme içinde ayrıca Dal'a göre alt-gruplanıyor, ilk karşılaşılan
  // sırayla (rastgele/alfabetik değil). Tek dallı bir işletmede tek kart
  // çıkar, davranış öncekiyle birebir aynı kalır.
  // Kullanıcı isteği: Öğretmen (ya da Program) süzgeci seçiliyken "hangi
  // öğretmenin hangi işletmeye gittiğini" kullanıcı bilmek zorunda kalmasın
  // — İşletme "Tüm İşletmeler" bırakıldığında sistem, süzgece hiç uyan
  // öğrencisi olmayan işletmeleri (düzinelerce ilgisiz boş sayfa yerine)
  // OTOMATİK atlasın, sadece süzgece uyan işletmeler basılsın. Kullanıcı
  // BİR işletmeyi elle seçtiyse (İşletme "Tüm İşletmeler" değilse) bu
  // atlama uygulanmaz — o zaman seçimi netleştiren "öğrenci yok" mesajı
  // daha faydalı.
  const filtreAktif = activeStajNotFisiProgram !== "ALL" || activeStajNotFisiOgretmen !== "ALL";
  const otomatikAtla = filtreAktif && activeStajNotFisiIsletme === "ALL";
  const kartGruplari = gosterilecekIsletmeler.flatMap(isletmeAdi => {
    const ogrenciler = notFisiBaseOgrenciler.filter(st => st.isletme === isletmeAdi);
    if (!ogrenciler.length) return otomatikAtla ? [] : [{ isletmeAdi, dal: null, ogrenciler: [] }];
    const dalSirasi = [];
    const dalMap = {};
    ogrenciler.forEach(st => {
      const dalKey = st.dal || "—";
      if (!dalMap[dalKey]) { dalMap[dalKey] = []; dalSirasi.push(dalKey); }
      dalMap[dalKey].push(st);
    });
    // Tek dallı işletmede Dal bilgisini kart başlığında ayrıca göstermeye
    // gerek yok (zaten tablodaki Dal sütununda var) — sadece gerçekten
    // birden fazla dal karışıksa gösteriliyor.
    const tekDal = dalSirasi.length <= 1;
    return dalSirasi.map(dalKey => ({ isletmeAdi, dal: tekDal ? null : dalKey, ogrenciler: dalMap[dalKey] }));
  });
  const gruplar = activeStajNotFisiIsletme === "BLANK" ? notFisiKarti("&nbsp;", bosSatirlarHtml, "", true)
    : activeStajNotFisiIsletme === "BLANK_NOALAN" ? notFisiKarti("&nbsp;", bosSatirlarHtml, "", false)
    : (kartGruplari.length ? kartGruplari.map((grup, i) => {
        const rows = grup.ogrenciler.map(st => {
          const ort = stajNotFisiOrtalama(st.notFisi && st.notFisi[donem]);
          const ortGosterim = ort === null ? "" : ort.toFixed(1);
          const ortYazi = ort === null ? "" : sayiYaziIleTr(Math.round(ort));
          return `<tr>
            <td>${escHtml(st.okulNo || '')}</td><td>${escHtml(st.ad)}</td><td>${escHtml(st.dal || '')}</td>
            ${alanInput(st, "temrin1", "Temrin 1")}
            ${alanInput(st, "temrin2", "Temrin 2")}
            ${alanInput(st, "isHizmet1", "İş-Hizmet 1")}
            ${alanInput(st, "isHizmet2", "İş-Hizmet 2")}
            ${alanInput(st, "proje", "Proje")}
            ${alanInput(st, "deney", "Deney")}
            ${yokAlanInput(st, "telafiPuani", "telafiYok", "Telafi Eğitim Puanı (*)")}
            ${yokAlanInput(st, "beceriYarismasiPuani", "beceriYok", "Beceri Yarışması Puanı (*)")}
            <td style="text-align:center;font-weight:600;">${ortGosterim}</td><td class="small">${ortYazi}</td>
          </tr>`;
        }).join("") || `<tr><td colspan="13" class="small">${activeStajNotFisiProgram !== "ALL" || activeStajNotFisiOgretmen !== "ALL" ? "Bu işletmede, seçilen süzgeçlere uyan öğrenci yok." : "Bu işletmede öğrenci yok."}</td></tr>`;
        // Kullanıcı isteği: her işletmenin (ve işletme içinde her Dal
        // grubunun) Dönem Not Fişi KENDİ sayfasında, karışık/iç içe değil
        // ayrı ayrı çıksın — bir önceki kartın sayfanın neresinde bitmiş
        // olursa olsun (ör. 2 öğrencilik kısa bir grup bile tek başına bir
        // sayfa kaplar), ilk kart hariç her kartın önüne zorla sayfa sonu
        // (.print-page-break) konuyor.
        const dalEtiket = grup.dal ? (DAL_LABELS[grup.dal] || grup.dal) : null;
        return notFisiKarti(escHtml(grup.isletmeAdi), rows, i > 0 ? ' print-page-break' : '', true, dalEtiket);
      }).join("") : `<div class="card small" style="text-align:center;padding:20px;">${filtreAktif ? "Seçilen Program/Öğretmen süzgecine uyan, işletmesi atanmış öğrenci bulunamadı." : "Henüz öğrenciye işletme ataması yapılmadı — Öğrenciler sekmesinden atayın."}</div>`);
  return `
  <div class="card no-print">
    <h2>Dönem Not Fişi</h2>
    <p class="small">Her işletme için, Mesleki ve Teknik Eğitim Yönetmeliği Madde 82 uyarınca dönem sonunda işletmeden alınan not fişini buraya işleyin: Temrin/İş-Hizmet'in (her biri 2 ayrı ölçüm) ve Proje/Deney'in işletme, Telafi Eğitim Puanı/Beceri Yarışması Puanı (*)'nın ise okul tarafından doldurulması gerekir — ortalama otomatik hesaplanır (Telafi/Beceri ortalamaya katılmaz). Bu iki puanı bir öğrenciye vermiyorsanız kutunun altındaki "Yok" işaretini kullanın — çıktıda boş kutu yerine "X" basılır. Program ve Öğretmen süzgeçleriyle AMP/MESEM öğrencilerini ya da tek bir öğretmenin öğrencilerini ayrı ayrı çıktı alabilirsiniz (Program, Öğrenciler sekmesinden atanır) — İşletme "Tüm İşletmeler" bırakılırsa, seçtiğiniz öğretmenin/programın öğrencisi olmayan işletmeler otomatik atlanır, hangi öğretmenin hangi işletmeye gittiğini siz seçmek zorunda kalmazsınız.</p>
    <div class="row" style="flex-wrap:wrap;gap:10px;align-items:flex-end;">
      <div><label class="small">Dönem</label><select onchange="setStajNotFisiDonem(this.value)"><option value="1" ${donem === "1" ? "selected" : ""}>1. Dönem</option><option value="2" ${donem === "2" ? "selected" : ""}>2. Dönem</option></select></div>
      <div><label class="small">İşletme</label><select onchange="setStajNotFisiIsletme(this.value)"><option value="ALL" ${activeStajNotFisiIsletme === "ALL" ? "selected" : ""}>Tüm İşletmeler</option>${isletmeAdlari.map(ad => `<option value="${escHtml(ad)}" ${ad === activeStajNotFisiIsletme ? "selected" : ""}>${escHtml(ad)}</option>`).join("")}<option value="BLANK" ${activeStajNotFisiIsletme === "BLANK" ? "selected" : ""}>Boş (Yazdırılabilir Şablon)</option><option value="BLANK_NOALAN" ${activeStajNotFisiIsletme === "BLANK_NOALAN" ? "selected" : ""}>Boş (Alan Belirtilmeden)</option></select></div>
      <div><label class="small">Program</label><select onchange="setStajNotFisiProgram(this.value)"><option value="ALL" ${activeStajNotFisiProgram === "ALL" ? "selected" : ""}>Tümü (AMP + MESEM)</option><option value="AMP" ${activeStajNotFisiProgram === "AMP" ? "selected" : ""}>Sadece AMP</option><option value="MESEM" ${activeStajNotFisiProgram === "MESEM" ? "selected" : ""}>Sadece MESEM</option></select></div>
      <div><label class="small">Öğretmen</label><select onchange="setStajNotFisiOgretmen(this.value)"><option value="ALL" ${activeStajNotFisiOgretmen === "ALL" ? "selected" : ""}>Tüm Öğretmenler</option>${S.teachers.map(t => `<option value="${t.id}" ${t.id === activeStajNotFisiOgretmen ? "selected" : ""}>${escHtml(t.name)}</option>`).join("")}</select></div>
    </div>
    ${belgeAracCubugu("Dönem Not Fişi - " + donem + ". Dönem", true)}
  </div>
  <div class="print-area">
    ${gruplar}
  </div>`;
}
function esSinifDegisti() {
  const sinif = document.getElementById("es-sinif").value;
  const dalSel = document.getElementById("es-dal");
  const kod = dalForSinif(sinif);
  if (kod && Array.from(dalSel.options).some(o => o.value === kod)) dalSel.value = kod;
}
function addStudent() {
  const sinif = document.getElementById("ns-sinif").value.trim();
  const okulNo = document.getElementById("ns-okulno").value.trim();
  const ad = document.getElementById("ns-ad").value.trim();
  const dal = document.getElementById("ns-dal").value.trim();
  const isletme = document.getElementById("ns-isletme").value;
  if (!ad) { alert("Öğrenci adı girin."); return; }
  S.students.push({ id: uid("st"), sinif, okulNo, ad, dal, isletme });
  save(); renderMain();
}
function deleteStudent(id) {
  if (!confirm("Bu öğrenciyi listeden silmek istiyor musunuz?")) return;
  S.students = S.students.filter(s => s.id !== id);
  save(); renderMain();
}
function deleteStajSinifi(sinif) {
  const sayisi = S.students.filter(s => (s.sinif || "—") === sinif).length;
  if (!confirm(`"${sinif}" sınıfındaki ${sayisi} öğrenci Staj Yerleştirme listesinden topluca silinsin mi? Bu işlem geri alınamaz.`)) return;
  S.students = S.students.filter(s => (s.sinif || "—") !== sinif);
  save(); renderMain();
}
function editStudent(id) {
  const st = S.students.find(s => s.id === id);
  if (!st) return;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>Öğrenciyi Düzenle</h3>
        <label class="small">Sınıf</label>
        <select id="es-sinif" style="width:100%" onchange="esSinifDegisti()">
          <option value="">— seçin —</option>
          ${sinifSecenekleriHtmlGuvenli(st.sinif)}
        </select>
        <label class="small">Okul No</label><input type="text" id="es-okulno" value="${escHtml(st.okulNo || '')}" style="width:100%">
        <label class="small">Ad Soyad</label><input type="text" id="es-ad" value="${escHtml(st.ad || '')}" style="width:100%">
        <label class="small">Dal</label>
        <select id="es-dal" style="width:100%">
          <option value="">— —</option>
          ${havuzDalSecenekleri().map(d => `<option value="${d.value}" ${st.dal === d.value ? "selected" : ""}>${escHtml(d.label)}</option>`).join("")}
        </select>
        <p class="small">Not ortalaması "Not Ortalamaları", tercihleri "Tercihler" sekmesinden girilir.</p>
        <div class="row">
          <button class="btn primary" onclick="saveStudentEdit('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveStudentEdit(id) {
  const st = S.students.find(s => s.id === id);
  if (!st) return;
  const ad = document.getElementById("es-ad").value.trim();
  if (!ad) { alert("Ad soyad girin."); return; }
  st.sinif = document.getElementById("es-sinif").value.trim();
  st.okulNo = document.getElementById("es-okulno").value.trim();
  st.ad = ad;
  st.dal = document.getElementById("es-dal").value.trim();
  save(); closeModal(); renderMain();
}
function setStudentIsletme(id, isletme) {
  const st = S.students.find(s => s.id === id);
  if (st) { st.isletme = isletme; st.yerlestirmeSirasi = ""; }
  save(); renderMain();
}
function updateStudentAlan(id, field, value) {
  const st = S.students.find(s => s.id === id);
  if (st) st[field] = value.trim();
  save();
}
/* Tercihler/istemediği işletmeler artık elle yazılmıyor — S.isletmeler'den
   seçilen, "virgülle ayrılmış isim listesi" olarak aynı eski formatta
   saklanan bir çip listesi. Format aynı kaldığı için stajOtomatikYerlestir()
   içindeki split(",")+trIcerir() eşleştirmesine dokunmaya gerek kalmadı. */
function ogrenciTercihListesi(st, field) { return (st[field] || "").split(",").map(s => s.trim()).filter(Boolean); }
function ogrenciTercihYaz(st, field, liste) { st[field] = liste.join(", "); save(); renderMain(); }
function ogrenciTercihEkle(id, field, isletmeAdi) {
  if (!isletmeAdi) return;
  const st = S.students.find(s => s.id === id);
  if (!st) return;
  const liste = ogrenciTercihListesi(st, field);
  if (!liste.includes(isletmeAdi)) liste.push(isletmeAdi);
  ogrenciTercihYaz(st, field, liste);
}
function ogrenciTercihSirasiDegistir(id, field, index, yon) {
  const st = S.students.find(s => s.id === id);
  if (!st) return;
  const liste = ogrenciTercihListesi(st, field);
  const hedef = index + yon;
  if (hedef < 0 || hedef >= liste.length) return;
  const tmp = liste[index]; liste[index] = liste[hedef]; liste[hedef] = tmp;
  ogrenciTercihYaz(st, field, liste);
}
function ogrenciTercihKaldir(id, field, index) {
  const st = S.students.find(s => s.id === id);
  if (!st) return;
  const liste = ogrenciTercihListesi(st, field);
  liste.splice(index, 1);
  ogrenciTercihYaz(st, field, liste);
}
function tercihHucresiHtml(st, field, siraliMi) {
  const liste = ogrenciTercihListesi(st, field);
  const kalanlar = S.isletmeler.map(i => i.name).filter(ad => !liste.includes(ad));
  const chipler = liste.map((ad, i) => `
    <div style="display:flex;align-items:center;gap:4px;background:var(--panel-2);border-radius:6px;padding:2px 5px;margin-bottom:3px;font-size:11.5px;">
      ${siraliMi ? `<b>${i + 1}.</b>` : ""}
      <span style="flex:1;">${escHtml(ad)}</span>
      ${siraliMi ? `
        <span onclick="ogrenciTercihSirasiDegistir('${st.id}','${field}',${i},-1)" style="cursor:pointer;" title="Yukarı taşı">▲</span>
        <span onclick="ogrenciTercihSirasiDegistir('${st.id}','${field}',${i},1)" style="cursor:pointer;" title="Aşağı taşı">▼</span>` : ""}
      <span onclick="ogrenciTercihKaldir('${st.id}','${field}',${i})" style="cursor:pointer;color:var(--warn);" title="Kaldır">✕</span>
    </div>`).join("");
  const ekleDropdown = kalanlar.length
    ? `<select class="no-print" onchange="if(this.value){ogrenciTercihEkle('${st.id}','${field}',this.value);this.value='';}" style="width:100%;font-size:11px;">
        <option value="">+ İşletme ekle…</option>
        ${kalanlar.map(ad => `<option value="${escHtml(ad)}">${escHtml(ad)}</option>`).join("")}
      </select>`
    : (S.isletmeler.length ? `<span class="small no-print">Tüm işletmeler eklendi</span>` : `<span class="small no-print">Önce Koordinatörlük'ten işletme ekleyin</span>`);
  return `<div class="no-print" style="min-width:170px;">${chipler}${ekleDropdown}</div><span class="print-only-inline">${escHtml(liste.join(", ") || "—")}</span>`;
}
function setIsletmeKontenjan(isletmeId, dal, value) {
  const isl = isletmeById(isletmeId);
  if (!isl) return;
  if (!isl.kontenjanlar) isl.kontenjanlar = {};
  isl.kontenjanlar[dal] = value.trim();
  save();
}
function yerlestirmeSirasiPill(sira) {
  const cls = sira === "Zorunlu Atama" ? "warn" : sira === "Otomatik" ? "info" : "ok";
  return `<span class="pill ${cls}">${escHtml(sira)}</span>`;
}
/* Kullanıcı isteği (2026 Aralık): kontenjan HİÇ girilmemişse (boş metin —
   elle "0" yazılmışsa bu farklı, bilerek kontenjansız bırakılmış sayılır)
   sistem bunu sessizce 0 kabul etmek yerine kullanıcıyı açıkça uyarsın. */
function isletmeKontenjanBosMu(isl, dal) {
  const v = isl.kontenjanlar ? isl.kontenjanlar[dal] : undefined;
  return v === undefined || v === null || String(v).trim() === "";
}
function isletmeKontenjanBosUyarilari(dallar) {
  const uyarilar = [];
  S.isletmeler.forEach(isl => {
    dallar.forEach(d => { if (isletmeKontenjanBosMu(isl, d)) uyarilar.push(`${isl.name} (${eskiDalKoduEtiketi(d)})`); });
  });
  return uyarilar;
}
/* ---- Staj Otomatik Yerleştirme ----
   Kullanıcının bize verdiği gerçek VBA makrosundaki algoritmanın (5 adım:
   işletme talebi → nota göre sıralı tercih eşleştirme → döngüsel otomatik
   dağıtım → zorunlu atama) JavaScript'e taşınmış hâli — artık Excel/VBA
   kurulumuna gerek kalmadan program içinde çalışıyor. Sadece işletmesi
   BOŞ olan öğrencilere uygulanır; elle atanmış işletmeler korunur. */
function trIcerir(hedef, aranan) {
  const a = trLower(hedef), b = trLower(aranan);
  return a.indexOf(b) >= 0 || b.indexOf(a) >= 0;
}
function stajOtomatikYerlestir() {
  const bosOgrenciler = S.students.filter(s => !s.isletme);
  if (!bosOgrenciler.length) { alert("İşletmesi boş öğrenci yok — hepsi zaten atanmış."); return; }
  const dallar = [...new Set(bosOgrenciler.map(s => s.dal).filter(Boolean))];
  const bosUyarilar = isletmeKontenjanBosUyarilari(dallar);
  let onayMesaji = bosOgrenciler.length + " öğrenci için otomatik yerleştirme yapılacak.";
  if (bosUyarilar.length) onayMesaji += `\n\n⚠ Şu işletme/dal kombinasyonlarına hiç kontenjan girilmemiş (bu öğrenciler yerleştirilemeyecek): ${bosUyarilar.join(", ")}\n\nYine de devam edilsin mi?`;
  else onayMesaji += " Devam edilsin mi?";
  if (!confirm(onayMesaji)) return;

  let talepSayisi = 0, tercihSayisi = 0, otomatikSayisi = 0, zorunluSayisi = 0;
  const yerlesemeyenler = [];

  dallar.forEach(dal => {
    const ogrenciler = bosOgrenciler.filter(s => s.dal === dal);
    const kalanKontenjan = {};
    S.isletmeler.forEach(isl => { kalanKontenjan[isl.id] = parseInt(isl.kontenjanlar[dal], 10) || 0; });
    const yerlesti = new Set();

    // Adım 1: İşletme Talebi
    S.isletmeler.forEach(isl => {
      if (!isl.talep) return;
      isl.talep.split(",").map(s => s.trim()).filter(Boolean).forEach(aranan => {
        if (kalanKontenjan[isl.id] <= 0) return;
        const ogr = ogrenciler.find(o => !yerlesti.has(o.id) && trIcerir(o.ad, aranan));
        if (ogr) {
          ogr.isletme = isl.name; ogr.yerlestirmeSirasi = "İşletme Talebi";
          yerlesti.add(ogr.id); kalanKontenjan[isl.id]--; talepSayisi++;
        }
      });
    });

    // Adım 2: Nota göre sıralı, tercihe göre yerleştirme
    const siraliOgrenciler = ogrenciler.filter(o => !yerlesti.has(o.id))
      .slice().sort((a, b) => (parseFloat(String(b.not).replace(",", ".")) || 0) - (parseFloat(String(a.not).replace(",", ".")) || 0));
    siraliOgrenciler.forEach(ogr => {
      if (yerlesti.has(ogr.id)) return;
      const tercihler = (ogr.tercihler || "").split(",").map(s => s.trim()).filter(Boolean);
      for (let t = 0; t < tercihler.length; t++) {
        const isl = S.isletmeler.find(i => kalanKontenjan[i.id] > 0 && trIcerir(i.name, tercihler[t]));
        if (isl) {
          ogr.isletme = isl.name; ogr.yerlestirmeSirasi = (t + 1) + ". Tercih";
          yerlesti.add(ogr.id); kalanKontenjan[isl.id]--; tercihSayisi++;
          break;
        }
      }
    });

    // Adım 3: Döngüsel otomatik dağıtım (istemiyor'u dikkate al), sonra zorunlu atama
    let pointer = 0;
    const islListesi = S.isletmeler;
    ogrenciler.filter(o => !yerlesti.has(o.id)).forEach(ogr => {
      const istemiyor = (ogr.istemiyor || "").split(",").map(s => s.trim()).filter(Boolean);
      let atandi = false;
      for (let pass = 0; pass < 2 && !atandi; pass++) {
        for (let d = 0; d < islListesi.length; d++) {
          const idx = (pointer + d) % islListesi.length;
          const isl = islListesi[idx];
          if (kalanKontenjan[isl.id] <= 0) continue;
          const istenmiyorMu = pass === 0 && istemiyor.some(x => trIcerir(isl.name, x));
          if (istenmiyorMu) continue;
          ogr.isletme = isl.name;
          ogr.yerlestirmeSirasi = pass === 0 ? "Otomatik" : "Zorunlu Atama";
          if (pass === 0) otomatikSayisi++; else zorunluSayisi++;
          yerlesti.add(ogr.id);
          kalanKontenjan[isl.id]--;
          pointer = (idx + 1) % islListesi.length;
          atandi = true;
          break;
        }
      }
      if (!atandi) yerlesemeyenler.push(ogr.ad);
    });
  });

  save();
  renderMain();
  let mesaj = `Otomatik yerleştirme tamamlandı:\n${talepSayisi} öğrenci işletme talebiyle\n${tercihSayisi} öğrenci tercihiyle\n${otomatikSayisi} öğrenci otomatik dağıtımla\n${zorunluSayisi} öğrenci zorunlu atamayla yerleşti.`;
  if (yerlesemeyenler.length) mesaj += `\n\nHiç yerleştirilemeyen (${yerlesemeyenler.length}): ${yerlesemeyenler.join(", ")} — bu öğrencilerin dalında hiçbir işletmede kontenjan kalmamış olabilir, yukarıdaki kontenjan tablosunu kontrol edin.`;
  alert(mesaj);
}
function bulkImportStudents() {
  const raw = document.getElementById("bulk-student-paste").value;
  const lines = raw.split("\n").map(l => l.replace(/\r$/, "")).filter(l => l.trim());
  let added = 0;
  lines.forEach(line => {
    const cols = line.split("\t");
    if (cols.length < 3) return;
    const [sinif, okulNo, ad, dal, isletme] = cols;
    if (!ad || !ad.trim()) return;
    S.students.push({ id: uid("st"), sinif: (sinif || "").trim(), okulNo: (okulNo || "").trim(), ad: ad.trim(), dal: (dal || "").trim(), isletme: (isletme || "").trim() });
    added++;
  });
  save();
  document.getElementById("bulk-student-paste").value = "";
  renderMain();
  alert(`${added} öğrenci eklendi.`);
}
function notOrtalamalariUygula(kayitlar) {
  let guncellenen = 0, eslesmeyen = 0;
  kayitlar.forEach(k => {
    const okulNo = String(k.okulNo || "").trim();
    const not = String(k.not !== undefined ? k.not : "").trim();
    if (!okulNo) return;
    const st = S.students.find(s => s.okulNo === okulNo);
    if (st) { st.not = not; guncellenen++; } else { eslesmeyen++; }
  });
  save();
  renderMain();
  alert(`${guncellenen} öğrencinin not ortalaması güncellendi.` + (eslesmeyen ? ` ${eslesmeyen} okul numarası burada kayıtlı öğrenciyle eşleşmedi — önce Öğrenciler sekmesinden ekleyin.` : ""));
}
function notOrtalamalariIceAktar() {
  const raw = document.getElementById("not-ort-paste").value;
  const lines = raw.split("\n").map(l => l.replace(/\r$/, "")).filter(l => l.trim());
  const kayitlar = lines.map(line => {
    const cols = line.split("\t");
    return { okulNo: cols[0], not: cols[1] };
  }).filter(k => k.okulNo !== undefined && k.not !== undefined);
  document.getElementById("not-ort-paste").value = "";
  notOrtalamalariUygula(kayitlar);
}
function notOrtalamalariExcelYukle() {
  const belge = belgeAraci();
  if (!belge) { alert("Excel yükleme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  belge.openXlsxDialog().then(filePath => {
    if (!filePath) return;
    belge.importNotOrtalamaXlsx(filePath).then(result => {
      const kayitlar = result.kayitlar || [];
      if (!kayitlar.length) { alert("Bu dosyada Okul No ve Not/Ortalama sütunları bulunamadı."); return; }
      notOrtalamalariUygula(kayitlar);
    }).catch(e => alert("Yükleme hatası: " + e.message));
  });
}
function wordDosyasiniTextareayaYukle(textareaId, uygulaFn) {
  const belge = belgeAraci();
  if (!belge) { alert("Word yükleme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  belge.openWordDialog().then(filePath => {
    if (!filePath) return;
    belge.importWordTable(filePath).then(result => {
      const text = (result && result.text) || "";
      if (!text.trim()) { alert("Bu Word dosyasında okunabilir bir tablo/metin bulunamadı."); return; }
      document.getElementById(textareaId).value = text;
      uygulaFn();
    }).catch(e => alert("Yükleme hatası: " + e.message));
  });
}

/* ============================================================
   DAL YERLEŞTİRME (9. sınıftan 10. sınıfa geçerken dal seçimi)
   "Staj Yerleştirme" ile BİREBİR AYNI desen (bkz. DAL_YERLESTIRME_TABS
   tanımındaki not) — tek fark hedefin bir işletme değil, S.dalTanimlari'
   ndeki bir dal olması.
   ============================================================ */
function dalYerlestirmeBySinif() {
  const bySinif = {};
  S.dalYerlestirmeOgrencileri.forEach(st => {
    const key = st.sinif || "—";
    if (!bySinif[key]) bySinif[key] = [];
    bySinif[key].push(st);
  });
  if (dalFiltresi !== "ALL") {
    Object.keys(bySinif).forEach(key => {
      const dal = dalTanimiForSinifAdi(key);
      if (dal && dal.id !== dalFiltresi) delete bySinif[key];
    });
  }
  return bySinif;
}
// ogrenciListesiSiniflariDalaGore()'un 9. sınıfla sınırlı hâli — bu modül
// yalnızca 10. sınıfa geçecek (bugün 9. sınıf) öğrencilerin planlamasıdır.
function ogrenciListesiSiniflari9() {
  return ogrenciListesiSiniflariDalaGore().filter(s => sinifAdiGradeCikar(s) === 9);
}
function dalYerlestirmeDalOptions(selected) {
  if (!S.dalTanimlari.length) return `<option value="">— önce Ayarlar'dan dal tanımlayın —</option>`;
  const names = S.dalTanimlari.map(d => d.ad);
  if (selected && !names.includes(selected)) names.unshift(selected);
  return `<option value="">— seçilmedi —</option>` + names.map(n => `<option value="${escHtml(n)}" ${n === selected ? 'selected' : ''}>${escHtml(n)}</option>`).join("");
}
/* -- Sekme 1: Öğrenciler (roster + ekleme) -- */
function viewDalYerlestirmeOgrenciler() {
  const bySinif = dalYerlestirmeBySinif();
  const sinifKeys = Object.keys(bySinif).sort();
  const listHtml = sinifKeys.length ? sinifKeys.map(sinif => {
    const rows = bySinif[sinif].map(st => `
      <tr>
        <td>${st.okulNo || ''}</td>
        <td>${escHtml(st.ad)}</td>
        <td class="no-print"><div class="row" style="margin:0;"><button class="btn" onclick="editDalYerlestirmeOgrenci('${st.id}')">Düzenle</button><button class="btn danger" onclick="deleteDalYerlestirmeOgrenci('${st.id}')">Sil</button></div></td>
      </tr>`).join("");
    return `<div class="card"><div class="row no-print" style="justify-content:space-between;align-items:center;margin-top:0;"><h2 style="margin:0;">${escHtml(sinif)}</h2><button class="btn danger" onclick="deleteDalYerlestirmeSinifi('${jsq(sinif)}')">Bu Sınıfı Topluca Sil</button></div><h2 class="print-only" style="margin-top:0;">${escHtml(sinif)}</h2><table><thead><tr><th>Okul No</th><th>Ad Soyad</th><th class="no-print"></th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }).join("") : `<div class="card"><p class="small">Henüz öğrenci eklenmedi.</p></div>`;

  return `
  <div class="card no-print">
    <h2>Dal Yerleştirme — Öğrenciler</h2>
    <p class="small">10. sınıfa geçerken dal seçimi yapacak 9. sınıf öğrencilerinin listesi. Not ortalamalarını "Not Ortalamaları", dal tercihlerini "Tercihler" sekmesinden girin; sonuç ve yerleştirme "Sonuç / Yerleştirme" sekmesinde.</p>
    ${belgeAracCubugu("Dal Yerleştirme - Öğrenciler")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Dal Yerleştirme — Öğrenciler")}
    ${listHtml}
  </div>
  <div class="card no-print">
    <h2>Öğrenci Listesinden Ekle</h2>
    <p class="small">Öğrenci Listesi modülüne aktardığınız e-Okul listesinden, bu yıl 9. sınıfta olan bir sınıfın tüm öğrencilerini tek seferde ekleyin.</p>
    <div class="row" style="max-width:260px"><button class="btn primary" onclick="dalYerlestirmeListedenTopluEkleModal()">Öğrenci Listesinden Toplu Ekle</button></div>
    <p class="small" style="margin-top:12px;">Öğrenci Listesi'nde bir isim/sınıf düzeltildiyse (okulNo ile eşleştirip) buradaki kayıtları güncelleyin — not/tercih/dal bilgilerine dokunulmaz.</p>
    <div class="row" style="max-width:260px"><button class="btn" onclick="dalYerlestirmeListesiniOgrenciListesiyleGuncelle()">Listeyle Güncelle</button></div>
  </div>
  <div class="card no-print">
    <h2>Öğrenci Ekle</h2>
    <div class="grid3">
      <div><label class="small">Sınıf</label>
        <select id="dy-sinif" style="width:100%">
          <option value="">— seçin —</option>
          ${ogrenciListesiSiniflari().map(s => `<option value="${escHtml(s)}">${escHtml(s)}</option>`).join("")}
        </select>
      </div>
      <div><label class="small">Okul No</label><input type="text" id="dy-okulno" style="width:100%"></div>
      <div><label class="small">Ad Soyad</label><input type="text" id="dy-ad" style="width:100%"></div>
    </div>
    <div class="row" style="max-width:200px"><button class="btn primary" onclick="addDalYerlestirmeOgrenci()">Ekle</button></div>
  </div>
  <div class="card no-print">
    <h2>Excel / Word'den Toplu Ekle</h2>
    <p class="small">Excel veya Word dosyanızdaki Sınıf, Okul No, Ad Soyad sütunlarını doğrudan "Word Yükle" ile yükleyebilir, ya da seçip kopyalayıp (Ctrl+C) aşağıya yapıştırıp (Ctrl+V) "Evrak Yükle"ye basabilirsiniz. Her satır bir öğrenci olmalı.</p>
    <textarea id="bulk-dal-paste" style="width:100%;height:120px;font-family:monospace;font-size:11.5px;" placeholder="9/A&#9;1234&#9;Ramazan Övek"></textarea>
    <div class="row" style="max-width:320px"><button class="btn" onclick="wordDosyasiniTextareayaYukle('bulk-dal-paste', bulkImportDalYerlestirmeOgrencileri)">Word Yükle</button><button class="btn primary" onclick="bulkImportDalYerlestirmeOgrencileri()">Evrak Yükle</button></div>
  </div>`;
}
/* -- Sekme 2: Not Ortalamaları -- */
function viewDalYerlestirmeNotOrtalamalari() {
  const bySinif = dalYerlestirmeBySinif();
  const sinifKeys = Object.keys(bySinif).sort();
  const listHtml = sinifKeys.length ? sinifKeys.map(sinif => {
    const rows = bySinif[sinif].map(st => `
      <tr>
        <td>${st.okulNo || ''}</td>
        <td>${escHtml(st.ad)}</td>
        <td class="no-print"><input type="text" value="${escHtml(st.not)}" style="width:70px;text-align:center;" onchange="updateDalYerlestirmeAlan('${st.id}','not',this.value)"></td>
        <td class="print-only-cell">${escHtml(st.not || '—')}</td>
      </tr>`).join("");
    return `<div class="card"><h2 style="margin-top:0;">${escHtml(sinif)}</h2><table><thead><tr><th>Okul No</th><th>Ad Soyad</th><th>Not Ortalaması</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }).join("") : `<div class="card"><p class="small">Henüz öğrenci eklenmedi — önce Öğrenciler sekmesinden ekleyin.</p></div>`;
  return `
  <div class="card no-print">
    <h2>Not Ortalamaları</h2>
    <p class="small">Her öğrencinin dal yerleştirmesinde önceliğini belirleyecek not ortalamasını girin — "Sonuç / Yerleştirme" sekmesindeki Otomatik Yerleştir, öğrencileri bu nota göre yüksekten düşüğe sıralayarak tercihleriyle eşleştirir.</p>
    ${belgeAracCubugu("Dal Yerleştirme - Not Ortalamaları")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Dal Yerleştirme — Not Ortalamaları")}
    ${listHtml}
  </div>
  <div class="card no-print">
    <h2>e-Okul'dan Not Ortalamalarını Yükle</h2>
    <p class="small">Programın e-Okul'a doğrudan bağlantısı yok (e-Okul'un böyle bir açık bağlantı/API imkanı yok, giriş bilgilerinizi de isteyip saklamayız). Ama e-Okul'dan indirdiğiniz not çizelgesi Excel dosyasını doğrudan buraya yükleyebilirsiniz — dosyada bir yerde <b>Okul No</b> ve <b>Not/Ortalama</b> sütunlarını arar, okul numarası burada kayıtlı bir öğrenciyle eşleşince notunu otomatik günceller.</p>
    <div class="row" style="max-width:400px"><button class="btn primary" onclick="dalYerlestirmeNotOrtalamalariExcelYukle()">Excel Yükle</button><button class="btn" onclick="wordDosyasiniTextareayaYukle('dy-not-ort-paste', () => dalYerlestirmeNotOrtalamalariIceAktar())">Word Yükle</button></div>
    <p class="small" style="margin-top:14px;">Excel/Word dosyanız yoksa, Okul No ve Not sütunlarını elle kopyalayıp (Ctrl+C) aşağıya yapıştırabilirsiniz (Ctrl+V):</p>
    <textarea id="dy-not-ort-paste" style="width:100%;height:80px;font-family:monospace;font-size:11.5px;" placeholder="57&#9;90&#10;68&#9;50"></textarea>
    <div class="row" style="max-width:200px"><button class="btn" onclick="dalYerlestirmeNotOrtalamalariIceAktar()">Yapıştırılanı Yükle</button></div>
  </div>`;
}
/* -- Sekme 3: Tercihler -- */
function dalYerlestirmeTercihListesi(st) { return (st.tercihler || "").split(",").map(s => s.trim()).filter(Boolean); }
function dalYerlestirmeTercihYaz(st, liste) { st.tercihler = liste.join(", "); save(); renderMain(); }
function dalYerlestirmeTercihEkle(id, dalAdi) {
  if (!dalAdi) return;
  const st = S.dalYerlestirmeOgrencileri.find(s => s.id === id);
  if (!st) return;
  const liste = dalYerlestirmeTercihListesi(st);
  if (!liste.includes(dalAdi)) liste.push(dalAdi);
  dalYerlestirmeTercihYaz(st, liste);
}
function dalYerlestirmeTercihSirasiDegistir(id, index, yon) {
  const st = S.dalYerlestirmeOgrencileri.find(s => s.id === id);
  if (!st) return;
  const liste = dalYerlestirmeTercihListesi(st);
  const hedef = index + yon;
  if (hedef < 0 || hedef >= liste.length) return;
  const tmp = liste[index]; liste[index] = liste[hedef]; liste[hedef] = tmp;
  dalYerlestirmeTercihYaz(st, liste);
}
function dalYerlestirmeTercihKaldir(id, index) {
  const st = S.dalYerlestirmeOgrencileri.find(s => s.id === id);
  if (!st) return;
  const liste = dalYerlestirmeTercihListesi(st);
  liste.splice(index, 1);
  dalYerlestirmeTercihYaz(st, liste);
}
function dalYerlestirmeTercihHucresiHtml(st) {
  const liste = dalYerlestirmeTercihListesi(st);
  const kalanlar = S.dalTanimlari.map(d => d.ad).filter(ad => !liste.includes(ad));
  const chipler = liste.map((ad, i) => `
    <div style="display:flex;align-items:center;gap:4px;background:var(--panel-2);border-radius:6px;padding:2px 5px;margin-bottom:3px;font-size:11.5px;">
      <b>${i + 1}.</b>
      <span style="flex:1;">${escHtml(ad)}</span>
      <span onclick="dalYerlestirmeTercihSirasiDegistir('${st.id}',${i},-1)" style="cursor:pointer;" title="Yukarı taşı">▲</span>
      <span onclick="dalYerlestirmeTercihSirasiDegistir('${st.id}',${i},1)" style="cursor:pointer;" title="Aşağı taşı">▼</span>
      <span onclick="dalYerlestirmeTercihKaldir('${st.id}',${i})" style="cursor:pointer;color:var(--warn);" title="Kaldır">✕</span>
    </div>`).join("");
  const ekleDropdown = kalanlar.length
    ? `<select class="no-print" onchange="if(this.value){dalYerlestirmeTercihEkle('${st.id}',this.value);this.value='';}" style="width:100%;font-size:11px;">
        <option value="">+ Dal ekle…</option>
        ${kalanlar.map(ad => `<option value="${escHtml(ad)}">${escHtml(ad)}</option>`).join("")}
      </select>`
    : (S.dalTanimlari.length ? `<span class="small no-print">Tüm dallar eklendi</span>` : `<span class="small no-print">Önce Ayarlar'dan dal tanımlayın</span>`);
  return `<div class="no-print" style="min-width:170px;">${chipler}${ekleDropdown}</div><span class="print-only-inline">${escHtml(liste.join(", ") || "—")}</span>`;
}
function viewDalYerlestirmeTercihler() {
  const bySinif = dalYerlestirmeBySinif();
  const sinifKeys = Object.keys(bySinif).sort();
  const listHtml = sinifKeys.length ? sinifKeys.map(sinif => {
    const rows = bySinif[sinif].map(st => `
      <tr>
        <td>${st.okulNo || ''}</td>
        <td>${escHtml(st.ad)}</td>
        <td>${dalYerlestirmeTercihHucresiHtml(st)}</td>
      </tr>`).join("");
    return `<div class="card" style="overflow-x:auto;"><h2 style="margin-top:0;">${escHtml(sinif)}</h2><table><thead><tr><th>Okul No</th><th>Ad Soyad</th><th>Tercihleri (öncelik sırasıyla)</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }).join("") : `<div class="card"><p class="small">Henüz öğrenci eklenmedi — önce Öğrenciler sekmesinden ekleyin.</p></div>`;
  return `
  <div class="card no-print">
    <h2>Tercihler</h2>
    <p class="small">Her öğrencinin hangi dalı, hangi sırayla tercih ettiğini girin (1. tercih önce). Otomatik Yerleştirme önce bu tercihlere göre eşleştirme dener, kontenjan dolmuşsa sıradaki tercihe bakar.</p>
    ${belgeAracCubugu("Dal Yerleştirme - Tercihler")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Dal Yerleştirme — Tercihler")}
    ${listHtml}
  </div>`;
}
/* -- Sekme 4: Dal Kontenjanları -- */
function dalYerlestirmeKontenjanDegeri(dalId) {
  const raw = S.dalYerlestirmeKontenjanlari[dalId];
  if (raw === undefined || raw === null || String(raw).trim() === "") return Infinity;
  return parseInt(raw, 10) || 0;
}
function setDalYerlestirmeKontenjan(dalId, value) {
  S.dalYerlestirmeKontenjanlari[dalId] = value.trim();
  save();
}
function viewDalYerlestirmeKontenjanlar() {
  const dallar = S.dalTanimlari;
  const rows = dallar.map(d => {
    const atananSayisi = S.dalYerlestirmeOgrencileri.filter(s => s.atananDal === d.ad).length;
    return `<tr>
      <td>${escHtml(d.ad)}</td>
      <td class="no-print"><input type="number" min="0" value="${escHtml(S.dalYerlestirmeKontenjanlari[d.id] || '')}" style="width:90px;" placeholder="Sınırsız" onchange="setDalYerlestirmeKontenjan('${d.id}',this.value)"></td>
      <td class="print-only-cell">${S.dalYerlestirmeKontenjanlari[d.id] ? escHtml(S.dalYerlestirmeKontenjanlari[d.id]) : 'Sınırsız'}</td>
      <td>${atananSayisi}</td>
    </tr>`;
  }).join("") || `<tr><td colspan="3" class="small">Önce Ayarlar &gt; Dallar'dan dal tanımlayın.</td></tr>`;
  return `
  <div class="card no-print">
    <h2>Dal Kontenjanları</h2>
    <p class="small">Her dalın en fazla kaç öğrenci alabileceğini girin — boş bırakılırsa o dal için kontenjan sınırı uygulanmaz (herkes tercihiyle yerleşebilir). Dal listesi <b>Ayarlar &gt; Dallar</b>'dan gelir.</p>
    ${belgeAracCubugu("Dal Yerleştirme - Kontenjanlar")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Dal Yerleştirme — Kontenjanlar")}
    <div class="card">
      <table><thead><tr><th>Dal</th><th>Kontenjan</th><th>Şu Anki Atanan</th></tr></thead>
      <tbody>${rows}</tbody></table>
    </div>
  </div>`;
}
/* -- Sekme 5: Sonuç / Yerleştirme -- */
function setDalYerlestirmeAtananDal(id, dalAdi) {
  const st = S.dalYerlestirmeOgrencileri.find(s => s.id === id);
  if (st) { st.atananDal = dalAdi; st.yerlestirmeSirasi = ""; }
  save(); renderMain();
}
function viewDalYerlestirmeSonuc() {
  const bySinif = dalYerlestirmeBySinif();
  const sinifKeys = Object.keys(bySinif).sort();
  const listHtml = sinifKeys.length ? sinifKeys.map(sinif => {
    const rows = bySinif[sinif].map(st => `
      <tr>
        <td>${st.okulNo || ''}</td>
        <td>${escHtml(st.ad)}</td>
        <td class="no-print"><select onchange="setDalYerlestirmeAtananDal('${st.id}', this.value)">${dalYerlestirmeDalOptions(st.atananDal)}</select>${st.yerlestirmeSirasi ? `<div class="small">${yerlestirmeSirasiPill(st.yerlestirmeSirasi)}</div>` : ""}</td>
        <td class="print-only-cell">${escHtml(st.atananDal || '—')}</td>
      </tr>`).join("");
    return `<div class="card"><h2 style="margin-top:0;">${escHtml(sinif)}</h2><table><thead><tr><th>Okul No</th><th>Ad Soyad</th><th>Atanan Dal</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }).join("") : `<div class="card"><p class="small">Henüz öğrenci eklenmedi.</p></div>`;

  const k = S.kurumBilgileri;
  return `
  <div class="card no-print">
    <h2>Sonuç / Yerleştirme</h2>
    <p class="small">Not Ortalamaları ve Tercihler sekmelerinden girdiğiniz bilgilere göre, Dal Kontenjanları sekmesindeki kontenjanları dikkate alarak otomatik dal ataması yapar. Sırasıyla: önce nota göre sıralı tercih eşleştirmesi, sonra kalan kontenjana göre döngüsel dağıtım. <b>Zaten dalı atanmış öğrenciler değiştirilmez</b>. İstediğiniz öğrencinin dalını buradan elle de değiştirebilirsiniz. İşlem bitince kaç öğrencinin nasıl yerleştiği size ayrıca bildirilir.</p>
    <div class="row" style="max-width:260px"><button class="btn primary" onclick="dalYerlestirmeOtomatikYerlestir()">Otomatik Yerleştir</button></div>
    ${belgeAracCubugu("Dal Yerleştirme - Sonuç")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Dal Yerleştirme — Sonuç")}
    ${listHtml}
    <table class="print-no-break" style="width:100%;border:none;margin-top:20px;"><colgroup><col style="width:50%"><col style="width:50%"></colgroup><tr>
      <td style="border:none;">
        <div>…../…../..........</div>
        <div style="margin-top:24px;font-weight:600;">${escHtml(k.alanSefiAdi)}</div>
        <div>${escHtml(k.alanSefiUnvani)}</div>
      </td>
      <td style="border:none;text-align:right;">
        <div>UYGUNDUR</div>
        <div style="margin-top:24px;font-weight:600;">${escHtml(k.mudurAdi)}</div>
        <div>Okul Müdürü</div>
      </td>
    </tr></table>
  </div>`;
}
/* ---- Dal Otomatik Yerleştirme ----
   stajOtomatikYerlestir()'in sadeleştirilmiş hâli — "işletme talebi" adımı
   yok (bir dalın belirli bir öğrenciyi "istemesi" diye bir şey söz konusu
   değil) ve "istemiyor" listesi yok (sadece 2-3 dal varken bir dalı
   istememek zaten diğerini tercih etmek demektir). Sadece dalı BOŞ olan
   öğrencilere uygulanır; elle atanmış dallar korunur. */
function dalYerlestirmeOtomatikYerlestir() {
  const bosOgrenciler = S.dalYerlestirmeOgrencileri.filter(s => !s.atananDal);
  if (!bosOgrenciler.length) { alert("Dalı boş öğrenci yok — hepsi zaten atanmış."); return; }
  if (!S.dalTanimlari.length) { alert("Önce Ayarlar > Dallar'dan dal tanımlayın."); return; }
  if (!confirm(bosOgrenciler.length + " öğrenci için otomatik dal yerleştirmesi yapılacak. Devam edilsin mi?")) return;

  const dallar = S.dalTanimlari;
  const kalanKontenjan = {};
  dallar.forEach(d => { kalanKontenjan[d.id] = dalYerlestirmeKontenjanDegeri(d.id); });
  let tercihSayisi = 0, otomatikSayisi = 0;
  const yerlesemeyenler = [];

  // Adım 1: Nota göre sıralı, tercihe göre yerleştirme
  const siraliOgrenciler = bosOgrenciler.slice()
    .sort((a, b) => (parseFloat(String(b.not).replace(",", ".")) || 0) - (parseFloat(String(a.not).replace(",", ".")) || 0));
  siraliOgrenciler.forEach(ogr => {
    const tercihler = dalYerlestirmeTercihListesi(ogr);
    for (let t = 0; t < tercihler.length; t++) {
      const dal = dallar.find(d => d.ad === tercihler[t]);
      if (dal && kalanKontenjan[dal.id] > 0) {
        ogr.atananDal = dal.ad; ogr.yerlestirmeSirasi = (t + 1) + ". Tercih";
        kalanKontenjan[dal.id]--; tercihSayisi++;
        return;
      }
    }
  });

  // Adım 2: Kalan öğrenciler için kontenjanı olan dallar arasında döngüsel dağıtım
  let pointer = 0;
  siraliOgrenciler.filter(o => !o.atananDal).forEach(ogr => {
    for (let d = 0; d < dallar.length; d++) {
      const idx = (pointer + d) % dallar.length;
      const dal = dallar[idx];
      if (kalanKontenjan[dal.id] <= 0) continue;
      ogr.atananDal = dal.ad; ogr.yerlestirmeSirasi = "Otomatik";
      kalanKontenjan[dal.id]--; otomatikSayisi++;
      pointer = (idx + 1) % dallar.length;
      return;
    }
    yerlesemeyenler.push(ogr.ad);
  });

  save();
  renderMain();
  let mesaj = `Otomatik yerleştirme tamamlandı:\n${tercihSayisi} öğrenci tercihiyle\n${otomatikSayisi} öğrenci otomatik dağıtımla yerleşti.`;
  if (yerlesemeyenler.length) mesaj += `\n\nHiç yerleştirilemeyen (${yerlesemeyenler.length}): ${yerlesemeyenler.join(", ")} — dallardaki kontenjan dolmuş olabilir, Dal Kontenjanları sekmesini kontrol edin.`;
  alert(mesaj);
}
function addDalYerlestirmeOgrenci() {
  const sinif = document.getElementById("dy-sinif").value.trim();
  const okulNo = document.getElementById("dy-okulno").value.trim();
  const ad = document.getElementById("dy-ad").value.trim();
  if (!ad) { alert("Öğrenci adı girin."); return; }
  S.dalYerlestirmeOgrencileri.push({ id: uid("dy"), sinif, okulNo, ad, not: "", tercihler: "", atananDal: "", yerlestirmeSirasi: "" });
  save(); renderMain();
}
function deleteDalYerlestirmeOgrenci(id) {
  if (!confirm("Bu öğrenciyi listeden silmek istiyor musunuz?")) return;
  S.dalYerlestirmeOgrencileri = S.dalYerlestirmeOgrencileri.filter(s => s.id !== id);
  save(); renderMain();
}
function deleteDalYerlestirmeSinifi(sinif) {
  const sayisi = S.dalYerlestirmeOgrencileri.filter(s => (s.sinif || "—") === sinif).length;
  if (!confirm(`"${sinif}" sınıfındaki ${sayisi} öğrenci Dal Yerleştirme listesinden topluca silinsin mi? Bu işlem geri alınamaz.`)) return;
  S.dalYerlestirmeOgrencileri = S.dalYerlestirmeOgrencileri.filter(s => (s.sinif || "—") !== sinif);
  save(); renderMain();
}
function editDalYerlestirmeOgrenci(id) {
  const st = S.dalYerlestirmeOgrencileri.find(s => s.id === id);
  if (!st) return;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>Öğrenciyi Düzenle</h3>
        <label class="small">Sınıf</label>
        <select id="edy-sinif" style="width:100%">
          <option value="">— seçin —</option>
          ${sinifSecenekleriHtmlGuvenli(st.sinif)}
        </select>
        <label class="small">Okul No</label><input type="text" id="edy-okulno" value="${escHtml(st.okulNo || '')}" style="width:100%">
        <label class="small">Ad Soyad</label><input type="text" id="edy-ad" value="${escHtml(st.ad || '')}" style="width:100%">
        <p class="small">Not ortalaması "Not Ortalamaları", tercihleri "Tercihler" sekmesinden girilir.</p>
        <div class="row">
          <button class="btn primary" onclick="saveDalYerlestirmeOgrenciEdit('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveDalYerlestirmeOgrenciEdit(id) {
  const st = S.dalYerlestirmeOgrencileri.find(s => s.id === id);
  if (!st) return;
  const ad = document.getElementById("edy-ad").value.trim();
  if (!ad) { alert("Ad soyad girin."); return; }
  st.sinif = document.getElementById("edy-sinif").value.trim();
  st.okulNo = document.getElementById("edy-okulno").value.trim();
  st.ad = ad;
  save(); closeModal(); renderMain();
}
function updateDalYerlestirmeAlan(id, field, value) {
  const st = S.dalYerlestirmeOgrencileri.find(s => s.id === id);
  if (st) st[field] = value.trim();
  save();
}
function dalYerlestirmeListedenTopluEkleModal() {
  const siniflar = ogrenciListesiSiniflari9();
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:380px;">
        <h3>Öğrenci Listesinden Toplu Ekle</h3>
        <p class="small">Öğrenci Listesi modülünde kayıtlı bir 9. sınıf seçin — o sınıftaki, burada henüz olmayan tüm öğrenciler tek seferde eklensin.</p>
        <label class="small">Sınıf</label>
        <select id="dy-liste-sinif" style="width:100%">
          ${siniflar.length ? siniflar.map(s => `<option value="${jsq(s)}">${escHtml(s)} (${ogrencilerForSinif(s).length} öğrenci)</option>`).join("") : `<option value="">— 9. sınıf bulunamadı —</option>`}
        </select>
        <div class="row">
          <button class="btn primary" onclick="dalYerlestirmeListedenTopluEkleUygula()">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function dalYerlestirmeListedenTopluEkleUygula() {
  const secim = document.getElementById("dy-liste-sinif");
  if (!secim || !secim.value) { closeModal(); return; }
  const sinif = secim.value;
  const mevcut = new Set(S.dalYerlestirmeOgrencileri.filter(s => s.sinif === sinif && s.okulNo).map(s => s.okulNo));
  let eklenen = 0;
  ogrencilerForSinif(sinif).forEach(o => {
    if (mevcut.has(o.okulNo)) return;
    S.dalYerlestirmeOgrencileri.push({ id: uid("dy"), sinif, okulNo: o.okulNo, ad: (o.ad + " " + o.soyad).trim(), not: "", tercihler: "", atananDal: "", yerlestirmeSirasi: "" });
    eklenen++;
  });
  save(); closeModal(); renderMain();
  alert(eklenen ? `${eklenen} öğrenci eklendi.` : "Eklenecek yeni öğrenci bulunamadı (hepsi zaten listede ya da seçilen sınıfta kayıt yok).");
}
function dalYerlestirmeListesiniOgrenciListesiyleGuncelle() {
  let n = 0;
  S.dalYerlestirmeOgrencileri.forEach(s => {
    const g = ogrenciListesindenGuncelBilgi(s.okulNo);
    if (!g) return;
    if (s.ad !== g.ad || s.sinif !== g.sinif) {
      s.ad = g.ad; s.sinif = g.sinif;
      n++;
    }
  });
  save(); renderMain();
  alert(n ? `${n} öğrencinin adı/sınıfı Öğrenci Listesi'ndeki güncel haliyle eşleştirildi.` : "Güncellenecek bir fark bulunamadı.");
}
function bulkImportDalYerlestirmeOgrencileri() {
  const raw = document.getElementById("bulk-dal-paste").value;
  const lines = raw.split("\n").map(l => l.replace(/\r$/, "")).filter(l => l.trim());
  let added = 0;
  lines.forEach(line => {
    const cols = line.split("\t");
    if (cols.length < 3) return;
    const [sinif, okulNo, ad] = cols;
    if (!ad || !ad.trim()) return;
    S.dalYerlestirmeOgrencileri.push({ id: uid("dy"), sinif: (sinif || "").trim(), okulNo: (okulNo || "").trim(), ad: ad.trim(), not: "", tercihler: "", atananDal: "", yerlestirmeSirasi: "" });
    added++;
  });
  save();
  document.getElementById("bulk-dal-paste").value = "";
  renderMain();
  alert(`${added} öğrenci eklendi.`);
}
function dalYerlestirmeNotOrtalamalariUygula(kayitlar) {
  let guncellenen = 0, eslesmeyen = 0;
  kayitlar.forEach(k => {
    const okulNo = String(k.okulNo || "").trim();
    const not = String(k.not !== undefined ? k.not : "").trim();
    if (!okulNo) return;
    const st = S.dalYerlestirmeOgrencileri.find(s => s.okulNo === okulNo);
    if (st) { st.not = not; guncellenen++; } else { eslesmeyen++; }
  });
  save();
  renderMain();
  alert(`${guncellenen} öğrencinin not ortalaması güncellendi.` + (eslesmeyen ? ` ${eslesmeyen} okul numarası burada kayıtlı öğrenciyle eşleşmedi — önce Öğrenciler sekmesinden ekleyin.` : ""));
}
function dalYerlestirmeNotOrtalamalariIceAktar() {
  const raw = document.getElementById("dy-not-ort-paste").value;
  const lines = raw.split("\n").map(l => l.replace(/\r$/, "")).filter(l => l.trim());
  const kayitlar = lines.map(line => {
    const cols = line.split("\t");
    return { okulNo: cols[0], not: cols[1] };
  }).filter(k => k.okulNo !== undefined && k.not !== undefined);
  document.getElementById("dy-not-ort-paste").value = "";
  dalYerlestirmeNotOrtalamalariUygula(kayitlar);
}
function dalYerlestirmeNotOrtalamalariExcelYukle() {
  const belge = belgeAraci();
  if (!belge) { alert("Excel yükleme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  belge.openXlsxDialog().then(filePath => {
    if (!filePath) return;
    belge.importNotOrtalamaXlsx(filePath).then(result => {
      const kayitlar = result.kayitlar || [];
      if (!kayitlar.length) { alert("Bu dosyada Okul No ve Not/Ortalama sütunları bulunamadı."); return; }
      dalYerlestirmeNotOrtalamalariUygula(kayitlar);
    }).catch(e => alert("Yükleme hatası: " + e.message));
  });
}

function viewPlaceholderModule(title, hint) {
  return `
  <div class="card" style="text-align:center;padding:50px 20px;">
    <h2>${title}</h2>
    <p class="small">Bu bölüm şimdilik boş — ${hint}</p>
    <p class="small">Kullandığınız gerçek belge/şablonu (Word, PDF, Excel — boş şablon olsa yeter) gönderin, birebir buna göre dolduralım.</p>
  </div>`;
}

/* ---- Belge Araç Çubuğu (Yazdır / PDF) — tüm belge görünümlerinde ortak ---- */
function setPrintOrientationOverride(on) {
  let style = document.getElementById("print-orientation-override");
  if (!style) {
    style = document.createElement("style");
    style.id = "print-orientation-override";
    document.head.appendChild(style);
  }
  // "size: A4 landscape" (anahtar kelime + kağıt adı birlikte) bazı
  // tarayıcı/yazıcı sürücüsü kombinasyonlarında tutarsız yorumlanabiliyor
  // — "Kullanıcı Tanımlı" kağıt boyutuna düşüp yönü hiç çevirmeyebiliyor.
  // Açık milimetre değeri (297mm x 210mm = yatay A4) hiçbir anahtar
  // kelime yorumuna bağlı kalmadan net bir genişlik/yükseklik veriyor.
  style.textContent = on ? "@page { size: 297mm 210mm; margin: 6mm; }" : "";
  return style;
}
function printCurrentView(landscape) {
  // Yön artık belgeAracCubugu() her render olduğunda zaten doğru
  // ayarlanmış oluyor (bkz. o fonksiyondaki açıklama) — burada ayrıca
  // ayarlayıp yazdırma bitince GERİ ALMIYORUZ: geri alma, aynı ekranda
  // ikinci kez (ör. Ctrl+P ile) yazdırmaya çalışıldığında yönü yanlışlıkla
  // dikeye döndürüyordu. Bir sonraki ekran render olduğunda zaten kendi
  // doğru yönünü kuruyor.
  setPrintOrientationOverride(!!landscape);
  window.print();
}
function guvenliDosyaAdi(dosyaAdi) { return dosyaAdi.replace(/[\\/:*?"<>|]/g, "-"); }
async function exportCurrentViewAsPdf(dosyaAdi, landscape) {
  if (!window.desktop || !window.desktop.isElectron) { printCurrentView(landscape); return; }
  // Electron'un printToPDF({landscape:true}) parametresi güvenilir çalışmıyor;
  // bunun yerine sayfaya geçici bir "@page{size:A4 landscape}" kuralı enjekte
  // edip main sürecin preferCSSPageSize ile onu okumasını sağlıyoruz.
  if (landscape) setPrintOrientationOverride(true);
  const path = await window.desktop.exportPdf(guvenliDosyaAdi(dosyaAdi) + ".pdf", !!landscape);
  if (landscape) setPrintOrientationOverride(false);
  if (path) alert("PDF olarak kaydedildi:\n" + path);
}
function cellPrintText(cell) {
  const printOnly = cell.querySelector(".print-only, .print-only-inline, .print-only-cell");
  if (printOnly) return printOnly.innerText.trim();
  const input = cell.querySelector("input, textarea, select");
  if (input) return input.value;
  return cell.innerText.trim();
}
function tableSheetName(table) {
  const page = table.closest(".sched-print-page");
  const title = page ? page.querySelector(".print-only") : null;
  if (title) {
    const text = title.innerText.trim().split("\n")[0].trim();
    if (text) return text;
  }
  return null;
}
function extractPrintTables() {
  const area = document.querySelector(".print-area");
  if (!area) return [];
  return Array.from(area.querySelectorAll("table")).map(table => ({
    name: tableSheetName(table),
    rows: Array.from(table.rows).map(row =>
      Array.from(row.cells).filter(cell => !cell.classList.contains("no-print")).map(cellPrintText)
    )
  }));
}
// Programlar'ın Excel çıktısı için, HTML'i düz metne çevirmek yerine
// (renkler kaybolurdu) doğrudan S üzerinden aynı renk/hücre mantığını
// (renderEditableTeacherGrid ile aynı) tekrar üretiyoruz.
function extractProgramlarScheduleForExcel() {
  const secilenOgretmen = teacherById(activeProgramlarOgretmenId);
  const list = secilenOgretmen ? [secilenOgretmen] : S.teachers;
  return list.map(t => {
    const grid = teacherWeeklySchedule(t.id);
    const rows = [];
    for (let h = 0; h < S.hoursPerDay; h++) {
      const cells = DAYS.map((d, day) => {
        const cell = grid[day + "_" + h];
        const blocked = S.teacherBlockedSlots[teacherBlockKey(t.id, day, h)];
        const off = isTeacherOffAt(t.id, day, h);
        if (cell) {
          const course = courseById(cell.courseId);
          const cls = classById(cell.classId);
          const isKoord = cell.courseId === KOORD_COURSE_ID;
          const gc = isKoord ? { bg: "EDE3F5", ink: "5B3A85" } : gradeColor(cls ? cls.grade : 0);
          const line1 = (isKoord ? "Koordinatörlük" : (course ? course.name : "?")) + (cell.locked ? " (kilitli)" : "");
          const line2 = isKoord ? (cell.isletme || "İşletme belirlenmedi") : (cls ? cls.name : "");
          const odaAdlari = (cell.roomIds || []).map(rid => { const r = roomById(rid); return r ? r.name : null; }).filter(Boolean);
          const line3 = odaAdlari.join(", ");
          return { text: line1 + (line2 ? "\n" + line2 : "") + (line3 ? "\n" + line3 : ""), bg: gc.bg.replace("#", ""), ink: gc.ink.replace("#", "") };
        } else if (off) {
          return { text: "İzinli", bg: "F4F6FA", ink: "555555" };
        } else if (blocked) {
          return { text: "Kilitli · Boş", bg: "E9EDF3", ink: "555555" };
        }
        return { text: "", bg: null, ink: null };
      });
      rows.push({ hour: String(h + 1), cells });
    }
    return { name: t.name, rows };
  });
}
// Programlar (Ders Dağıtım) ekranının KENDİ özel Excel çıktısı —
// belgeAracCubugu'nun 3. parametresi (ozelExcelFn) ile çağrılır, tıpkı
// indirGunlukPlanExcel/indirYillikPlanExcel/indirNormKadroExcel gibi.
// ÖNEMLİ (gerçek hata, düzeltildi): bu özel dışa aktarma eskiden
// exportCurrentViewAsExcel'in 2. parametresi ("stacked") ÜZERİNDEN,
// belgeAracCubugu'ya YAZDIRMA YÖNÜ için verilen "landscape" bayrağı
// yeniden kullanılarak tetikleniyordu. Devamsızlık, Dönem Not Fişi gibi
// SADECE yazdırmayı yatay yapmak için `belgeAracCubugu(ad, true)` çağıran
// (özel bir Excel fonksiyonu OLMAYAN) her ekran, bu yüzden "Excel Olarak
// İndir"e tıklanınca kendi tablosu yerine YANLIŞLIKLA bu fonksiyonun
// S.teachers/S.schedule'dan ürettiği Öğretmen Programı'nı indiriyordu —
// kullanıcı Devamsızlık'ı indirmek isteyip Ders Programı dosyası aldı,
// gerçek indirilen dosyada bulundu. Artık tamamen ayrı, kendi adıyla
// çağrılan bir fonksiyon; "landscape" sadece yazdırma yönünü etkiliyor.
function indirProgramlarScheduleExcel(dosyaAdi) {
  (async () => {
    const belge = belgeAraci();
    if (!belge) { alert("Excel olarak indirme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
    const blocks = extractProgramlarScheduleForExcel();
    if (blocks.length === 0) { alert("Bu sayfada indirilecek bir tablo bulunamadı."); return; }
    const path = await belge.exportScheduleExcel(guvenliDosyaAdi(dosyaAdi) + ".xlsx", blocks);
    if (path) alert("Excel olarak kaydedildi:\n" + path);
  })();
}
async function exportCurrentViewAsExcel(dosyaAdi) {
  const belge = belgeAraci();
  if (!belge) { alert("Excel olarak indirme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  const tables = extractPrintTables().filter(t => t.rows.length > 0);
  if (tables.length === 0) { alert("Bu sayfada indirilecek bir tablo bulunamadı."); return; }
  const sheets = tables.map((t, i) => ({ name: t.name || (tables.length > 1 ? "Tablo " + (i + 1) : "Sayfa1"), rows: t.rows }));
  const path = await belge.exportExcel(guvenliDosyaAdi(dosyaAdi) + ".xlsx", sheets);
  if (path) alert("Excel olarak kaydedildi:\n" + path);
}
async function exportCurrentViewAsWord(dosyaAdi, landscape) {
  const belge = belgeAraci();
  if (!belge) { alert("Word olarak indirme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  const area = document.querySelector(".print-area");
  if (!area) { alert("Bu sayfada indirilecek bir belge içeriği bulunamadı."); return; }
  // Word'ün HTML görüntüleyicileri (özellikle mobil) ".no-print{display:none}"
  // kuralını her zaman uygulamayabiliyor — o yüzden ekrana-özel öğeleri
  // (eski başlık, butonlar, lejant) CSS'e güvenmeden DOM'dan fiilen siliyoruz.
  const clone = area.cloneNode(true);
  clone.querySelectorAll(".no-print").forEach(el => el.remove());
  const html = clone.innerHTML;
  if (!html.trim()) { alert("Bu sayfada indirilecek bir belge içeriği bulunamadı."); return; }
  const path = await belge.exportWord(guvenliDosyaAdi(dosyaAdi) + ".doc", html, !!landscape);
  if (path) alert("Word olarak kaydedildi:\n" + path);
}
let indirMenuDosyaAdi = "";
let indirMenuLandscape = false;
/* Bazı modüllerin (Günlük/Yıllık Plan, Norm Kadro) ekrandaki print-area'dan
   kopyalamak yerine S'ten daha zengin, resmi şablona uygun bir Excel
   üreten kendi özel fonksiyonu var (örn. indirGunlukPlanExcel). Bu fonksiyon
   adı veriliyorsa "Excel Olarak İndir" onu çağırır, PDF/Word yine genel
   exportCurrentViewAsPdf/Word'ü kullanır — hiçbir mevcut özel Excel
   fonksiyonuna dokunmadan PDF/Word eksiğini tamamlar. */
let indirMenuOzelExcelFn = null;
function toggleIndirMenu(dosyaAdi, landscape, ozelExcelFn) {
  indirMenuDosyaAdi = dosyaAdi;
  indirMenuLandscape = !!landscape;
  indirMenuOzelExcelFn = ozelExcelFn || null;
  const menu = document.getElementById("indir-menu");
  if (!menu) return;
  const willOpen = menu.style.display !== "block";
  document.querySelectorAll(".indir-menu").forEach(m => { m.style.display = "none"; });
  menu.style.display = willOpen ? "block" : "none";
}
function runIndirOption(format) {
  document.querySelectorAll(".indir-menu").forEach(m => { m.style.display = "none"; });
  if (format === "pdf") exportCurrentViewAsPdf(indirMenuDosyaAdi, indirMenuLandscape);
  else if (format === "excel") {
    if (indirMenuOzelExcelFn && typeof window[indirMenuOzelExcelFn] === "function") window[indirMenuOzelExcelFn](indirMenuDosyaAdi);
    else exportCurrentViewAsExcel(indirMenuDosyaAdi);
  }
  else if (format === "word") exportCurrentViewAsWord(indirMenuDosyaAdi, indirMenuLandscape);
}
document.addEventListener("click", (e) => {
  if (!e.target.closest(".indir-dropdown")) {
    document.querySelectorAll(".indir-menu").forEach(m => { m.style.display = "none"; });
  }
});
function belgeAracCubugu(dosyaAdi, landscape, ozelExcelFn) {
  // Sadece "Yazdır" butonuna tıklanınca yön ayarlamak, kullanıcı tarayıcının
  // kendi Ctrl+P / Yazdır menüsünü kullanırsa (bizim butonumuza hiç
  // dokunmadan) hep eski/varsayılan (dikey) ayarda kalıyordu. Bu araç
  // çubuğu HER render edildiğinde (yani bu belge ekrandayken) sayfa
  // yönünü de hemen ayarlıyoruz — böylece yazdırma nasıl tetiklenirse
  // tetiklensin (buton, Ctrl+P, tarayıcı menüsü) her zaman doğru yönde.
  setPrintOrientationOverride(!!landscape);
  return `<div class="row no-print" style="margin-top:10px;">
    <button class="btn primary" onclick="printCurrentView(${landscape ? "true" : "false"})">Yazdır</button>
    <div class="indir-dropdown">
      <button class="btn" onclick="toggleIndirMenu('${jsq(dosyaAdi)}', ${landscape ? "true" : "false"}, ${ozelExcelFn ? `'${jsq(ozelExcelFn)}'` : "null"})">İndir ▾</button>
      <div id="indir-menu" class="indir-menu">
        <div onclick="runIndirOption('pdf')">PDF Olarak Kaydet</div>
        <div onclick="runIndirOption('excel')">Excel Olarak İndir</div>
        <div onclick="runIndirOption('word')">Word Olarak İndir</div>
      </div>
    </div>
  </div>`;
}
/* ---- Sekme Dropdown (genel amaçlı) ----
   Çok sayıda seçenek olduğunda (sınıf, ay, ders listesi vb.) yan yana
   dizilmiş onlarca buton yerine, İndir menüsüyle aynı mantıkta tek bir
   açılır/kapanır liste gösterir: butona tıklayınca seçenekler alt alta
   açılır, bir seçenek tıklanınca ya da dışarı tıklanınca kapanır. */
document.addEventListener("click", (e) => {
  if (!e.target.closest(".tab-dropdown")) {
    document.querySelectorAll(".tab-dropdown-menu.show").forEach(m => m.classList.remove("show"));
  }
});
function toggleTabDropdown(groupId) {
  const menu = document.getElementById("tabdd-" + groupId);
  if (!menu) return;
  const willOpen = !menu.classList.contains("show");
  document.querySelectorAll(".tab-dropdown-menu.show").forEach(m => m.classList.remove("show"));
  if (willOpen) menu.classList.add("show");
}
function sekmeDropdown(groupId, secenekler, aktifDeger, onSelectExprSablonu) {
  const aktif = secenekler.find(s => String(s.value) === String(aktifDeger));
  const items = secenekler.map(s => {
    const expr = onSelectExprSablonu.split("{v}").join(jsq(s.value));
    return `<div class="tab-dropdown-item ${String(s.value) === String(aktifDeger) ? 'active' : ''}" onclick="${expr}; toggleTabDropdown('${jsq(groupId)}');">${escHtml(s.label)}</div>`;
  }).join("");
  return `<div class="tab-dropdown no-print">
    <button class="btn primary" onclick="toggleTabDropdown('${jsq(groupId)}')">${escHtml(aktif ? aktif.label : "Seçiniz")} ▾</button>
    <div id="tabdd-${groupId}" class="tab-dropdown-menu">${items || '<div class="tab-dropdown-item small">Seçenek yok</div>'}</div>
  </div>`;
}
function belgeYazdirmaBasligi(altBaslik, alanGoster) {
  // Kullanıcı isteği: yazdırmada ne tarih/saat ne de gereksiz tekrar olsun —
  // sadece okul/alan adı ve belgenin kendi başlığı, ortalanmış ve tutarlı.
  // alanGoster varsayılan true — sadece karma-alan işletmeler için (Dönem
  // Not Fişi "Boş, Alan Belirtilmeden" şablonu) false geçilip Alan satırı
  // bilerek basılmıyor (belge o işletmedeki HERHANGİ bir alanın öğrencisi
  // için kullanılabilsin diye, kullanıcı isteği 2026 Aralık).
  const k = S.kurumBilgileri;
  return `<div class="print-doc-header print-only">
    ${k.logo ? `<img src="${k.logo}" class="logo">` : ""}
    <div class="okul">${escHtml(k.okulAdi)}</div>
    ${k.alanAdi && alanGoster !== false ? `<div class="alan">${escHtml(k.alanAdi)}</div>` : ""}
    ${altBaslik ? `<div class="baslik">${escHtml(altBaslik)}</div>` : ""}
  </div>`;
}

/* ---- Yıllık Plan / Günlük Plan (Eski Sistem / Maarif Model) ---- */
function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function nlToBr(s) { return escHtml(s).replace(/\n/g, "<br>"); }

function selectPlanEntry(kind, id) { activePlanEntryId[kind] = id; renderMain(); }
// Eski Sistem'in 5 alanlı (kazanım/konu/yöntem/araç/değerlendirme) şekliyle
// Maarif Model'in 12 alanlı (ünite-tema/konu/öğrenme çıktıları/süreç
// bileşenleri/ölçme-değerlendirme/SDB/değerler/okuryazarlık/belirli gün ve
// haftalar/farklılaştırma/okul temelli planlama + haftalık ders saati notu)
// şekli birbirinden tamamen ayrı — hangi plan hangi sisteme aitse o şekli
// kullanır, eski planlar hiçbir şekilde etkilenmez.
function bosYillikHaftaIcerik(sistem) {
  if (sistem === "maarif") {
    return {
      dersSaatiNot: "", uniteTema: "", konu: "", ogrenmeCiktilari: "", surecBilesenleri: "",
      olcmeDegerlendirme: "", egilimler: "", sdb: "", degerler: "", okuryazarlik: "",
      beceriGrubu: "", belirliGunHafta: "", uygulamaFaaliyetleri: "",
      farklilastirma: "", okulTemelliPlanlama: ""
    };
  }
  return { kazanimlar: "", konular: "", yontem: "", arac: "", degerlendirme: "" };
}
function updateYillikHaftaIcerik(id, haftaNo, field, value) {
  const p = S.yillikPlanlar.find(x => x.id === id);
  if (!p) return;
  if (!p.haftaIcerik[haftaNo]) p.haftaIcerik[haftaNo] = bosYillikHaftaIcerik(p.sistem);
  p.haftaIcerik[haftaNo][field] = value;
}
function updateGunlukHaftaIcerik(id, haftaNo, field, value) {
  const p = S.gunlukPlanlar.find(x => x.id === id);
  if (!p) return;
  if (!p.haftaIcerik[haftaNo]) p.haftaIcerik[haftaNo] = { konu: "", kazanim: "", giris: "", gelisme: "", sonuc: "", yontem: "", arac: "", olcme: "" };
  p.haftaIcerik[haftaNo][field] = value;
}
// Yıllık Plan ve Günlük Plan aynı haftanın konusunu/kazanımını/yöntemini
// ayrı ayrı elle yazdırıyordu — gerçek bir zaman kaybı. Eşleştirme,
// mergePlanImportResult'ın (Excel içe aktarımı) kullandığı AYNI ders+sınıf
// (büyük/küçük harf duyarsız) anahtarıyla yapılır.
function yillikPlanEslesenBul(gunlukPlan) {
  const dersNorm = (gunlukPlan.ders || "").toLocaleLowerCase("tr-TR").trim();
  const sinifNorm = (gunlukPlan.sinif || "").toLocaleLowerCase("tr-TR").trim();
  return S.yillikPlanlar.find(x => (x.ders || "").toLocaleLowerCase("tr-TR").trim() === dersNorm && (x.sinif || "").toLocaleLowerCase("tr-TR").trim() === sinifNorm) || null;
}
// Tek yönlü (Yıllık → Günlük), her hafta için elle tetiklenen bir kopyalama
// — otomatik/sessiz bir senkron DEĞİL, bu yüzden geri senkron yok ve
// kullanıcı her zaman üzerine elle düzenleme yapabilir.
function gunlukHaftayiYilliktanKopyala(gunlukId, haftaNo) {
  const gp = S.gunlukPlanlar.find(x => x.id === gunlukId);
  if (!gp) return;
  const yp = yillikPlanEslesenBul(gp);
  if (!yp) { alert('Bu ders + sınıf için eşleşen bir Yıllık Plan bulunamadı — önce Yıllık Plan\'da aynı ders ve sınıfı oluşturun.'); return; }
  if (yp.sistem === "maarif") { alert("Bu dersin Yıllık Planı Maarif Model yapısında — Günlük Plan'a kopyalama şu an sadece Eski Sistem planlarda destekleniyor."); return; }
  const yic = yp.haftaIcerik[haftaNo];
  if (!yic || !(yic.konular || yic.kazanimlar || yic.yontem || yic.arac || yic.degerlendirme)) {
    alert("Yıllık Plan'da bu haftaya ait içerik henüz girilmemiş.");
    return;
  }
  if (!confirm("Bu haftanın Konu/Kazanım/Yöntem/Araç/Ölçme-Değerlendirme alanları Yıllık Plan'dakiyle değiştirilecek (Giriş/Gelişme/Sonuç etkilenmez). Devam edilsin mi?")) return;
  if (!gp.haftaIcerik[haftaNo]) gp.haftaIcerik[haftaNo] = { konu: "", kazanim: "", giris: "", gelisme: "", sonuc: "", yontem: "", arac: "", olcme: "" };
  const gic = gp.haftaIcerik[haftaNo];
  gic.konu = yic.konular || "";
  gic.kazanim = yic.kazanimlar || "";
  gic.yontem = yic.yontem || "";
  gic.arac = yic.arac || "";
  gic.olcme = yic.degerlendirme || "";
  save(); renderMain();
}
function setGunlukDersGunu(id, value) {
  const p = S.gunlukPlanlar.find(x => x.id === id);
  if (!p) return;
  p.dersGunu = value;
  save(); renderMain();
}
function deletePlanEntry(kind, id) {
  if (!confirm("Bu plan silinsin mi? Bu işlem geri alınamaz.")) return;
  if (kind === "yillik") S.yillikPlanlar = S.yillikPlanlar.filter(x => x.id !== id);
  else S.gunlukPlanlar = S.gunlukPlanlar.filter(x => x.id !== id);
  if (activePlanEntryId[kind] === id) activePlanEntryId[kind] = null;
  save();
  renderMain();
}
/* Sınıf seçilince Ders alanı, o sınıfa Ders Programı'ndan gerçekten atanmış
   derslerden seçime dönüşür (Performans/Dönem Raporları'ndaki aynı desen);
   atama yoksa (örn. henüz program kurulmamış bir sınıf) serbest metne düşer.
   Her iki durumda da aynı "ap-ders" id'si kullanılır, böylece
   saveNewPlanEntry/saveEditedPlanEntry hiçbir değişiklik gerektirmez. */
function planDersAlaniHtml(mevcutSinif, mevcutDers) {
  const cls = S.classes.find(c => c.name === mevcutSinif);
  const dersler = cls ? assignedCoursesForClass(cls) : [];
  if (!dersler.length) return `<input type="text" id="ap-ders" value="${escHtml(mevcutDers || "")}" placeholder="Ders adı" style="width:100%">`;
  return `<select id="ap-ders" style="width:100%">
    <option value="">— seçin —</option>
    ${dersler.map(d => `<option value="${escHtml(d.name)}" ${mevcutDers === d.name ? "selected" : ""}>${escHtml(d.name)}</option>`).join("")}
    ${mevcutDers && !dersler.some(d => d.name === mevcutDers) ? `<option value="${escHtml(mevcutDers)}" selected>${escHtml(mevcutDers)} (mevcut)</option>` : ""}
  </select>`;
}
function apSinifDegisti() {
  const sinif = document.getElementById("ap-sinif").value;
  const dersAlani = document.getElementById("ap-ders-alani");
  if (dersAlani) dersAlani.innerHTML = planDersAlaniHtml(sinif, "");
}
function addPlanEntry(kind) {
  const root = document.getElementById("modal-root");
  const siniflar = ogrenciListesiSiniflari();
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:400px;">
        <h3>Yeni ${kind === 'yillik' ? 'Yıllık' : 'Günlük'} Plan Ekle</h3>
        <label class="small">Sınıf</label>
        <select id="ap-sinif" style="width:100%" onchange="apSinifDegisti()">
          <option value="">— seçin —</option>
          ${siniflar.map(s => `<option value="${escHtml(s)}">${escHtml(s)}</option>`).join("")}
        </select>
        <label class="small">Ders Adı</label>
        <div id="ap-ders-alani">${planDersAlaniHtml("", "")}</div>
        <label class="small">Alan/Dal</label><input type="text" id="ap-alandal" value="${escHtml(S.kurumBilgileri.alanAdi || '')}" style="width:100%">
        <label class="small">Ders Saati</label><input type="text" id="ap-dershaat" style="width:100%">
        ${kind === 'gunluk' ? `<label class="small">Öğretmen</label><input type="text" id="ap-ogretmen" style="width:100%">
        <label class="small">Ders Günü</label>${gunlukDersGunuSecici("ap-dersgunu", "")}` : ''}
        <div class="row">
          <button class="btn primary" onclick="saveNewPlanEntry('${kind}')">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewPlanEntry(kind) {
  const ders = document.getElementById("ap-ders").value.trim();
  const sinif = document.getElementById("ap-sinif").value.trim();
  if (!ders || !sinif) { alert("Ders adı ve sınıf girin."); return; }
  const alanDal = document.getElementById("ap-alandal").value.trim();
  const dersSaati = document.getElementById("ap-dershaat").value.trim();
  const sistem = activePlanSistem;
  if (kind === "yillik") {
    const p = { id: uid("yp"), ders, sinif, alanDal, dersSaati, sistem, haftaIcerik: {} };
    S.yillikPlanlar.push(p);
    activePlanEntryId.yillik = p.id;
    planKademeyiGirdiyeSenkronizeEt("yillik", p);
  } else {
    const ogretmen = document.getElementById("ap-ogretmen").value.trim();
    const dersGunu = document.getElementById("ap-dersgunu").value.trim();
    const p = { id: uid("gp"), ders, sinif, ogretmen, alanDal, dersSaati, dersGunu, sistem, haftaIcerik: {} };
    S.gunlukPlanlar.push(p);
    activePlanEntryId.gunluk = p.id;
    planKademeyiGirdiyeSenkronizeEt("gunluk", p);
  }
  save(); closeModal(); renderMain();
}
function editPlanEntryMeta(kind, id) {
  const p = (kind === "yillik" ? S.yillikPlanlar : S.gunlukPlanlar).find(x => x.id === id);
  if (!p) return;
  const root = document.getElementById("modal-root");
  const siniflar = ogrenciListesiSiniflari();
  const sinifListesiNihai = (p.sinif && !siniflar.includes(p.sinif)) ? [p.sinif, ...siniflar] : siniflar;
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:400px;">
        <h3>Plan Bilgilerini Düzenle</h3>
        <label class="small">Sınıf</label>
        <select id="ap-sinif" style="width:100%" onchange="apSinifDegisti()">
          ${sinifListesiNihai.map(s => `<option value="${escHtml(s)}" ${p.sinif === s ? "selected" : ""}>${escHtml(s)}</option>`).join("")}
        </select>
        <label class="small">Ders Adı</label>
        <div id="ap-ders-alani">${planDersAlaniHtml(p.sinif, p.ders)}</div>
        <label class="small">Alan/Dal</label><input type="text" id="ap-alandal" value="${escHtml(p.alanDal || '')}" style="width:100%">
        <label class="small">Ders Saati</label><input type="text" id="ap-dershaat" value="${escHtml(p.dersSaati || '')}" style="width:100%">
        ${kind === 'gunluk' ? `<label class="small">Öğretmen</label><input type="text" id="ap-ogretmen" value="${escHtml(p.ogretmen || '')}" style="width:100%">
        <label class="small">Ders Günü</label>${gunlukDersGunuSecici("ap-dersgunu", p.dersGunu || "")}` : ''}
        <div class="row">
          <button class="btn primary" onclick="saveEditedPlanEntry('${kind}','${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveEditedPlanEntry(kind, id) {
  const p = (kind === "yillik" ? S.yillikPlanlar : S.gunlukPlanlar).find(x => x.id === id);
  if (!p) return;
  const ders = document.getElementById("ap-ders").value.trim();
  const sinif = document.getElementById("ap-sinif").value.trim();
  if (!ders || !sinif) { alert("Ders adı ve sınıf girin."); return; }
  p.ders = ders;
  p.sinif = sinif;
  p.alanDal = document.getElementById("ap-alandal").value.trim();
  p.dersSaati = document.getElementById("ap-dershaat").value.trim();
  if (kind === "gunluk") {
    p.ogretmen = document.getElementById("ap-ogretmen").value.trim();
    p.dersGunu = document.getElementById("ap-dersgunu").value.trim();
  }
  planKademeyiGirdiyeSenkronizeEt(kind, p);
  save(); closeModal(); renderMain();
}
function planiYeniYilaKopyala(kind, id) {
  const p = (kind === "yillik" ? S.yillikPlanlar : S.gunlukPlanlar).find(x => x.id === id);
  if (!p) return;
  const kopya = JSON.parse(JSON.stringify(p));
  kopya.id = uid(kind === "yillik" ? "yp" : "gp");
  let mesaj;
  if (kind === "yillik") {
    S.yillikPlanlar.push(kopya);
    mesaj = "Plan kopyalandı. Tarihler her zaman Çalışma Yılı sekmesindeki güncel haftalardan otomatik geliyor, ayrıca bir şey yapmanıza gerek yok — kazanım/konu/yöntem içeriği aynen korundu, gerekirse gözden geçirin.";
  } else {
    S.gunlukPlanlar.push(kopya);
    mesaj = "Plan kopyalandı. Tarihler her zaman Çalışma Yılı sekmesindeki güncel haftalardan ve Ders Günü seçiminden otomatik geliyor, ayrıca bir şey yapmanıza gerek yok — içerik aynen korundu, gerekirse gözden geçirin.";
  }
  activePlanEntryId[kind] = kopya.id;
  planKademeyiGirdiyeSenkronizeEt(kind, kopya);
  save();
  renderMain();
  alert(mesaj);
}
function mergePlanImportResult(result) {
  // İçe aktarılan bir ders zaten sistemde varsa sınıflandırması (Maarif
  // Model / Eski Sistem) korunur, sadece içeriği güncellenir. Tamamen
  // yeni bir ders ise şu an hangi sekmedeyseniz (activePlanSistem) o
  // sisteme eklenir — yani "Maarif Model" sekmesindeyken yüklediğiniz
  // yeni müfredat dosyası doğrudan Maarif Model'e yazılır.
  if (result.takvim) S.akademikTakvim = result.takvim;
  let yillik = 0, gunluk = 0;
  (result.yillikPlanlar || []).forEach(p => {
    const existing = S.yillikPlanlar.find(x => x.ders.toLowerCase() === p.ders.toLowerCase() && x.sinif.toLowerCase() === p.sinif.toLowerCase());
    if (existing) { const sistem = existing.sistem; Object.assign(existing, p); existing.sistem = sistem; }
    else S.yillikPlanlar.push(Object.assign({ id: uid("yp") }, p, { sistem: activePlanSistem }));
    yillik++;
  });
  (result.gunlukPlanlar || []).forEach(p => {
    const existing = S.gunlukPlanlar.find(x => x.ders.toLowerCase() === p.ders.toLowerCase() && x.sinif.toLowerCase() === p.sinif.toLowerCase());
    if (existing) { const sistem = existing.sistem; Object.assign(existing, p); existing.sistem = sistem; }
    else S.gunlukPlanlar.push(Object.assign({ id: uid("gp") }, p, { sistem: activePlanSistem }));
    gunluk++;
  });
  return { yillik, gunluk };
}
function importPlanFromExcel() {
  const belge = belgeAraci();
  if (!belge) { alert("Excel yükleme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  belge.openXlsxDialog().then(filePath => {
    if (!filePath) return;
    belge.importPlanXlsx(filePath).then(result => {
      const eklenen = mergePlanImportResult(result);
      if (eklenen.yillik === 0 && eklenen.gunluk === 0 && !result.takvim) {
        alert("Bu dosyada tanıdığım bir Yıllık Plan / Günlük Plan / Takvim sayfası bulunamadı.");
        return;
      }
      save();
      renderMain();
      const parcalar = [];
      if (eklenen.yillik) parcalar.push(eklenen.yillik + " yıllık plan");
      if (eklenen.gunluk) parcalar.push(eklenen.gunluk + " günlük plan");
      if (result.takvim) parcalar.push("akademik takvim (" + result.takvim.haftalar.length + " hafta)");
      alert("Yüklendi: " + parcalar.join(", ") + ".");
    }).catch(e => alert("Yükleme hatası: " + e.message));
  });
}
/* İşgünü takvimi (Eylül-Haziran, hangi gün hangi haftanın günü) saf
   tarih hesabıyla üretilir — öğretim yılı yazıldığı an otomatik
   çıkar, elle veri girmeye gerek yok. */
function isguluTakvimiOlustur(ogretimYili) {
  const m = /(\d{4})/.exec(ogretimYili || "");
  if (!m) return null;
  const baslangicYili = Number(m[1]);
  const aylar = [
    { ad: "EYLÜL", yil: baslangicYili, ay: 9 }, { ad: "EKİM", yil: baslangicYili, ay: 10 },
    { ad: "KASIM", yil: baslangicYili, ay: 11 }, { ad: "ARALIK", yil: baslangicYili, ay: 12 },
    { ad: "OCAK", yil: baslangicYili + 1, ay: 1 }, { ad: "ŞUBAT", yil: baslangicYili + 1, ay: 2 },
    { ad: "MART", yil: baslangicYili + 1, ay: 3 }, { ad: "NİSAN", yil: baslangicYili + 1, ay: 4 },
    { ad: "MAYIS", yil: baslangicYili + 1, ay: 5 }, { ad: "HAZİRAN", yil: baslangicYili + 1, ay: 6 }
  ];
  const gunler = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
  // Orijinal dosyanın kendi formülüyle (TAKVİM sayfası) birebir aynı mantık:
  // her ayın 1'inin içinde bulunduğu haftanın Pazartesi'sinden başlayarak
  // 6 haftalık bir ızgara kurulur, sütun = hafta sırası (0-5), satır = gün.
  // Böylece aynı hafta her zaman aynı sütuna denk gelir — bir önceki
  // sürüm sayıları art arda sıkıştırıyordu (sıralı liste), bu da mesela
  // Salı'nın 1. haftası ile Pazartesi'nin 1. haftasının aynı sütunda
  // görünmemesine (haftaların hizasının kaymasına) yol açıyordu.
  const grid = gunler.map(() => aylar.map(() => []));
  aylar.forEach((ayInfo, ayIdx) => {
    const ilkGun = new Date(ayInfo.yil, ayInfo.ay - 1, 1);
    const ilkGunHaftaGunu = ilkGun.getDay();
    const isoGun = ilkGunHaftaGunu === 0 ? 6 : ilkGunHaftaGunu - 1; // 0=Pazartesi..6=Pazar
    const haftaBaslangici = new Date(ayInfo.yil, ayInfo.ay - 1, 1 - isoGun);
    for (let k = 0; k < 6; k++) {
      for (let r = 0; r < 7; r++) {
        const tarih = new Date(haftaBaslangici.getFullYear(), haftaBaslangici.getMonth(), haftaBaslangici.getDate() + k * 7 + r);
        if (tarih.getMonth() === ayInfo.ay - 1 && tarih.getFullYear() === ayInfo.yil) {
          grid[r][ayIdx][k] = tarih.getDate();
        }
      }
    }
  });
  return { aylar, gunler, grid };
}
function renderIsguluTakvimi(ogretimYili) {
  const takvim = isguluTakvimiOlustur(ogretimYili);
  if (!takvim) return "";
  // Her ay/gün için tarihler ayrı hücrelere dağıtılıyor (virgülle sıkıştırılmış
  // tek hücre yerine) — hangi haftanın hangi günü neye denk geldiği daha net
  // görünsün diye. 6 sütun: bir ay en fazla 6 takvim haftasına yayılabilir.
  const SLOTS = 6;
  const AYLAR_PER_ROW = 5;
  const gruplar = [];
  for (let i = 0; i < takvim.aylar.length; i += AYLAR_PER_ROW) gruplar.push(takvim.aylar.slice(i, i + AYLAR_PER_ROW));
  const gruplarHtml = gruplar.map(ayGrubu => {
    const baslikSatiri = `<tr><th>Günler</th>${ayGrubu.map(a => `<th colspan="${SLOTS}">${escHtml(a.ad)} ${a.yil}</th>`).join("")}</tr>`;
    const gunSatirlari = takvim.gunler.map((gun, gunIdx) => {
      // Pazar (hafta tatili) kırmızı, diğer günler laciverdimsi mavi —
      // hangi günün hafta sonu olduğu bir bakışta ayırt edilsin diye.
      const renk = gun === "Pazar" ? "#C0392B" : "#1B4F8C";
      const hucreler = ayGrubu.map(a => {
        const ayIdx = takvim.aylar.indexOf(a);
        const gunler = takvim.grid[gunIdx][ayIdx] || [];
        let out = "";
        for (let k = 0; k < SLOTS; k++) out += `<td style="text-align:center;color:${gunler[k] ? renk : 'inherit'};font-weight:${gunler[k] ? '600' : '400'};">${gunler[k] || ""}</td>`;
        return out;
      }).join("");
      return `<tr><td style="font-weight:600;white-space:nowrap;">${escHtml(gun)}</td>${hucreler}</tr>`;
    }).join("");
    return baslikSatiri + gunSatirlari;
  }).join(`<tr><td colspan="${1 + AYLAR_PER_ROW * SLOTS}" style="border:none;height:6px;"></td></tr>`);
  return `
  <div class="card print-no-break" style="overflow-x:auto;">
    <h3 class="print-only" style="text-align:center;">${escHtml(ogretimYili)} EĞİTİM-ÖĞRETİM YILI İŞGÜNÜ TAKVİMİ</h3>
    <h3 class="no-print">İşgünü Takvimi</h3>
    <table style="font-size:9.5px;">
      <tbody>${gruplarHtml}</tbody>
    </table>
  </div>`;
}
function renderOnemliGunlerTablosu(onemliGunler) {
  const og = onemliGunler || { d1: [], d2: [] };
  // İki tablo yan yana iki ayrı <table> olduğu için, her biri sütun
  // genişliğini KENDİ içeriğine göre otomatik hesaplıyordu — biri diğerinden
  // daha uzun etiketler/tarihler içerince iki tablonun sütun sınırları
  // hizadan kayıyordu. Aynı colgroup yüzdesini ikisine de vererek hizayı
  // zorunlu kılıyoruz.
  const colgroup = `<colgroup><col style="width:62%"><col style="width:38%"></colgroup>`;
  const satir = (etiketler, degerler) => etiketler.map((etiket, i) => `<tr><td>${escHtml(etiket)}</td><td>${escHtml(degerler[i] || '-')}</td></tr>`).join("");
  return `
  <table class="print-no-break" style="table-layout:fixed;width:100%;border:none;margin-top:10px;"><colgroup><col style="width:50%"><col style="width:2%"><col style="width:48%"></colgroup><tr>
    <td style="border:none;padding:0;vertical-align:top;"><table style="table-layout:fixed;">${colgroup}<thead><tr><th colspan="2">1. DÖNEM ÖNEMLİ GÜN VE HAFTALAR</th></tr></thead><tbody>${satir(ONEMLI_GUNLER_D1_ETIKETLERI, og.d1 || [])}</tbody></table></td>
    <td style="border:none;padding:0;"></td>
    <td style="border:none;padding:0;vertical-align:top;"><table style="table-layout:fixed;">${colgroup}<thead><tr><th colspan="2">2. DÖNEM ÖNEMLİ GÜN VE HAFTALAR</th></tr></thead><tbody>${satir(ONEMLI_GUNLER_D2_ETIKETLERI, og.d2 || [])}</tbody></table></td>
  </tr></table>`;
}
// Haftalık plan tablosu artık S.akademikTakvim.haftalar'ı (Çalışma Yılı
// sekmesindeki tek doğru kaynağı) doğrudan okuyarak satırları üretir —
// tarih/tatil bilgisi hiçbir zaman planın kendi kopyasında tutulmaz, bu
// yüzden Çalışma Yılı'ndaki bir tarihi değiştirmek anında tüm derslere
// yansır. Her plan sadece haftaIcerik[haftaNo] altında o haftanın
// kazanım/konu/yöntem/araç/değerlendirme metnini saklar.
function renderYillikHaftaTablosu(p) {
  const haftalar = (S.akademikTakvim && Array.isArray(S.akademikTakvim.haftalar)) ? S.akademikTakvim.haftalar : [];
  if (!haftalar.length) {
    return `<div class="card small no-print" style="text-align:center;padding:24px 16px;">
      Önce <b>Çalışma Yılı</b> sekmesinden haftalık ders takvimini oluşturun — bu tablo oradaki haftaları otomatik kullanacak.
    </div>`;
  }
  const alan = (h, field) => {
    const ic = p.haftaIcerik[h.no] || {};
    return `<td><textarea class="no-print" rows="3" style="width:100%;border:none;resize:vertical;font-family:inherit;font-size:11.5px;" oninput="updateYillikHaftaIcerik('${p.id}',${h.no},'${field}',this.value)" onblur="save()">${escHtml(ic[field] || "")}</textarea><div class="print-only">${nlToBr(ic[field] || "")}</div></td>`;
  };
  const rows = haftalar.map(h => {
    if (h.tatilMi) {
      return `<tr>
        <td style="white-space:nowrap;">${escHtml(h.tarihAraligi)}</td>
        <td colspan="5" style="text-align:center;font-weight:600;background:var(--panel-2);">${escHtml(h.tatilAdi || "TATİL")}</td>
      </tr>`;
    }
    return `<tr>
      <td style="white-space:nowrap;">${escHtml(h.tarihAraligi)}</td>
      ${alan(h, "kazanimlar")}${alan(h, "konular")}${alan(h, "yontem")}${alan(h, "arac")}${alan(h, "degerlendirme")}
    </tr>`;
  }).join("");
  return `<div class="card" style="overflow-x:auto;">
    <table style="width:100%;"><thead><tr><th style="width:90px;">Tarih</th><th>Kazanımlar</th><th>Konular</th><th>Öğrenme-Öğretme Yöntem ve Teknikleri</th><th>Kullanılan Eğitim Teknolojileri, Araç ve Gereçler</th><th>Değerlendirme</th></tr></thead>
    <tbody>${rows}</tbody></table>
  </div>`;
}
// Türkiye Yüzyılı Maarif Modeli'nin yeni yıllık plan şablonu — 12 içerik
// alanı (bkz. bosYillikHaftaIcerik). Tarih/tatil bilgisi Eski Sistem'le
// aynı şekilde S.akademikTakvim'den canlı okunur, sadece içerik alanları
// farklı. Sütun sayısı fazla olduğu için (12) sayfa yatay kaydırılabilir —
// app genelindeki otomatik yatay kaydırma butonları burada da çalışır.
// (2027 Ocak, ikinci resmi eğitim sonrası) Kullanıcının eğitimde gördüğü
// GERÇEK MEB Maarif Model şablonu — ilk eğitimde görülen örnekten (bir
// önceki yorum bloğu, "ÖĞRENME ÇIKTILARI VE SÜREÇ BİLEŞENLERİ" / "ÜNİTE-
// TEMA" gibi) FARKLI ve daha ayrıntılı çıktı: resmi sütun adları SÜRE
// (Hafta/Ders Saati) → ÖĞRENME BİRİMİ/MODÜL - KONU (İÇERİK ÇERÇEVESİ) →
// ÖĞRENME ÇIKTISI GRUBU → ÖĞRENME KANITLARI (ÖLÇME DEĞERLENDİRME) →
// EĞİLİMLER → PROGRAMLAR ARASI BİLEŞENLER (SDB/Değerler/Okuryazarlık) →
// BECERİLERARASI İLİŞKİLER → BELİRLİ GÜN VE HAFTALAR. "Eğilimler" ve
// "Beceriler Arası İlişkiler" resmi Ders Bilgi Formu'nda da ayrı başlıklar
// olarak geçiyor (bkz. DBF PDF'lerinin "1.2 Uygulamaya İlişkin Esaslar"
// bölümü) — uydurma değil. Farklılaştırma bu şablonda haftalık ızgarada
// YOK (kullanıcı onayladı) — EKLER bölümüne taşındı (bkz.
// renderYillikPlanMaarifFarklilastirmaEkleri), tıpkı daha önce ters
// çevrilen "EKLER'e ayır" kararının Farklılaştırma'ya özel olarak GERİ
// dönmesi gibi (Ölçme-Değerlendirme ise ızgarada kalıyor, sadece adı
// "Öğrenme Kanıtları" oldu). Öğrenme Çıktıları ve Süreç Bileşenleri hâlâ
// İKİ AYRI veri alanı (ogrenmeCiktilari/surecBilesenleri, bağımsız
// düzenlenebilir) ama tek bir "Öğrenme Çıktısı Grubu" görsel sütununda
// BİRLİKTE gösteriliyor (bkz. alan() içindeki özel durum) — resmi
// şablonda da tek sütun. UYGULAMA FAALİYETLERİ/ETKİNLİKLER artık bu
// listede YOK — bkz. renderYillikHaftaTablosuMaarif'in sonundaki
// "faaliyetSatiri" açıklaması (2026 Aralık, ÜÇÜNCÜ düzeltme: gerçek basılı
// PDF çıktısı görüldükten sonra ızgaradan tam genişlikli bir satıra
// taşındı).
const MAARIF_YILLIK_ALANLAR = [
  ["dersSaatiNot", "Ders Saati"],
  ["uniteTema", "Öğrenme Birimi/Modül"], ["konu", "Konu (İçerik Çerçevesi)"],
  ["__ogrenmeCiktisiGrubu__", "Öğrenme Çıktısı Grubu"],
  ["olcmeDegerlendirme", "Öğrenme Kanıtları (Ölçme Değerlendirme)"],
  ["egilimler", "Eğilimler"],
  ["sdb", "Sosyal-Duygusal Öğrenme Becerileri"],
  ["degerler", "Değerler"], ["okuryazarlik", "Okuryazarlık Becerileri"],
  ["beceriGrubu", "Becerilerarası İlişkiler"],
  ["belirliGunHafta", "Belirli Gün ve Haftalar"]
];
// Günlük Plan'ın haftalık kart akışındaki "EK n" kartı (ünite sonunda,
// ders anlatımına yardımcı özet) — Yıllık Plan'ın resmi ızgarasından
// BAĞIMSIZ, kendi alan listesini taşır: Öğrenme Kanıtları zaten ana
// ızgarada görünüyor olsa da burada tekrar (ünite özeti olarak) faydalı,
// Farklılaştırma ise SADECE burada ve Yıllık Plan'ın kendi (tek alanlı)
// EKLER bölümünde görünür. renderMaarifEkKarti bu listeyi parametre
// olarak alır (iki farklı bağlamda iki farklı alan seti göstermek için).
const MAARIF_GUNLUK_EK_ALANLAR = [
  ["olcmeDegerlendirme", "Öğrenme Kanıtları (Ölçme Değerlendirme)"], ["farklilastirma", "Farklılaştırma"]
];
const MAARIF_YILLIK_EK_ALANLAR = [
  ["farklilastirma", "Farklılaştırma"]
];
// Resmi MEB Maarif Model şablonundaki İKİ SATIRLI gruplu başlık. "span" kaç
// MAARIF_YILLIK_ALANLAR sütununu (artı "Hafta" sütununu) kapsadığı, null
// başlık ise (gruplanmayan Öğrenme Çıktısı Grubu / Öğrenme Kanıtları /
// Eğilimler / Becerilerarası İlişkiler / Belirli Gün ve Haftalar / Uygulama
// Faaliyetleri gibi) rowspan=2 ile tek başına iki satır boyunca uzanır.
// Excel/diğer çıkarma yardımcıları MAARIF_YILLIK_ALANLAR'ı generic forEach
// ile gezer, ama "__ogrenmeCiktisiGrubu__" gerçek bir veri alanı değil
// (sadece ızgarada iki alanı tek sütunda göstermek için sentetik bir
// anahtar) — bu yüzden gerçek alan adlarını (ogrenmeCiktilari/
// surecBilesenleri dahil) ayrı, açık bir fonksiyonla çıkarıyoruz.
const MAARIF_HAM_ALAN_ADLARI = [
  "dersSaatiNot", "uniteTema", "konu", "ogrenmeCiktilari", "surecBilesenleri",
  "olcmeDegerlendirme", "egilimler", "sdb", "degerler", "okuryazarlik",
  "beceriGrubu", "belirliGunHafta", "uygulamaFaaliyetleri"
];
function maarifAlanlariCikar(ic) {
  const out = {};
  MAARIF_HAM_ALAN_ADLARI.forEach(field => { out[field] = ic[field] || ""; });
  return out;
}
const MAARIF_YILLIK_GRUP_BASLIKLARI = [
  { baslik: "SÜRE", span: 2 },
  { baslik: "ÖĞRENME BİRİMİ/MODÜL - KONU (İÇERİK ÇERÇEVESİ)", span: 2 },
  { baslik: null, span: 1 },
  { baslik: null, span: 1 },
  { baslik: null, span: 1 },
  { baslik: "PROGRAMLAR ARASI BİLEŞENLER", span: 3 },
  { baslik: null, span: 1 },
  { baslik: null, span: 1 }
];
// Haftaları sırayla gezip aynı üniteye (ic.uniteNo) ait haftaları tek bir
// EK'te toplar. Ünite/Tema metnine göre değil, uniteNo'ya göre
// gruplanıyor — çünkü bir ünitenin son haftasının hücresinde bir
// SONRAKİ ünitenin başlığı da önizleme olarak görünebiliyor ("1. ÜNİTE...
// \n\n2. ÜNİTE..." gibi); bu durumda metin olarak farklı görünse de
// içerik aynı üniteye ait olmaya devam ediyor. uniteNo'su olmayan özel
// haftalar (Okul Temelli Planlama*, Sosyal Etkinlik) EK listesine girmez.
function maarifUniteEkleriniHesapla(p, haftalar) {
  const ekler = [];
  const indexByUniteNo = new Map();
  haftalar.forEach(h => {
    if (h.tatilMi) return;
    const ic = p.haftaIcerik[h.no] || {};
    const uniteNo = ic.uniteNo;
    const tema = (ic.uniteTema || "").trim();
    if (uniteNo == null || !tema) return;
    if (!ic.olcmeDegerlendirme && !ic.farklilastirma) return;
    if (!indexByUniteNo.has(uniteNo)) {
      indexByUniteNo.set(uniteNo, ekler.length);
      ekler.push({ uniteNo, tema, haftaNolar: [h.no], tarihler: [h.tarihAraligi], olcmeDegerlendirme: ic.olcmeDegerlendirme || "", farklilastirma: ic.farklilastirma || "" });
    } else {
      const ek = ekler[indexByUniteNo.get(uniteNo)];
      ek.haftaNolar.push(h.no);
      ek.tarihler.push(h.tarihAraligi);
    }
  });
  return ekler;
}
function renderYillikHaftaTablosuMaarif(p) {
  const haftalar = (S.akademikTakvim && Array.isArray(S.akademikTakvim.haftalar)) ? S.akademikTakvim.haftalar : [];
  if (!haftalar.length) {
    return `<div class="card small no-print" style="text-align:center;padding:24px 16px;">
      Önce <b>Çalışma Yılı</b> sekmesinden haftalık ders takvimini oluşturun — bu tablo oradaki haftaları otomatik kullanacak.
    </div>`;
  }
  // Öğrenme Kanıtları (eski adıyla Ölçme-Değerlendirme) bir ünitenin
  // TAMAMINA ait (tek bir haftaya değil) — gerçek Ders Bilgi Formu'nda da
  // ünite başına TEK bir paragraf olarak veriliyor, hafta hafta ayrı metin
  // yok. Bu yüzden bu alana buradan yapılan bir düzenleme updateYillikUniteEki
  // ile o ünitenin BÜTÜN haftalarına birden yazılır (diğer alanlar gibi tek
  // haftaya değil), yoksa aynı ünitenin farklı haftalarında farklı metinler
  // birikir.
  // Eğilimler/Becerilerarası İlişkiler de AYNI sebepten: 3 dersin gerçek
  // Ders Bilgi Formu'ndan içerik doldurulurken görüldü ki (content-authorship
  // ajanlarının bulgusu) Eğilimler ve Becerilerarası İlişkiler resmi belgede
  // ders GENELİ için TEK bir liste (SDB/Değerler/Okuryazarlık'ın aksine,
  // haftaya/üniteye göre hiç değişmiyor) — bu yüzden onlar da updateYillikUniteEki
  // ile ünitenin TÜM haftalarına birden yazılıyor.
  // (ESKİ TASARIM, artık GEÇERLİ DEĞİL — aşağıdaki "alan" fonksiyonundaki
  // dördüncü düzeltme notuna bakın): Bu iki alan ÖNCEDEN aynı üniteye ait
  // ardışık haftalar boyunca TEK bir hücrede rowspan ile birleştiriliyordu
  // (tekrar tekrar basılmasın diye). Gerçek PDF'te bir ünite bloğu sayfa
  // ortasından bölününce rowspan'ın devamının sonraki sayfada hiç
  // görünmediği (veri kaybolmuş gibi duran) bir hata tespit edilip rowspan
  // tamamen kaldırıldı — artık her hafta kendi (zaten ünitenin tamamı için
  // aynı olan) metnini normal şekilde basıyor.
  // Uygulama Faaliyetleri/Etkinlikler ESKİDEN burada, dar bir sütunda
  // rowspan'lıydı (ünite başına TEK liste olduğu için, yukarıdakilerle
  // aynı mantık) — ama (2026 Aralık, ÜÇÜNCÜ düzeltme) kullanıcının
  // GERÇEK basılı PDF çıktısını görmesi üzerine bunun ciddi bir sorun
  // olduğu ortaya çıktı: bu alanın gerçek içeriği (resmi DBF'ten,
  // content-authorship ajanlarınca doldurulan) genelde 8.000-14.000
  // karakterlik TAM BİR SENARYO METNİ — Eğilimler/Becerilerarası
  // İlişkiler'in kısa listelerinden çok farklı. Dar bir sütuna (~13
  // sütundan biri, sayfa genişliğinin onda biri kadar) sıkıştırılınca bu
  // metin TEK BAŞINA 4-6 sayfa sürüyor, o sayfalarda diğer bütün sütunlar
  // boş kalıyordu ("neredeyse boş sayfa" + "sayfalar birbirinden bağımsız"
  // görünümü — kullanıcı: "o kadar birbirinden bağımsız ki böyle evrak
  // olmaz"). Bu yüzden Uygulama Faaliyetleri/Etkinlikler ızgaradan
  // ÇIKARILDI (artık MAARIF_YILLIK_ALANLAR'da YOK) ve her ünite
  // bloğunun EN ALTINA, TÜM SÜTUNLARI KAPLAYAN (tam genişlik) tek bir
  // satır olarak ekleniyor (bkz. aşağıdaki "faaliyetSatiri") — aynı metin,
  // ama satır uzunluğu ~10 kat kısalıyor (tam sayfa genişliği = dar sütunun
  // ~10 katı), dolayısıyla sayfa sayısı da orantılı düşüyor. Veri modelinde
  // hâlâ hafta başına ayrı bir alan (uygulamaFaaliyetleri, her hafta aynı
  // metni taşıyor) — sadece GÖSTERİM/YERLEŞİM değişti, veri şekli aynı.
  const MAARIF_YILLIK_ROWSPAN_ALANLAR = ["olcmeDegerlendirme", "egilimler", "beceriGrubu"];
  const EK_ALANLAR = new Set(MAARIF_YILLIK_ROWSPAN_ALANLAR);
  const blokUzunlugu = new Map(); // haftaNo (blok başlangıcı) -> blok içindeki hafta sayısı
  const blokIciAtlanacak = new Set(); // haftaNo: blok başlangıcı değil, bu haftada EK_ALANLAR hiç basılmaz
  {
    let i = 0;
    while (i < haftalar.length) {
      const h = haftalar[i];
      if (h.tatilMi) { i++; continue; }
      const uniteNo = (p.haftaIcerik[h.no] || {}).uniteNo;
      let j = i + 1;
      while (j < haftalar.length && !haftalar[j].tatilMi && uniteNo != null && (p.haftaIcerik[haftalar[j].no] || {}).uniteNo === uniteNo) j++;
      blokUzunlugu.set(h.no, j - i);
      for (let k = i + 1; k < j; k++) blokIciAtlanacak.add(haftalar[k].no);
      i = j;
    }
  }
  // Kısa/tekil değerler (Ders Saati gibi) ortalanır; Konu/Öğrenme Çıktıları/
  // Süreç Bileşenleri/Ölçme-Değerlendirme gibi uzun paragraf metinleri
  // OKUNABİLİRLİK için sola yaslı kalır — uzun metni ortalamak satırları
  // dalgalandırıp okumayı zorlaştırır (kullanıcıyla konuşulup karar verildi).
  const ORTALANACAK_ALANLAR = new Set(["dersSaatiNot"]);
  // Öğrenme Çıktısı Grubu, resmi şablonda TEK sütun ama bizim veri modelimizde
  // hâlâ İKİ bağımsız alan (ogrenmeCiktilari/surecBilesenleri — ayrı ayrı
  // düzenlenebilir kalsın diye tek alana birleştirmedik). Bu yüzden tek bir
  // <td> içinde iki ayrı textarea/print-only bloğu, kendi alan adlarıyla.
  const tekHucreAlanBlok = (h, field, label) => {
    const ic = p.haftaIcerik[h.no] || {};
    const deger = ic[field] || "";
    const onInput = `updateYillikHaftaIcerik('${p.id}',${h.no},'${field}',this.value)`;
    return `<div style="margin-bottom:6px;"><b class="no-print small" style="display:block;color:var(--ink-2,#666);">${escHtml(label)}</b><textarea class="no-print" rows="3" style="width:100%;min-width:140px;border:none;resize:vertical;font-family:inherit;font-size:11.5px;" oninput="${onInput}" onblur="save()">${escHtml(deger)}</textarea><div class="print-only"><b>${escHtml(label)}:</b> ${nlToBr(deger)}</div></div>`;
  };
  const alan = (h, field) => {
    if (field === "__ogrenmeCiktisiGrubu__") {
      return `<td>${tekHucreAlanBlok(h, "ogrenmeCiktilari", "Öğrenme Çıktısı")}${tekHucreAlanBlok(h, "surecBilesenleri", "Süreç Bileşenleri")}</td>`;
    }
    // (2026 Aralık, DÖRDÜNCÜ düzeltme — gerçek PDF'te tespit edildi)
    // EK_ALANLAR artık rowspan İLE BİRLEŞTİRİLMİYOR. Önceki tasarım bir
    // ünite bloğunu kendi <tbody>'sine sarıp page-break-inside:avoid
    // uyguluyordu ("rowspan'ın başlangıcı önceki sayfada kalmasın" diye),
    // ama bu SADECE bloğun TAMAMI bir sayfaya sığdığında işe yarıyor —
    // blok (birkaç haftalık uzun metinlerle) tek bir sayfadan daha
    // uzunsa Chromium page-break-inside:avoid'i yok sayıp bloğu ortadan
    // bölüyor, rowspan'ın başlangıç hücresi önceki sayfada kalıyor ve
    // sonraki sayfadaki haftalarda bu sütunlar TAMAMEN BOŞ görünüyordu —
    // okuyan biri için veri kaybolmuş gibi duruyordu (gerçek PDF'te,
    // "1. ÜNİTE: İletişimin Gücü" 4 haftaya yayılınca doğrulandı). Veri
    // modelinde zaten her hafta kendi (ünitenin TAMAMI için aynı) kopyasını
    // taşıyor (updateYillikUniteEki ünitenin TÜM haftalarına birden yazıyor)
    // — rowspan sadece bir GÖRÜNÜM optimizasyonuydu, veri kaybı riski
    // olmadan kaldırılabilir. Artık her hafta kendi metnini normal şekilde
    // basıyor — sayfa nerede bölünürse bölünsün bilgi her zaman görünür.
    const ic = p.haftaIcerik[h.no] || {};
    const deger = ic[field] || "";
    const onInput = EK_ALANLAR.has(field) && ic.uniteNo != null
      ? `updateYillikUniteEki('${p.id}',${ic.uniteNo},'${field}',this.value)`
      : `updateYillikHaftaIcerik('${p.id}',${h.no},'${field}',this.value)`;
    const ortaliStil = ORTALANACAK_ALANLAR.has(field) ? "text-align:center;" : "";
    // NOT: vertical-align:middle buraya kasıtlı olarak KONMADI — Chromium'un
    // PDF yazdırma motoru, rowspan'lı bir hücrede dikey ortalamayı tr{page-
    // break-inside:avoid} ile güvenilir şekilde birlikte uygulamıyor (ekranda
    // doğru görünüp PDF'te üstte kalıyor); zorlamak için page-break kuralını
    // kaldırmaksa satırların sayfa ortasında yarıda kesilmesine yol açıyor —
    // bu çok daha kötü. Bu yüzden üstte hizalı (diğer sütunlarla aynı) kalıyor.
    return `<td style="${ortaliStil}"><textarea class="no-print" rows="3" style="width:100%;min-width:140px;border:none;resize:vertical;font-family:inherit;font-size:11.5px;${ortaliStil}" oninput="${onInput}" onblur="save()">${escHtml(deger)}</textarea><div class="print-only">${nlToBr(deger)}</div></td>`;
  };
  // Haftalar BLOK bloK halinde ayrı <tbody>'lere bölünür (bir blok = aynı
  // üniteye ait arka arkaya gelen haftalar, bkz. blokUzunlugu/blokIciAtlanacak
  // yukarıda) ve her tbody'ye page-break-inside:avoid uygulanır (bkz. app.css
  // .maarif-yillik-tablo tbody) — bu SADECE kozmetik (kısa/orta bloklarda
  // sayfa bölünmesini azaltıp okunabilirliği artırmak için); artık rowspan
  // kullanılmadığından (yukarıdaki "alan" fonksiyonunun dördüncü düzeltme
  // notuna bakın) bir blok sayfa ortasından bölünse bile veri kaybı/görünmez
  // olma riski YOK — her satır kendi içinde eksiksiz.
  const tbodyGruplari = []; // { startHafta, rows: [] }
  let aktifGrup = null;
  haftalar.forEach(h => {
    const haftaHucresi = `<td style="white-space:nowrap;text-align:center;">${h.no}. Hafta<br><span class="small" style="color:var(--ink-2,#666);">(${escHtml(h.tarihAraligi)})</span></td>`;
    const trHtml = h.tatilMi
      ? `<tr>
          ${haftaHucresi}
          <td colspan="${MAARIF_YILLIK_ALANLAR.length}" style="text-align:center;font-weight:600;background:var(--panel-2);">${escHtml(h.tatilAdi || "TATİL")}</td>
        </tr>`
      : `<tr>
          ${haftaHucresi}
          ${MAARIF_YILLIK_ALANLAR.map(([field]) => alan(h, field)).join("")}
        </tr>`;
    const yeniGrupBasliyor = h.tatilMi || !blokIciAtlanacak.has(h.no);
    if (yeniGrupBasliyor || !aktifGrup) { aktifGrup = { startHafta: h, rows: [] }; tbodyGruplari.push(aktifGrup); }
    aktifGrup.rows.push(trHtml);
  });
  // Uygulama Faaliyetleri/Etkinlikler artık ızgara sütunu değil — her ünite
  // bloğunun (tbody'nin) EN ALTINA, bütün sütunları kaplayan (colspan tam
  // genişlik) tek bir satır olarak ekleniyor (bkz. yukarıdaki
  // MAARIF_YILLIK_ROWSPAN_ALANLAR yorumu). Veri hâlâ blok başlangıcındaki
  // haftanın uygulamaFaaliyetleri alanından okunuyor (her hafta aynı metni
  // taşıdığı için hangi haftadan okunduğu önemli değil) ve düzenleme yine
  // updateYillikUniteEki ile ünitenin TÜM haftalarına birden yazılıyor.
  const TOPLAM_SUTUN = 1 + MAARIF_YILLIK_ALANLAR.length; // Hafta + diğer sütunlar
  const rows = tbodyGruplari.map(grup => {
    const h0 = grup.startHafta;
    const ic0 = p.haftaIcerik[h0.no] || {};
    const faaliyetMetni = ic0.uygulamaFaaliyetleri || "";
    const faaliyetSatiri = (!h0.tatilMi && ic0.uniteNo != null)
      ? `<tr class="maarif-uygulama-satiri"><td colspan="${TOPLAM_SUTUN}">
          <b class="no-print small" style="display:block;color:var(--ink-2,#666);">Uygulama Faaliyetleri/Etkinlikler</b>
          <textarea class="no-print" rows="4" style="width:100%;border:none;resize:vertical;font-family:inherit;font-size:11.5px;" oninput="updateYillikUniteEki('${p.id}',${ic0.uniteNo},'uygulamaFaaliyetleri',this.value)" onblur="save()">${escHtml(faaliyetMetni)}</textarea>
          <div class="print-only"><b>Uygulama Faaliyetleri/Etkinlikler:</b> ${nlToBr(faaliyetMetni)}</div>
        </td></tr>`
      : "";
    return `<tbody>${grup.rows.join("")}${faaliyetSatiri}</tbody>`;
  }).join("");
  // İki satırlı gruplu başlık: 1. satır üst gruplar (SÜRE, PROGRAMLAR ARASI
  // BİLEŞENLER vb.), 2. satır her grubun kendi alt sütun adları. "Hafta"
  // (gerçek takvimden hesaplanan tarih aralığıyla birlikte, bkz. haftaHucresi
  // yukarıda), "SÜRE" grubunun ilk alt sütunu — resmi şablondaki HAFTA/DERS
  // SAATİ ikilisinin bizdeki karşılığı.
  const altBasliklar = ["Hafta", ...MAARIF_YILLIK_ALANLAR.map(([, label]) => label)];
  let altIndex = 0;
  const grupPozisyonlari = MAARIF_YILLIK_GRUP_BASLIKLARI.map(g => {
    const pos = altIndex;
    altIndex += g.span;
    return pos;
  });
  const ustSatir = MAARIF_YILLIK_GRUP_BASLIKLARI.map((g, i) => {
    if (g.baslik == null) return `<th rowspan="2" style="text-align:center;">${escHtml(altBasliklar[grupPozisyonlari[i]])}</th>`;
    return `<th colspan="${g.span}" style="text-align:center;">${escHtml(g.baslik)}</th>`;
  }).join("");
  const altSatirHtml = MAARIF_YILLIK_GRUP_BASLIKLARI.map((g, i) => {
    if (g.baslik == null) return ""; // rowspan=2 olduğu için alt satırda hücresi yok
    return altBasliklar.slice(grupPozisyonlari[i], grupPozisyonlari[i] + g.span)
      .map(a => `<th style="text-align:center;">${escHtml(a)}</th>`).join("");
  }).join("");
  return `<div class="card" style="overflow-x:auto;">
    <table class="maarif-yillik-tablo" style="width:100%;">
      <thead>
        <tr>${ustSatir}</tr>
        <tr>${altSatirHtml}</tr>
      </thead>
    ${rows}</table>
  </div>`;
}
// Yıllık Plan ekranında Farklılaştırma (resmi şablonda haftalık ızgarada
// olmayan tek alan) — ünite başına bir EK kartı, ana ızgaradan hemen sonra.
function renderYillikPlanMaarifFarklilastirmaEkleri(p) {
  const haftalar = (S.akademikTakvim && Array.isArray(S.akademikTakvim.haftalar)) ? S.akademikTakvim.haftalar : [];
  const ekler = maarifUniteEkleriniHesapla(p, haftalar).filter(ek => ek.farklilastirma);
  if (!ekler.length) return "";
  return `<div class="small no-print" style="font-weight:600;margin:10px 0 4px;">Farklılaştırma (ünite başına)</div>`
    + ekler.map((ek, i) => renderMaarifEkKarti(p, ek, i + 1, MAARIF_YILLIK_EK_ALANLAR)).join("");
}
// Bir ünitenin Ölçme-Değerlendirme/Farklılaştırma metni düzenlenince, o
// ünitenin bütün haftalarına (ünite kaç hafta sürerse sürsün) aynı metin
// tek seferde yazılır — bütün haftalar zaten aynı metni paylaşıyordu.
function updateYillikUniteEki(planId, uniteNo, field, value) {
  const p = S.yillikPlanlar.find(x => x.id === planId);
  if (!p) return;
  Object.values(p.haftaIcerik).forEach(ic => {
    if (ic.uniteNo === uniteNo) ic[field] = value;
  });
}
// Tek bir EK kartı (bir ünitenin Farklılaştırma'sı, ve Günlük Plan
// bağlamında ayrıca Öğrenme Kanıtları) — alanlar listesi çağıran yere göre
// değişir (bkz. MAARIF_YILLIK_EK_ALANLAR / MAARIF_GUNLUK_EK_ALANLAR):
// Yıllık Plan'ın kendi EKLER bölümünde (aşağıda) ve Günlük Plan'ın
// haftalık kart akışında (bkz. renderGunlukHaftaKartlariMaarif, ilgili
// ünitenin son haftasının hemen ardından) kullanılır.
function renderMaarifEkKarti(p, ek, ekNo, alanlar) {
  alanlar = alanlar || MAARIF_YILLIK_EK_ALANLAR;
  return `
    <div class="card print-no-break" style="margin-bottom:10px;">
      <div style="font-weight:700;margin-bottom:4px;">EK ${ekNo} · ${escHtml(ek.tema.replace(/\n/g, " "))}</div>
      <div class="small" style="margin-bottom:8px;color:var(--ink-2,#666);">Ait olduğu hafta(lar): ${ek.tarihler.map(escHtml).join(" · ")}</div>
      ${alanlar.map(([field, label]) => `
        <div style="margin-bottom:8px;">
          <div class="small no-print" style="font-weight:600;margin-bottom:2px;">${escHtml(label)}</div>
          <textarea class="no-print" rows="5" style="width:100%;font-family:inherit;font-size:12px;" oninput="updateYillikUniteEki('${p.id}',${ek.uniteNo},'${field}',this.value)" onblur="save()">${escHtml(ek[field] || "")}</textarea>
          <div class="print-only"><b>${escHtml(label)}:</b> ${nlToBr(ek[field] || "")}</div>
        </div>`).join("")}
    </div>`;
}
function maarifOkulTemelliMetniBul(p) {
  return (Object.values(p.haftaIcerik).find(ic => ic.okulTemelliPlanlama)) || {};
}
function renderMaarifOkulTemelliKarti(p) {
  const okulTemelliMetni = maarifOkulTemelliMetniBul(p);
  if (!okulTemelliMetni.okulTemelliPlanlama) return "";
  return `<div class="card print-no-break">
    <div style="font-weight:700;margin-bottom:4px;">Okul Temelli Planlama</div>
    <div class="print-only">${nlToBr(okulTemelliMetni.okulTemelliPlanlama)}</div>
    <div class="no-print small">${escHtml(okulTemelliMetni.okulTemelliPlanlama)}</div>
  </div>`;
}
// İmza bloğu — S.teachers'dan (ders programı öğretmen listesi) BAĞIMSIZ,
// kendi listesi (S.yillikPlanImzaListesi): alandaki öğretmen sayısı
// zamanla artıp azalsa da, imza sirkülerini (kurumun onay/imza
// yetkilileri) elle ekleyip çıkararak ayrı yönetebilmek için.
function editYillikImzaModal() {
  const kb = S.kurumBilgileri;
  const root = document.getElementById("modal-root");
  const rows = S.yillikPlanImzaListesi.map(e => `
    <div class="row" style="gap:8px;margin-bottom:6px;align-items:center;">
      <input type="text" value="${escHtml(e.ad)}" placeholder="Ad Soyad" style="flex:1;" onchange="imzaKisiAdGuncelle('${e.id}',this.value)">
      <input type="text" value="${escHtml(e.unvan)}" placeholder="Ünvan (ör. Alan Şefi)" style="flex:1;" onchange="imzaKisiUnvanGuncelle('${e.id}',this.value)">
      <button class="btn danger" style="padding:4px 9px;" onclick="imzaKisiSil('${e.id}')">Kaldır</button>
    </div>`).join("");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this){ closeModal(); renderMain(); }">
      <div class="modal" style="width:560px;">
        <h3>İmza Bilgilerini Düzenle</h3>
        <p class="small">Yıllık Plan'ın imza bloğunda kimlerin imzası olacağını burada elle yönetirsiniz — Öğretmenler listesindeki sayıdan bağımsızdır, alandaki öğretmen sayısı değişse de bu liste kendiliğinden değişmez.</p>
        ${rows || `<p class="small">Henüz imza ekli değil.</p>`}
        <div class="row" style="margin-top:6px;"><button class="btn" onclick="imzaKisiEkle()">+ Yeni İmza Ekle</button></div>
        <label class="small" style="margin-top:10px;">Alan Adı (her imzanın altında görünür)</label>
        <input type="text" value="${escHtml(kb.alanAdi || '')}" style="width:100%" onchange="updateKurumBilgi('alanAdi',this.value)">
        <label class="small" style="margin-top:10px;">Okul Müdürü</label>
        <input type="text" value="${escHtml(kb.mudurAdi || '')}" style="width:100%" onchange="updateKurumBilgi('mudurAdi',this.value)">
        <div class="row" style="margin-top:12px;"><button class="btn" onclick="closeModal(); renderMain();">Kapat</button></div>
      </div>
    </div>`;
}
function imzaKisiAdGuncelle(id, value) {
  const e = S.yillikPlanImzaListesi.find(x => x.id === id);
  if (!e) return;
  e.ad = value.trim();
  save(); renderMain(); editYillikImzaModal();
}
function imzaKisiUnvanGuncelle(id, value) {
  const e = S.yillikPlanImzaListesi.find(x => x.id === id);
  if (!e) return;
  e.unvan = value.trim();
  save(); renderMain(); editYillikImzaModal();
}
function imzaKisiSil(id) {
  S.yillikPlanImzaListesi = S.yillikPlanImzaListesi.filter(x => x.id !== id);
  save(); renderMain(); editYillikImzaModal();
}
function imzaKisiEkle() {
  S.yillikPlanImzaListesi.push({ id: uid("imza"), ad: "", unvan: "" });
  save(); renderMain(); editYillikImzaModal();
}
function renderYillikImzaBlogu() {
  const kb = S.kurumBilgileri;
  const liste = S.yillikPlanImzaListesi;
  const gruplar = [];
  for (let i = 0; i < liste.length; i += 3) gruplar.push(liste.slice(i, i + 3));
  // Kullanıcı isteği: imzalar arasında gerçek bir kaleyle imza atılacak
  // kadar boşluk olsun, blok sayfanın üstünde küçük/sıkışık durmasın —
  // her kişinin adının ÜSTÜNDE boş bir imza alanı ve satırlar arasında
  // daha geniş boşluk bırakıyoruz.
  const grupHtml = gruplar.map(grup => `
    <table style="table-layout:fixed;width:100%;border:none;margin-top:48px;"><tr>
      ${grup.map(e => `
        <td style="border:none;text-align:center;width:${Math.floor(100 / grup.length)}%;padding:0 12px;">
          <div style="height:46px;border-bottom:1px solid #999;margin-bottom:8px;"></div>
          <div style="font-weight:700;">${escHtml(e.ad)}</div>
          <div style="font-size:11px;">${escHtml(kb.alanAdi || "")}</div>
          <div style="font-size:11px;">${escHtml(e.unvan || "—")}</div>
        </td>`).join("")}
    </tr></table>`).join("");
  return `<div class="card print-no-break">
    <div class="row no-print" style="justify-content:flex-end;">
      <button class="btn" onclick="editYillikImzaModal()">İmza Bilgilerini Düzenle</button>
    </div>
    ${grupHtml || `<p class="small">Henüz imza ekli değil.</p>`}
    <div style="text-align:center;margin-top:56px;">
      <div>…../…../..........</div>
      <div style="margin-top:14px;font-weight:700;">UYGUNDUR</div>
      <div style="height:46px;border-bottom:1px solid #999;margin:10px auto 8px;width:220px;"></div>
      <div style="font-weight:700;">${escHtml(kb.mudurAdi || "")}</div>
      <div style="font-size:11px;">OKUL MÜDÜRÜ</div>
    </div>
  </div>`;
}
function renderYillikPlanIcerik(p) {
  const ogretimYili = S.akademikTakvim ? S.akademikTakvim.ogretimYili : "";
  const kb = S.kurumBilgileri;
  const st = S.akademikTakvim && S.akademikTakvim.sinavTarihleri;
  const sinavHtml = st && (st.d1s1 || st.d1s2 || st.d2s1 || st.d2s2) ? `
  <div class="card no-print" style="margin-top:10px;">
    <div class="row small" style="flex-wrap:wrap;gap:14px;">
      <span><b>1. Dönem 1. Sınav:</b> ${escHtml(st.d1s1 || "-")}</span>
      <span><b>1. Dönem 2. Sınav:</b> ${escHtml(st.d1s2 || "-")}</span>
      <span><b>2. Dönem 1. Sınav:</b> ${escHtml(st.d2s1 || "-")}</span>
      <span><b>2. Dönem 2. Sınav:</b> ${escHtml(st.d2s2 || "-")}</span>
    </div>
  </div>
  ${p.sistem === "maarif" ? `<table class="print-only maarif-meta-tablo print-no-break" style="margin-bottom:10px;width:100%;">
    <colgroup><col style="width:9%"><col style="width:16%"><col style="width:9%"><col style="width:16%"><col style="width:9%"><col style="width:16%"><col style="width:9%"><col style="width:16%"></colgroup>
    <tr><td><b>1.Dönem 1.Sınav Tarihi</b></td><td>${escHtml(st.d1s1 || "-")}</td><td><b>1.Dönem 2.Sınav Tarihi</b></td><td>${escHtml(st.d1s2 || "-")}</td><td><b>2.Dönem 1.Sınav Tarihi</b></td><td>${escHtml(st.d2s1 || "-")}</td><td><b>2.Dönem 2.Sınav Tarihi</b></td><td>${escHtml(st.d2s2 || "-")}</td></tr>
  </table>` : `<table class="print-only" style="margin-bottom:10px;">
    <tr><td><b>1.Dönem 1.Sınav Tarihi</b></td><td>${escHtml(st.d1s1 || "-")}</td><td><b>2.Dönem 1.Sınav Tarihi</b></td><td>${escHtml(st.d2s1 || "-")}</td></tr>
    <tr><td><b>1.Dönem 2.Sınav Tarihi</b></td><td>${escHtml(st.d1s2 || "-")}</td><td><b>2.Dönem 2.Sınav Tarihi</b></td><td>${escHtml(st.d2s2 || "-")}</td></tr>
  </table>`}
  ${renderOnemliGunlerTablosu(S.akademikTakvim && S.akademikTakvim.onemliGunler)}` : "";
  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Eğitim-Öğretim Yılı:</b> ${escHtml(ogretimYili || "-")}</span>
      <span><b>Ders:</b> ${escHtml(p.ders)}</span>
      <span><b>Sınıf:</b> ${escHtml(p.sinif)}</span>
      <span><b>Ders Saati:</b> ${escHtml(p.dersSaati || "-")}</span>
      <span><b>Alan/Dal:</b> ${escHtml(p.alanDal || "-")}</span>
      <button class="btn" onclick="editPlanEntryMeta('yillik','${p.id}')">Bilgileri Düzenle</button>
    </div>
  </div>
  <table class="print-only" style="margin:6px 0 14px;border:none;"><tr>
    <td style="width:90px;border:none;">${kb.mebLogo ? `<img src="${kb.mebLogo}" style="height:66px;width:auto;object-fit:contain;">` : ""}</td>
    <td style="text-align:center;font-size:19px;font-weight:700;letter-spacing:.5px;border:none;">YILLIK DERS PLANI</td>
    <td style="width:90px;text-align:right;border:none;">${kb.logo ? `<img src="${kb.logo}" style="height:66px;width:auto;object-fit:contain;">` : ""}</td>
  </tr></table>
  ${p.sistem === "maarif" ? `<table class="print-only maarif-meta-tablo print-no-break" style="margin-bottom:10px;width:100%;">
    <colgroup><col style="width:10%"><col style="width:23.33%"><col style="width:10%"><col style="width:23.33%"><col style="width:10%"><col style="width:23.34%"></colgroup>
    <tr><td><b>EĞİTİM-ÖĞRETİM YILI</b></td><td>${escHtml(ogretimYili || "-")}</td><td><b>OKUL</b></td><td>${escHtml(kb.okulAdi)}</td><td><b>ALAN/DAL</b></td><td>${escHtml(p.alanDal || "-")}</td></tr>
    <tr><td><b>DERS</b></td><td>${escHtml(p.ders)}</td><td><b>DERS SAATİ</b></td><td>${escHtml(p.dersSaati || "-")}</td><td><b>SINIF</b></td><td>${escHtml(p.sinif)}</td></tr>
  </table>` : `<table class="print-only" style="margin-bottom:10px;">
    <tr><td><b>EĞİTİM-ÖĞRETİM YILI</b></td><td>${escHtml(ogretimYili || "-")}</td><td><b>OKUL</b></td><td>${escHtml(kb.okulAdi)}</td></tr>
    <tr><td><b>DERS</b></td><td>${escHtml(p.ders)}</td><td><b>ALAN/DAL</b></td><td>${escHtml(p.alanDal || "-")}</td></tr>
    <tr><td><b>DERS SAATİ</b></td><td>${escHtml(p.dersSaati || "-")}</td><td><b>SINIF</b></td><td>${escHtml(p.sinif)}</td></tr>
  </table>`}
  ${sinavHtml}
  ${renderIsguluTakvimi(ogretimYili)}
  ${p.sistem === "maarif" ? renderYillikHaftaTablosuMaarif(p) : renderYillikHaftaTablosu(p)}
  ${p.sistem === "maarif" ? renderYillikPlanMaarifFarklilastirmaEkleri(p) : ""}
  ${p.sistem === "maarif" ? renderMaarifOkulTemelliKarti(p) : ""}
  ${renderYillikImzaBlogu()}`;
}
// Yıllık Plan'ın Excel çıktısı için, HTML'i düz metne çevirmek yerine
// (renkler/birleştirilmiş hücreler/logolar kaybolurdu) ekrandaki aynı
// verileri doğrudan S üzerinden derleyip ana sürece gönderiyoruz — orada
// exceljs ile kullanıcının orijinal YILLIK_PLANLAR.xlsx'ine yakın, gerçek
// biçimlendirmeli (kalın/renkli/çerçeveli, iki logo gömülü) bir sayfa
// üretiliyor (bkz. electron/main.js export:yillik-plan-excel).
function extractYillikPlanForExcel(p) {
  const kb = S.kurumBilgileri;
  const t = S.akademikTakvim || {};
  const ogretimYili = t.ogretimYili || "";
  const st = t.sinavTarihleri || {};
  const og = t.onemliGunler || { d1: [], d2: [] };
  const haftalar = (Array.isArray(t.haftalar) ? t.haftalar : []).map(h => {
    if (h.tatilMi) return { no: h.no, tarihAraligi: h.tarihAraligi, tatilMi: true, tatilAdi: h.tatilAdi || "TATİL" };
    const ic = p.haftaIcerik[h.no] || {};
    if (p.sistem === "maarif") {
      const maarif = Object.assign({ no: h.no, tarihAraligi: h.tarihAraligi, tatilMi: false, uniteNo: ic.uniteNo != null ? ic.uniteNo : null }, maarifAlanlariCikar(ic));
      return maarif;
    }
    return {
      tarihAraligi: h.tarihAraligi, tatilMi: false,
      kazanimlar: ic.kazanimlar || "", konular: ic.konular || "",
      yontem: ic.yontem || "", arac: ic.arac || "", degerlendirme: ic.degerlendirme || ""
    };
  });
  const ekler = p.sistem === "maarif" ? maarifUniteEkleriniHesapla(p, (Array.isArray(t.haftalar) ? t.haftalar : [])) : [];
  const okulTemelliPlanlama = p.sistem === "maarif"
    ? ((Object.values(p.haftaIcerik).find(ic => ic.okulTemelliPlanlama) || {}).okulTemelliPlanlama || "")
    : "";
  return {
    sistem: p.sistem || "eski",
    kaynakSayfaAdi: p.kaynakSayfaAdi || "",
    meta: { ogretimYili, okulAdi: kb.okulAdi, ders: p.ders, sinif: p.sinif, alanDal: p.alanDal || "", dersSaati: p.dersSaati || "" },
    logos: { meb: kb.mebLogo || null, okul: kb.logo || null },
    sinav: { d1s1: st.d1s1 || "", d1s2: st.d1s2 || "", d2s1: st.d2s1 || "", d2s2: st.d2s2 || "" },
    onemliGunler: {
      d1: ONEMLI_GUNLER_D1_ETIKETLERI.map((label, i) => ({ label, value: (og.d1 || [])[i] || "" })),
      d2: ONEMLI_GUNLER_D2_ETIKETLERI.map((label, i) => ({ label, value: (og.d2 || [])[i] || "" }))
    },
    isguluTakvimi: isguluTakvimiOlustur(ogretimYili),
    haftalar,
    ekler,
    okulTemelliPlanlama,
    teachers: S.yillikPlanImzaListesi.map(e => ({ ad: e.ad, brans: kb.alanAdi || "", unvan: e.unvan || "" })),
    mudurAdi: kb.mudurAdi || ""
  };
}
async function indirYillikPlanExcel(dosyaAdi) {
  const belge = belgeAraci();
  if (!belge) { alert("Excel olarak indirme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  const p = S.yillikPlanlar.find(x => x.id === activePlanEntryId.yillik);
  if (!p) { alert("Önce bir ders seçin."); return; }
  const payload = extractYillikPlanForExcel(p);
  try {
    const path = await belge.exportYillikPlanExcel(guvenliDosyaAdi(dosyaAdi) + ".xlsx", payload);
    if (path) alert("Excel olarak kaydedildi:\n" + path);
  } catch (e) {
    alert("Bu ders, orijinal Excel şablonundaki 19 dersten biri değil — henüz Excel'e aktarılamıyor. (" + e.message + ")");
  }
}
// Günlük Plan'ın Excel çıktısı — Yıllık Plan'la aynı yöntem: kullanıcının
// kendi GÜNLÜK_PLANLAR.xlsx dosyası şablon olarak açılıp sadece değişen
// hücreler güncelleniyor (bkz. electron/main.js fillGunlukPlan*).
function extractGunlukPlanForExcel(p) {
  const t = S.akademikTakvim || {};
  const ogretimYili = t.ogretimYili || "";
  const meta = {
    ogretimYili, ders: p.ders, sinif: p.sinif, ogretmen: p.ogretmen || "",
    alanDal: p.alanDal || "", dersSaati: p.dersSaati || "", dersGunu: efektifDersGunu(p)
  };
  if (p.sistem === "maarif") {
    // İçerik Yıllık Plan'dan canlı okunur (bkz. renderGunlukHaftaKartlariMaarif)
    // — Excel çıktısı da aynı kaynaktan üretilir, ayrı bir veri yok.
    const yp = yillikPlanEslesenBul(p);
    const haftalar = (Array.isArray(t.haftalar) ? t.haftalar : []).map(h => {
      if (h.tatilMi) return { no: h.no, tatilMi: true, tatilAdi: h.tatilAdi || "TATİL", tarihAraligi: h.tarihAraligi || "" };
      const ic = (yp && yp.haftaIcerik[h.no]) || {};
      const maarif = Object.assign({ no: h.no, tatilMi: false, uniteNo: ic.uniteNo != null ? ic.uniteNo : null, tarihAraligi: h.tarihAraligi || "" }, maarifAlanlariCikar(ic));
      return maarif;
    });
    const ekler = yp ? maarifUniteEkleriniHesapla(yp, (Array.isArray(t.haftalar) ? t.haftalar : [])) : [];
    return { sistem: "maarif", meta, haftalar, ekler, mudurAdi: S.kurumBilgileri.mudurAdi || "" };
  }
  const haftalar = (Array.isArray(t.haftalar) ? t.haftalar : []).map(h => {
    if (h.tatilMi) return { tatilMi: true, tatilAdi: h.tatilAdi || "TATİL" };
    const ic = p.haftaIcerik[h.no] || {};
    return {
      tatilMi: false, konu: ic.konu || "", kazanim: ic.kazanim || "", giris: ic.giris || "",
      gelisme: ic.gelisme || "", sonuc: ic.sonuc || "", yontem: ic.yontem || "", arac: ic.arac || "", olcme: ic.olcme || ""
    };
  });
  return {
    kaynakSayfaAdi: p.kaynakSayfaAdi || "",
    meta,
    haftalar,
    mudurAdi: S.kurumBilgileri.mudurAdi || ""
  };
}
async function indirGunlukPlanExcel(dosyaAdi) {
  const belge = belgeAraci();
  if (!belge) { alert("Excel olarak indirme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  const p = S.gunlukPlanlar.find(x => x.id === activePlanEntryId.gunluk);
  if (!p) { alert("Önce bir ders seçin."); return; }
  // Maarif Model Excel'i (sıfırdan üretilen) artık Ders Günü'ne ihtiyaç
  // duymuyor — Tarih sütunu hafta aralığını gösteriyor. Eski sistemin
  // şablon tabanlı Excel'inde ise Tarih hâlâ orijinal dosyanın kendi
  // formülüyle (Ders Günü'ne göre) hesaplanıyor, o yüzden orada zorunlu.
  if (p.sistem !== "maarif" && !efektifDersGunu(p)) { alert("Önce 'Bilgileri Düzenle' ile bu dersin haftada hangi gün işlendiğini seçin (ya da Ders Programı'na işleyin)."); return; }
  const payload = extractGunlukPlanForExcel(p);
  try {
    const path = await belge.exportGunlukPlanExcel(guvenliDosyaAdi(dosyaAdi) + ".xlsx", payload);
    if (path) alert("Excel olarak kaydedildi:\n" + path);
  } catch (e) {
    alert("Bu ders, orijinal Excel şablonundaki 19 dersten biri değil — henüz Excel'e aktarılamıyor. (" + e.message + ")");
  }
}
// Ders Günü Seç — orijinal dosyada bu 5 gün dışında bir değer formülü
// bozar (#YOK hatası verir), o yüzden serbest metin yerine sabit liste.
const GUNLUK_GUNLER_SIRASI = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"];
function gunlukDersGunuSecici(id, secili, onchange) {
  return `<select id="${id}" ${onchange ? `onchange="${onchange}"` : ""}><option value="">Seçin</option>${GUNLUK_GUNLER_SIRASI.map(g =>
    `<option value="${g}" ${g === secili ? "selected" : ""}>${g}</option>`).join("")}</select>`;
}
// Ders Günü artık mümkünse elle seçilmiyor — Ders Programı'nda (S.schedule)
// aynı sınıf+ders eşleşmesi bulunursa oradaki gün otomatik kullanılır, o
// sayfa değiştiğinde burası da kendiliğinden güncellenir. Ders Programı'na
// henüz işlenmemiş (ya da birden fazla farklı günde yerleşmiş) bir ders
// için eşleşme bulunamaz, o durumda "Bilgileri Düzenle"den elle seçilen
// p.dersGunu'na geri düşülür.
function dersGunuDersProgramindan(sinif, ders) {
  if (!Array.isArray(S.classes) || !Array.isArray(S.courses)) return null;
  const sinifNorm = (sinif || "").toLocaleLowerCase("tr-TR").trim();
  const dersNorm = (ders || "").toLocaleLowerCase("tr-TR").trim();
  if (!sinifNorm || !dersNorm) return null;
  const cls = S.classes.find(c => (c.name || "").toLocaleLowerCase("tr-TR").trim() === sinifNorm);
  const course = S.courses.find(c => (c.name || "").toLocaleLowerCase("tr-TR").trim() === dersNorm);
  if (!cls || !course) return null;
  const gunler = new Set();
  Object.values(S.schedule).forEach(cell => {
    if (cell.classId === cls.id && cell.courseId === course.id) gunler.add(cell.day);
  });
  if (gunler.size !== 1) return null;
  return GUNLUK_GUNLER_SIRASI[[...gunler][0]] || null;
}
function efektifDersGunu(p) {
  return dersGunuDersProgramindan(p.sinif, p.ders) || p.dersGunu || "";
}
// Eski Sistem Günlük Plan — eskiden 9-10 dar sütunlu bir tabloydu (Giriş/
// Gelişme/Sonuç dahil 8 alan tek satıra sıkışıyordu, okunması zordu).
// Maarif kartlarıyla AYNI görsel dil (renkli Giriş/Gelişme/Sonuç bölümleri)
// kullanılır, tek farkla: Konu/Kazanım burada Yıllık Plan'dan canlı değil,
// doğrudan kendi (p.haftaIcerik) alanından gelir — eski sistemde Günlük
// Plan ayrı girilir, istenirse "Yıllıktan Kopyala" ile elle senkron edilir.
function renderGunlukHaftaKartlariEski(p, seciliHaftaNo) {
  const tumHaftalar = (S.akademikTakvim && Array.isArray(S.akademikTakvim.haftalar)) ? S.akademikTakvim.haftalar : [];
  if (!tumHaftalar.length) {
    return `<div class="card small no-print" style="text-align:center;padding:24px 16px;">
      Önce <b>Yıllık Plan → Çalışma Yılı</b> sekmesinden haftalık ders takvimini oluşturun — bu akış oradaki haftaları otomatik kullanacak.
    </div>`;
  }
  if (!seciliHaftaNo) {
    return `<div class="card small no-print" style="text-align:center;padding:24px 16px;color:var(--ink-2,#666);">
      Yukarıdan bir hafta seçin — o haftanın günlük ders planı burada görünecek.
    </div>`;
  }
  const haftalar = seciliHaftaNo === "ALL" ? tumHaftalar : tumHaftalar.filter(h => h.no === seciliHaftaNo);
  const eslesenYillik = yillikPlanEslesenBul(p);
  const alanBlok = (h, field, label, rows, renk) => {
    const ic = p.haftaIcerik[h.no] || {};
    const deger = ic[field] || "";
    return `<div style="margin-bottom:8px;">
      <div class="small no-print" style="font-weight:700;margin-bottom:2px;color:${renk};">${escHtml(label)}</div>
      <textarea class="no-print" rows="${rows}" style="width:100%;font-family:inherit;font-size:12.5px;border:1px solid ${renk}55;background:${renk}0d;border-radius:6px;padding:6px;resize:vertical;" oninput="updateGunlukHaftaIcerik('${p.id}',${h.no},'${field}',this.value)" onblur="save()">${escHtml(deger)}</textarea>
      <div class="print-only" style="font-size:12.5px;"><b style="color:${renk};">${escHtml(label)}:</b><br>${nlToBr(deger)}</div>
    </div>`;
  };
  const parcalar = haftalar.map(h => {
    if (h.tatilMi) {
      return `<div class="card print-no-break small" style="text-align:center;font-weight:600;background:var(--panel-2);padding:8px;margin-bottom:10px;">${escHtml(h.tarihAraligi)} — ${escHtml(h.tatilAdi || "TATİL")}</div>`;
    }
    const ic = p.haftaIcerik[h.no] || {};
    return `
    <div class="card print-no-break" style="margin-bottom:12px;">
      <div class="small" style="border-bottom:1px solid var(--border,#ddd);padding-bottom:6px;margin-bottom:8px;">
        ${eslesenYillik ? `<button class="btn no-print" style="float:right;font-size:10.5px;padding:3px 6px;" title="Konu/Kazanım/Yöntem/Araç/Ölçme'yi Yıllık Plan'ın bu haftasından kopyala" onclick="gunlukHaftayiYilliktanKopyala('${p.id}',${h.no})">↺ Yıllıktan Kopyala</button>` : ""}
        <b>${escHtml(h.tarihAraligi)}</b>
      </div>
      ${alanBlok(h, "konu", "Konu", 2, "#0a7a3d")}
      ${alanBlok(h, "kazanim", "Kazanım", 3, "#0a7a3d")}
      <table style="width:100%;table-layout:fixed;border:none;border-collapse:separate;border-spacing:8px 0;margin-bottom:0;"><colgroup><col style="width:33.33%"><col style="width:33.33%"><col style="width:33.34%"></colgroup>
        <tr>
          <td style="border:none;padding:0;vertical-align:top;">${alanBlok(h, "giris", "Derse Giriş (Hatırlatma + Güdüleme)", 5, "#8a5a00")}</td>
          <td style="border:none;padding:0;vertical-align:top;">${alanBlok(h, "gelisme", "Dersin İşlenişi (Uygulama)", 5, "#1d4ed8")}</td>
          <td style="border:none;padding:0;vertical-align:top;">${alanBlok(h, "sonuc", "Dersin Sonu (Pekiştirme)", 5, "#7c1d6f")}</td>
        </tr>
      </table>
      <table style="width:100%;table-layout:fixed;border:none;border-collapse:separate;border-spacing:8px 0;margin-bottom:0;"><colgroup><col style="width:34%"><col style="width:33%"><col style="width:33%"></colgroup>
        <tr>
          <td style="border:none;padding:0;vertical-align:top;">${alanBlok(h, "yontem", "Yöntem ve Teknikler", 2, "#555")}</td>
          <td style="border:none;padding:0;vertical-align:top;">${alanBlok(h, "arac", "Araç ve Gereçler", 2, "#555")}</td>
          <td style="border:none;padding:0;vertical-align:top;">${alanBlok(h, "olcme", "Ölçme-Değerlendirme", 2, "#555")}</td>
        </tr>
      </table>
    </div>`;
  });
  return parcalar.join("");
}
function renderGunlukPlanTable(p) {
  // Ders Günü artık zorunlu değil — Tarih sütunu (Yıllık Plan'daki gibi)
  // haftanın tarih aralığını gösteriyor, Ders Programı'na işlenmemiş ya da
  // elle seçilmemiş bir ders de Günlük Plan'ı kullanabilsin diye. Ders
  // Günü burada sadece bilgi amaçlı, isteğe bağlı bir not.
  const otomatikGun = dersGunuDersProgramindan(p.sinif, p.ders);
  const dersGunu = otomatikGun || p.dersGunu || "";
  const dersGunuHtml = otomatikGun
    ? escHtml(otomatikGun)
    : gunlukDersGunuSecici("gp-dersgunu-" + p.id, p.dersGunu, `setGunlukDersGunu('${jsq(p.id)}',this.value)`);
  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Ders:</b> ${escHtml(p.ders)}</span>
      <span><b>Alan/Dal:</b> ${escHtml(p.alanDal || "-")}</span>
      <span><b>Sınıf:</b> ${escHtml(p.sinif)}</span>
      <span><b>Öğretmen:</b> ${escHtml(p.ogretmen || "-")}</span>
      <span><b>Ders Saati:</b> ${escHtml(p.dersSaati || "-")}</span>
      <span><b>Ders Günü:</b> ${dersGunuHtml}</span>
      <button class="btn" onclick="editPlanEntryMeta('gunluk','${p.id}')">Bilgileri Düzenle</button>
    </div>
  </div>
  <div class="print-only" style="margin-bottom:10px;">
    <b>Ders:</b> ${escHtml(p.ders)} · <b>Alan/Dal:</b> ${escHtml(p.alanDal || "-")} · <b>Sınıf:</b> ${escHtml(p.sinif)} · <b>Öğretmen:</b> ${escHtml(p.ogretmen || "-")} · <b>Ders Saati:</b> ${escHtml(p.dersSaati || "-")} · <b>Ders Günü:</b> ${escHtml(dersGunu || "-")}
  </div>
  ${renderGunlukHaftaSecici(p.id, (S.akademikTakvim && S.akademikTakvim.haftalar) || [], gunlukSeciliHaftalar[p.id])}
  ${renderGunlukHaftaKartlariEski(p, gunlukSeciliHaftalar[p.id])}
  ${renderGunlukImzaBlogu(p.ogretmen)}`;
}
// Yazdırılan/indirilen içerikte display:flex kullanılmaz (Word'ün eski HTML
// render motoru desteklemiyor, bkz. CLAUDE.md) — imza satırı gerçek bir
// tabloya çevrildi; hem Eski Sistem hem Maarif Model Günlük Plan bunu
// paylaşır.
function renderGunlukImzaBlogu(ogretmenAdi) {
  return `<div class="card print-no-break">
    <table style="width:100%;border:none;margin-top:4px;"><colgroup><col style="width:50%"><col style="width:50%"></colgroup><tr>
      <td style="border:none;">
        <div>…../…../..........</div>
        <div style="margin-top:24px;font-weight:600;">${escHtml(ogretmenAdi || "")}</div>
        <div>Alan Şefi / Öğretmen</div>
      </td>
      <td style="border:none;text-align:right;">
        <div>UYGUNDUR</div>
        <div style="margin-top:24px;font-weight:600;">${escHtml(S.kurumBilgileri.mudurAdi || "")}</div>
        <div>Okul Müdürü</div>
      </td>
    </tr></table>
  </div>`;
}
/* ---- Günlük Plan: hafta seçici ----
   37-40 haftanın tamamını art arda kart kart göstermek (eskiden böyleydi)
   ekranı gereksiz kalabalık ediyor ve sürekli kaydırma gerektiriyordu —
   kullanıcı talebi: "bütün günlük planların çıkmasına gerek yok, hangi
   haftanın günlük planını istediğimi seçeyim, sadece o açılsın". Seçim
   plan kaydı bazında tutulur (bir derste seçili hafta, başka derse
   geçilince sıfırlanmaz ama her ders kendi seçimini hatırlar); "Tüm
   Haftalar" seçeneği tam yıllık bir çıktı/yazdırma gerektiğinde eski
   davranışı (hepsi tek dokümanda) geri getirir. */
let gunlukSeciliHaftalar = {};
function setGunlukSeciliHafta(planId, deger) {
  gunlukSeciliHaftalar[planId] = deger === "ALL" ? "ALL" : (deger ? Number(deger) : null);
  renderMain();
}
function renderGunlukHaftaSecici(planId, haftalar, secili) {
  const secenekler = haftalar.filter(h => !h.tatilMi).map(h =>
    `<option value="${h.no}" ${secili === h.no ? "selected" : ""}>${escHtml(h.tarihAraligi)}</option>`
  ).join("");
  return `<div class="card no-print" style="margin-bottom:12px;">
    <div class="row small" style="flex-wrap:wrap;gap:10px;align-items:center;">
      <b>Hafta:</b>
      <select onchange="setGunlukSeciliHafta('${planId}',this.value)" style="min-width:200px;">
        <option value="" ${!secili ? "selected" : ""}>— Hafta seçin —</option>
        <option value="ALL" ${secili === "ALL" ? "selected" : ""}>Tüm Haftalar (tam yıl çıktısı)</option>
        ${secenekler}
      </select>
      ${!secili ? `<span style="color:var(--ink-2,#666);">Bir hafta seçince sadece o haftanın günlük planı görünür/yazdırılır.</span>` : ""}
    </div>
  </div>`;
}
/* ---- Günlük Plan: Maarif Model ----
   İçerik AYRI girilmez — eşleşen Yıllık Plan'ın (aynı ders+sınıf) haftalık
   içeriğinden CANLI okunur ve yazılır (tek kaynak: Yıllık Plan, bkz.
   yillikPlanEslesenBul). Böylece iki yerde aynı şeyi yazmaktan kurtulunur;
   biri değişince öbürü de kendiliğinden güncellenir.
   Yıllık Plan'ın özet TABLOSUNDAN farklı olarak (orası 37 haftayı tek
   tabloda, sütun sütun özetler) Günlük Plan burada her haftayı KENDİ
   KARTI olan, gerçek bir "günün ders planı" gibi okunan bir akış hâlinde
   gösterir — kullanıcı isteği: "günlük plan daha anlamlı ve kullanılır
   olsun". Bir ünitenin EK'i (Ölçme-Değerlendirme/Farklılaştırma) artık
   dokümanın sonunda toplu değil, o ünitenin SON haftasının hemen
   ardından, bağlamında gösterilir. İçerik/düzenleme hâlâ aynı Yıllık
   Plan alanlarına yazıyor — sadece sunum farklı.
   NOT: Kartlar içinde display:flex/grid KULLANILMAZ (Word uyumluluğu,
   bkz. CLAUDE.md) — yan yana gereken hiçbir şey yok, her alan kendi
   satırında dikey akar. */
function renderGunlukHaftaKartlariMaarif(gp, yp, seciliHaftaNo) {
  const tumHaftalar = (S.akademikTakvim && Array.isArray(S.akademikTakvim.haftalar)) ? S.akademikTakvim.haftalar : [];
  if (!tumHaftalar.length) {
    return `<div class="card small no-print" style="text-align:center;padding:24px 16px;">
      Önce <b>Yıllık Plan → Çalışma Yılı</b> sekmesinden haftalık ders takvimini oluşturun — bu akış oradaki haftaları otomatik kullanacak.
    </div>`;
  }
  if (!seciliHaftaNo) {
    return `<div class="card small no-print" style="text-align:center;padding:24px 16px;color:var(--ink-2,#666);">
      Yukarıdan bir hafta seçin — o haftanın günlük ders planı burada görünecek.
    </div>`;
  }
  const haftalar = seciliHaftaNo === "ALL" ? tumHaftalar : tumHaftalar.filter(h => h.no === seciliHaftaNo);
  const ekler = maarifUniteEkleriniHesapla(yp, tumHaftalar);
  const ekNoByUniteNo = new Map(ekler.map((ek, i) => [ek.uniteNo, i + 1]));
  const sonHaftaNoByUniteNo = new Map();
  tumHaftalar.forEach(h => {
    if (h.tatilMi) return;
    const ic = yp.haftaIcerik[h.no] || {};
    if (ic.uniteNo != null) sonHaftaNoByUniteNo.set(ic.uniteNo, h.no);
  });
  const alanBlok = (h, field, label, rows, opts) => {
    const ic = yp.haftaIcerik[h.no] || {};
    const deger = ic[field] || "";
    const stil = (opts && opts.vurgulu) ? "font-weight:700;font-size:14px;" : "font-size:12.5px;";
    return `<div style="margin-bottom:8px;">
      <div class="small no-print" style="font-weight:600;margin-bottom:2px;color:var(--ink-2,#666);">${escHtml(label)}</div>
      <textarea class="no-print" rows="${rows}" style="width:100%;font-family:inherit;${stil}border:1px solid var(--border,#ddd);border-radius:6px;padding:6px;resize:vertical;" oninput="updateYillikHaftaIcerik('${yp.id}',${h.no},'${field}',this.value)" onblur="save()">${escHtml(deger)}</textarea>
      <div class="print-only" style="${stil}"><b class="no-print">${escHtml(label)}:</b> ${nlToBr(deger)}</div>
    </div>`;
  };
  // Dersin fiilen NASIL işleneceğine dair kişisel/uygulamalı kısım — Yıllık
  // Plan'ın resmi/stratejik alanlarından (Konu, Öğrenme Çıktıları vb.) FARKLI
  // bir veri kaynağından (gp.haftaIcerik, updateGunlukHaftaIcerik ile)
  // okunur/yazılır; Yıllık Plan'daki metni tekrar etmenin öğretmene hiçbir
  // katkısı olmadığı belirtildi (kullanıcı talebi) — bu yüzden ayrı,
  // kendi başına dolu bir alan.
  const gunlukAlanBlok = (h, field, label, rows, renk) => {
    const gic = gp.haftaIcerik[h.no] || {};
    const deger = gic[field] || "";
    return `<div style="margin-bottom:8px;">
      <div class="small no-print" style="font-weight:700;margin-bottom:2px;color:${renk};">${escHtml(label)}</div>
      <textarea class="no-print" rows="${rows}" style="width:100%;font-family:inherit;font-size:12.5px;border:1px solid ${renk}55;background:${renk}0d;border-radius:6px;padding:6px;resize:vertical;" oninput="updateGunlukHaftaIcerik('${gp.id}',${h.no},'${field}',this.value)" onblur="save()">${escHtml(deger)}</textarea>
      <div class="print-only" style="font-size:12.5px;"><b style="color:${renk};">${escHtml(label)}:</b><br>${nlToBr(deger)}</div>
    </div>`;
  };
  const parcalar = haftalar.map(h => {
    if (h.tatilMi) {
      return `<div class="card print-no-break small" style="text-align:center;font-weight:600;background:var(--panel-2);padding:8px;margin-bottom:10px;">${escHtml(h.tarihAraligi)} — ${escHtml(h.tatilAdi || "TATİL")}</div>`;
    }
    const ic = yp.haftaIcerik[h.no] || {};
    const gic = gp.haftaIcerik[h.no] || {};
    const ekNo = (ic.uniteNo != null && ekNoByUniteNo.has(ic.uniteNo)) ? ekNoByUniteNo.get(ic.uniteNo) : null;
    let kart = `
    <div class="card print-no-break" style="margin-bottom:12px;">
      <div class="small" style="border-bottom:1px solid var(--border,#ddd);padding-bottom:6px;margin-bottom:8px;">
        <b>${escHtml(h.tarihAraligi)}</b> · Ders Saati: ${escHtml(ic.dersSaatiNot || "-")}${ekNo ? ` · <b>EK ${ekNo}</b>` : ""}
      </div>
      <div class="small" style="color:var(--ink-2,#666);margin-bottom:2px;">${escHtml((ic.uniteTema || "").replace(/\n/g, " "))} — <b>${escHtml(ic.konu || "")}</b></div>
      ${gunlukAlanBlok(h, "kazanim", "Bu Derste Hedeflenen", 2, "#0a7a3d")}
      <table style="width:100%;table-layout:fixed;border:none;border-collapse:separate;border-spacing:8px 0;margin-bottom:0;"><colgroup><col style="width:33.33%"><col style="width:33.33%"><col style="width:33.34%"></colgroup>
        <tr>
          <td style="border:none;padding:0;vertical-align:top;">${gunlukAlanBlok(h, "giris", "Derse Giriş (Hatırlatma + Güdüleme)", 5, "#8a5a00")}</td>
          <td style="border:none;padding:0;vertical-align:top;">${gunlukAlanBlok(h, "gelisme", "Dersin İşlenişi (Uygulama)", 5, "#1d4ed8")}</td>
          <td style="border:none;padding:0;vertical-align:top;">${gunlukAlanBlok(h, "sonuc", "Dersin Sonu (Pekiştirme)", 5, "#7c1d6f")}</td>
        </tr>
      </table>
      <table style="width:100%;table-layout:fixed;border:none;border-collapse:separate;border-spacing:8px 0;margin-bottom:8px;"><colgroup><col style="width:34%"><col style="width:33%"><col style="width:33%"></colgroup>
        <tr>
          <td style="border:none;padding:0;vertical-align:top;">${gunlukAlanBlok(h, "yontem", "Yöntem ve Teknikler", 2, "#555")}</td>
          <td style="border:none;padding:0;vertical-align:top;">${gunlukAlanBlok(h, "arac", "Araç ve Gereçler", 2, "#555")}</td>
          <td style="border:none;padding:0;vertical-align:top;">${gunlukAlanBlok(h, "olcme", "Bugünkü Kontrol / Değerlendirme", 2, "#555")}</td>
        </tr>
      </table>
      <details class="no-print" style="margin-top:4px;">
        <summary class="small" style="cursor:pointer;color:var(--ink-2,#666);">Yıllık Plan referansı (Öğrenme Çıktıları, Süreç Bileşenleri, Eğilimler, SDB, Değerler, Okuryazarlık, Becerilerarası İlişkiler, Belirli Gün, Uygulama Faaliyetleri)</summary>
        <div style="margin-top:8px;">
          ${alanBlok(h, "ogrenmeCiktilari", "Öğrenme Çıktıları", 3)}
          ${alanBlok(h, "surecBilesenleri", "Süreç Bileşenleri", 4)}
          ${alanBlok(h, "egilimler", "Eğilimler", 2)}
          ${alanBlok(h, "sdb", "Sosyal-Duygusal Öğrenme Becerileri", 2)}
          ${alanBlok(h, "degerler", "Değerler", 2)}
          ${alanBlok(h, "okuryazarlik", "Okuryazarlık Becerileri", 2)}
          ${alanBlok(h, "beceriGrubu", "Becerilerarası İlişkiler", 2)}
          ${alanBlok(h, "belirliGunHafta", "Belirli Gün ve Haftalar", 1)}
          ${alanBlok(h, "uygulamaFaaliyetleri", "Uygulama Faaliyetleri/Etkinlikler", 3)}
        </div>
      </details>
      <div class="print-only" style="font-size:11px;color:#555;margin-top:4px;">
        <b>Öğrenme Çıktıları:</b> ${nlToBr(ic.ogrenmeCiktilari || "")}<br>
        <b>Süreç Bileşenleri:</b> ${nlToBr(ic.surecBilesenleri || "")}<br>
        ${ic.egilimler ? `<b>Eğilimler:</b> ${nlToBr(ic.egilimler)}<br>` : ""}
        <b>SDB:</b> ${nlToBr(ic.sdb || "")} · <b>Değerler:</b> ${nlToBr(ic.degerler || "")} · <b>Okuryazarlık:</b> ${nlToBr(ic.okuryazarlik || "")}
        ${ic.beceriGrubu ? `<br><b>Becerilerarası İlişkiler:</b> ${nlToBr(ic.beceriGrubu)}` : ""}
        ${ic.belirliGunHafta ? `<br><b>Belirli Gün ve Haftalar:</b> ${nlToBr(ic.belirliGunHafta)}` : ""}
        ${ic.uygulamaFaaliyetleri ? `<br><b>Uygulama Faaliyetleri/Etkinlikler:</b> ${nlToBr(ic.uygulamaFaaliyetleri)}` : ""}
      </div>
    </div>`;
    const ekBurada = ic.uniteNo != null && sonHaftaNoByUniteNo.get(ic.uniteNo) === h.no
      ? ekler.find(ek => ek.uniteNo === ic.uniteNo) : null;
    if (ekBurada) kart += renderMaarifEkKarti(yp, ekBurada, ekNoByUniteNo.get(ekBurada.uniteNo), MAARIF_GUNLUK_EK_ALANLAR);
    return kart;
  });
  return parcalar.join("") + renderMaarifOkulTemelliKarti(yp);
}
function renderGunlukPlanTableMaarif(p) {
  const yp = yillikPlanEslesenBul(p);
  if (!yp || yp.sistem !== "maarif") {
    return `<div class="card no-print">
      <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
        <span><b>Ders:</b> ${escHtml(p.ders)}</span>
        <span><b>Sınıf:</b> ${escHtml(p.sinif)}</span>
        <button class="btn" onclick="editPlanEntryMeta('gunluk','${p.id}')">Bilgileri Düzenle</button>
      </div>
      <p class="small" style="margin-top:10px;">Bu ders Maarif Model olarak işaretli ama aynı ders+sınıfla eşleşen bir Maarif Model Yıllık Plan bulunamadı — önce Yıllık Plan'da bu ders ve sınıfı Maarif Model olarak oluşturun.</p>
    </div>`;
  }
  // Ders Günü artık zorunlu değil — Tarih sütunu (Yıllık Plan'daki gibi)
  // haftanın tarih aralığını gösteriyor, Ders Programı'na işlenmemiş ya da
  // elle seçilmemiş bir ders de Günlük Plan'ı kullanabilsin diye. Ders
  // Günü burada sadece bilgi amaçlı, isteğe bağlı bir not.
  const otomatikGun = dersGunuDersProgramindan(p.sinif, p.ders);
  const dersGunu = otomatikGun || p.dersGunu || "";
  const dersGunuHtml = otomatikGun
    ? escHtml(otomatikGun)
    : gunlukDersGunuSecici("gp-dersgunu-" + p.id, p.dersGunu, `setGunlukDersGunu('${jsq(p.id)}',this.value)`);
  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Ders:</b> ${escHtml(p.ders)}</span>
      <span><b>Alan/Dal:</b> ${escHtml(p.alanDal || "-")}</span>
      <span><b>Sınıf:</b> ${escHtml(p.sinif)}</span>
      <span><b>Öğretmen:</b> ${escHtml(p.ogretmen || "-")}</span>
      <span><b>Ders Saati:</b> ${escHtml(p.dersSaati || "-")}</span>
      <span><b>Ders Günü:</b> ${dersGunuHtml}</span>
      <button class="btn" onclick="editPlanEntryMeta('gunluk','${p.id}')">Bilgileri Düzenle</button>
    </div>
    <p class="small no-print" style="margin-top:8px;color:var(--ink-2,#666);">Bu dersin içeriği (Konu, Öğrenme Çıktıları, EKLER vb.) <b>Yıllık Plan ile paylaşılır</b> — buradan yapacağınız her değişiklik Yıllık Plan'a da yansır, Yıllık Plan'da yapılan her değişiklik de buraya.</p>
  </div>
  <div class="print-only" style="margin-bottom:10px;">
    <b>Ders:</b> ${escHtml(p.ders)} · <b>Alan/Dal:</b> ${escHtml(p.alanDal || "-")} · <b>Sınıf:</b> ${escHtml(p.sinif)} · <b>Öğretmen:</b> ${escHtml(p.ogretmen || "-")} · <b>Ders Saati:</b> ${escHtml(p.dersSaati || "-")} · <b>Ders Günü:</b> ${escHtml(dersGunu || "-")}
  </div>
  ${renderGunlukHaftaSecici(p.id, (S.akademikTakvim && S.akademikTakvim.haftalar) || [], gunlukSeciliHaftalar[p.id])}
  ${renderGunlukHaftaKartlariMaarif(p, yp, gunlukSeciliHaftalar[p.id])}
  ${renderGunlukImzaBlogu(p.ogretmen)}`;
}
/* Yıllık/Günlük Plan'ın "sinif" alanı serbest metin (ör. "AMP 10-A") — bu
   yüzden sol menüdeki Aktif Dal süzgecini burada agresif uygulamıyoruz:
   ayrıştırılamayan veya tanımsız şubeli kayıtlar HER ZAMAN gösterilir,
   hiçbir geçmiş kayıt sessizce kaybolmaz. Sadece net bir dal eşleşmesi
   varsa ve seçili dala ait değilse gizlenir. */
function planGirdisiGorunurMu(sinifAdi) {
  if (dalFiltresi === "ALL") return true;
  const dal = dalTanimiForSinifAdi(sinifAdi);
  if (!dal) return true;
  return dal.id === dalFiltresi;
}
function planGirdileriniFiltrele(entries) {
  return dalFiltresi === "ALL" ? entries : entries.filter(e => planGirdisiGorunurMu(e.sinif));
}
/* Dal→Sınıf→Ders kademeli seçici — Ders Bilgi Formları'ndaki
   Program→Sınıf→Ders deseninin aynısı: önce Dal seçilir, sonra o dala ait
   sınıflar, sonra o sınıfın dersleri açılır — hepsi tek bir uzun listede
   karışık gösterilmez. "sinif" alanı serbest metin olduğu için ayrıştırıp
   bir dala kesin bağlayamadığımız kayıtlar "Diğer / Eşleşmeyen Sınıflar"
   adıyla ayrı bir dal gibi listelenir — hiçbir kayıt sessizce kaybolmaz. */
let activePlanDal = { yillik: null, gunluk: null };
let activePlanSinif = { yillik: null, gunluk: null };
function planGirdiDalId(e) {
  const dal = dalTanimiForSinifAdi(e.sinif);
  return dal ? dal.id : "__DIGER__";
}
/* "__DIGER__" kovası sadece 9. sınıf değil, DAL_OZEL_KATEGORILER'deki (model.js)
   her kategoriyi (ORTAK9, ORTAK, IDARI, SERT, HERDAL) kapsar — ama kullanıcı
   isteği (2026 Aralık): bu ekranda GERÇEKTE görünen kayıtların hepsi 9. sınıfsa
   (bugün için öyle — Yıllık Plan'daki tek içerik AMP 9A dersleri), etiket
   belirsiz "Diğer / Eşleşmeyen Sınıflar" yerine açıkça "9. Sınıf Ortak
   Dersler" göstersin. İleride 10-12. sınıf ORTAK/İDARİ bir kayıt eklenirse
   (karışık grade) eski genel etikete otomatik döner — asla yanlış etiketle
   "9. sınıf" denmez. */
function planDalSecenekleri(entries) {
  const varOlanlar = new Set(entries.map(planGirdiDalId));
  const liste = S.dalTanimlari.filter(d => varOlanlar.has(d.id)).map(d => ({ value: d.id, label: d.ad }));
  if (varOlanlar.has("__DIGER__")) {
    const digerEntries = entries.filter(e => planGirdiDalId(e) === "__DIGER__");
    const grades = new Set(digerEntries.map(e => sinifAdiGradeCikar(e.sinif)).filter(g => g != null));
    const digerLabel = (grades.size === 1 && grades.has(9)) ? "9. Sınıf Ortak Dersler" : "Diğer / Eşleşmeyen Sınıflar";
    liste.push({ value: "__DIGER__", label: digerLabel });
  }
  return liste;
}
function planSinifSecenekleri(entries, dalValue) {
  return [...new Set(entries.filter(e => planGirdiDalId(e) === dalValue).map(e => e.sinif))]
    .sort((a, b) => a.localeCompare(b, "tr", { numeric: true }));
}
function planDersSecenekleri(entries, dalValue, sinif) {
  return entries.filter(e => planGirdiDalId(e) === dalValue && e.sinif === sinif).sort((a, b) => a.ders.localeCompare(b.ders, "tr"));
}
function selectPlanDal(kind, v) { activePlanDal[kind] = v; activePlanSinif[kind] = null; activePlanEntryId[kind] = null; renderMain(); }
function selectPlanSinif(kind, v) { activePlanSinif[kind] = v; activePlanEntryId[kind] = null; renderMain(); }
function planKademeliSeciciVeAktifGirdi(kind, entries) {
  const dalSecenekleri = planDalSecenekleri(entries);
  if (activePlanDal[kind] && !dalSecenekleri.some(d => d.value === activePlanDal[kind])) activePlanDal[kind] = null;
  const dalBar = entries.length === 0 ? "" : `
    <div class="card no-print">
      <div class="small" style="margin-bottom:6px;font-weight:600;">1) Dal</div>
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("plan-dal-" + kind, dalSecenekleri, activePlanDal[kind], `selectPlanDal('${jsq(kind)}','{v}')`)}
      </div>
    </div>`;
  if (!activePlanDal[kind]) return { listHtml: dalBar, activeEntry: null };

  const siniflar = planSinifSecenekleri(entries, activePlanDal[kind]);
  if (activePlanSinif[kind] && !siniflar.includes(activePlanSinif[kind])) activePlanSinif[kind] = null;
  const sinifBar = `
    <div class="card no-print">
      <div class="small" style="margin-bottom:6px;font-weight:600;">2) Sınıf</div>
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("plan-sinif-" + kind, siniflar.map(s => ({ value: s, label: s })), activePlanSinif[kind], `selectPlanSinif('${jsq(kind)}','{v}')`)}
      </div>
    </div>`;
  if (!activePlanSinif[kind]) return { listHtml: dalBar + sinifBar, activeEntry: null };

  const dersler = planDersSecenekleri(entries, activePlanDal[kind], activePlanSinif[kind]);
  if (activePlanEntryId[kind] && !dersler.some(e => e.id === activePlanEntryId[kind])) activePlanEntryId[kind] = null;
  const dersBar = `
    <div class="card no-print">
      <div class="small" style="margin-bottom:6px;font-weight:600;">3) Ders</div>
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("plan-ders-" + kind, dersler.map(e => ({ value: e.id, label: e.ders })), activePlanEntryId[kind], `selectPlanEntry('${jsq(kind)}','{v}')`)}
      </div>
    </div>`;
  const activeEntry = dersler.find(e => e.id === activePlanEntryId[kind]) || null;
  return { listHtml: dalBar + sinifBar + dersBar, activeEntry };
}
/* Yeni eklenen/kopyalanan bir plan, kademeli seçicide o anda açık dal/sınıf
   tiers'ına denk gelmiyorsa görünmez kalmasın diye tierları da senkronize
   eder. */
function planKademeyiGirdiyeSenkronizeEt(kind, entry) {
  activePlanDal[kind] = planGirdiDalId(entry);
  activePlanSinif[kind] = entry.sinif;
}
function viewPlanModule() {
  const kind = "gunluk";
  const title = "Günlük Plan";
  const aciklama = "Her dersin konu/kazanım/giriş-gelişme-sonuç/yöntem/ölçme-değerlendirme detayları. Kendi Excel dosyanızı yükleyerek veya elle düzenleyerek doldurabilirsiniz.";

  const entries = planGirdileriniFiltrele(S.gunlukPlanlar.slice().sort((a, b) => (a.sinif + a.ders).localeCompare(b.sinif + b.ders, "tr")));
  const { listHtml, activeEntry } = planKademeliSeciciVeAktifGirdi(kind, entries);

  const contentHtml = activeEntry
    ? (activeEntry.sistem === "maarif" ? renderGunlukPlanTableMaarif(activeEntry) : renderGunlukPlanTable(activeEntry))
    : `<div class="card small no-print" style="text-align:center;padding:30px 20px;">
      ${entries.length === 0 ? "Henüz yüklenmiş bir günlük plan yok." : "Devam etmek için yukarıdan Dal, Sınıf ve Ders seçin."}
    </div>`;

  const dosyaAdi = activeEntry ? (title + " - " + activeEntry.sinif + " - " + activeEntry.ders) : title;

  return `
  <div class="card no-print">
    <h2>${title}</h2>
    <p class="small">${aciklama}</p>
    ${activeEntry ? `<div class="row no-print" style="margin-top:8px;"><button class="btn danger" onclick="deletePlanEntry('${kind}','${activeEntry.id}')">Bu Planı Sil</button></div>${belgeAracCubugu(dosyaAdi, true, "indirGunlukPlanExcel")}` : ""}
  </div>
  ${listHtml}
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    ${contentHtml}
  </div>`;
}

/* ---- Yıllık Plan: Çalışma Yılı + Yıllık Plan Seç alt sekmeleri ---- */
let activeYillikAltTab = "sec";
function setYillikAltTab(id) { activeYillikAltTab = id; renderMain(); }
function renderCalismaYiliTab() {
  return `
  <div class="card no-print">
    <p class="small">Burada girdiğiniz öğretim yılı, sınav tarihleri, önemli gün/haftalar ve haftalık ders takvimi — <b>Yıllık Plan Seç</b> sekmesindeki bütün ders sayfalarına otomatik uygulanır. Bir tarihi burada değiştirdiğinizde tekrar hiçbir şey yapmanıza gerek kalmadan her ders sayfası güncellenir.</p>
  </div>
  ${renderAkademikTakvimKarti()}`;
}
// Dersler tek listede gösterilir — Eski Sistem/Maarif Model ayrımı
// kullanıcıya hiçbir şekilde gösterilmez (iki ayrı "sistem" seçimi kafa
// karıştırır). Her ders zaten hangi şablona aitse (p.sistem) onunla
// render edilir (bkz. renderYillikPlanIcerik) — bir ders yeni müfredata
// taşındığında (bkz. model.js'teki tek seferlik migrasyonlar) listede
// otomatik olarak yeni şablonuyla görünür, eskisi kalmaz.
function renderYillikPlanSecTab() {
  const entries = planGirdileriniFiltrele(S.yillikPlanlar.slice().sort((a, b) => (a.sinif + a.ders).localeCompare(b.sinif + b.ders, "tr")));
  const { listHtml, activeEntry } = planKademeliSeciciVeAktifGirdi("yillik", entries);

  const contentHtml = activeEntry ? renderYillikPlanIcerik(activeEntry) : `<div class="card small no-print" style="text-align:center;padding:30px 20px;">
      ${entries.length === 0 ? "Henüz yüklenmiş bir yıllık plan yok." : "Devam etmek için yukarıdan Dal, Sınıf ve Ders seçin."}
    </div>`;

  const dosyaAdi = activeEntry ? ("Yıllık Plan - " + activeEntry.sinif + " - " + activeEntry.ders) : "Yıllık Plan";

  return `
  ${activeEntry ? `
  <div class="card no-print">
    <div class="row no-print">
      <button class="btn danger" onclick="deletePlanEntry('yillik','${activeEntry.id}')">Bu Planı Sil</button>
    </div>
    ${belgeAracCubugu(dosyaAdi, activeEntry.sistem === "maarif", "indirYillikPlanExcel")}
  </div>` : ""}
  ${listHtml}
  <div class="print-area">
    ${contentHtml}
  </div>`;
}
function viewYillikPlanModule() {
  const altTabs = [
    { id: "calisma-yili", label: "Çalışma Yılı" },
    { id: "sec", label: "Yıllık Plan Seç" }
  ];
  const tabBar = `
  <div class="card no-print">
    <h2>Yıllık Plan</h2>
    <p class="small">Her dersin haftalık kazanım/konu dağılımı. Önce <b>Çalışma Yılı</b>'nı kurun (öğretim yılı, sınav tarihleri, tatiller, haftalık takvim) — sonra <b>Yıllık Plan Seç</b>'ten dersleri elle doldurun ya da kendi Excel dosyanızı yükleyin.</p>
    <div class="row" style="margin-top:10px;">
      ${altTabs.map(t => `<button class="btn ${activeYillikAltTab === t.id ? 'primary' : ''}" onclick="setYillikAltTab('${t.id}')">${t.label}</button>`).join("")}
    </div>
  </div>`;
  const body = activeYillikAltTab === "calisma-yili" ? renderCalismaYiliTab() : renderYillikPlanSecTab();
  return tabBar + body;
}

/* ---- Ders Bilgi Formları (MEB çerçeve öğretim programı kaynak belgeleri) ----
   src/js/ders-bilgi-formu-data.js içindeki DERS_BILGI_FORMLARI dizisinden
   okunur — kaydedilebilir bir S alanı değil, sadece MEB'in yayınladığı
   ders bilgi formu belgelerinin (AMP ve MESEM) programa gömülmüş, salt
   okunur bir kopyası. Üç farklı belge şekli var: (1) MESEM tam formlar —
   amaç/kazanım/modül tablosu hepsi ayrı ayrı; (2) AMP tablo formatlı
   belgeler — aynı alanlar var ama bazı alt alanlar (konular, modül süresi
   vb.) o belge biçiminde ayrı sütun olarak yer almıyor; (3) bazı kaynak
   PDF'ler sadece ham metin olarak çıkarılabildi (yapılandırılmış tablo
   yok) — bu durumda kaynak metin olduğu gibi gösterilir. */
let activeDbfProgram = null;
let activeDbfSinif = null;
let activeDbfDersAdi = null;
function dbfKayitlar() { return (typeof DERS_BILGI_FORMLARI !== "undefined" ? DERS_BILGI_FORMLARI : []); }
function dbfProgramlar() { return [...new Set(dbfKayitlar().map(r => r.program))]; }
function dbfSiniflar(program) {
  let siniflar = [...new Set(dbfKayitlar().filter(r => r.program === program).map(r => r.sinif))]
    .sort((a, b) => a.localeCompare(b, "tr", { numeric: true }));
  if (dalFiltresi !== "ALL") {
    siniflar = siniflar.filter(s => {
      const dal = dalTanimiForSinifAdi(s);
      return !dal || dal.id === dalFiltresi;
    });
  }
  return siniflar;
}
function dbfDersler(program, sinif) {
  return dbfKayitlar().filter(r => r.program === program && r.sinif === sinif)
    .sort((a, b) => a.dersAdi.localeCompare(b.dersAdi, "tr"));
}
function dbfKayit(program, sinif, dersAdi) {
  return dbfKayitlar().find(r => r.program === program && r.sinif === sinif && r.dersAdi === dersAdi);
}
function selectDbfProgram(v) { activeDbfProgram = v; activeDbfSinif = null; activeDbfDersAdi = null; renderMain(); }
function selectDbfSinif(v) { activeDbfSinif = v; activeDbfDersAdi = null; renderMain(); }
function selectDbfDers(v) { activeDbfDersAdi = v; renderMain(); }
function renderDbfDetay(r) {
  const yapilandirilmisVarMi = !!(r.dersAmaci || (r.modulTablosu && r.modulTablosu.length) || (r.moduller && r.moduller.length));
  if (!yapilandirilmisVarMi) {
    return `
    <div class="card small no-print" style="margin-bottom:10px;background:var(--bg-2, #f4f4f8);">
      Bu ders için kaynak belgeden çıkarılan ham metin bulunuyor; belge biçimi nedeniyle amaç/kazanım/modül tablosu ayrı ayrı ayrıştırılamadı. Aşağıda kaynak belgenin metni olduğu gibi gösteriliyor.
    </div>
    <div style="white-space:pre-wrap;font-family:inherit;font-size:12.5px;line-height:1.5;">${nlToBr(r.metinIcerik || "")}</div>
    <p class="small" style="margin-top:14px;">Kaynak: ${escHtml(r.kaynakDosya || "")}</p>`;
  }
  const kazanimlarHtml = (r.kazanimlar && r.kazanimlar.length)
    ? `<ul style="margin:6px 0 14px 18px;">${r.kazanimlar.map(k => `<li>${escHtml(k)}</li>`).join("")}</ul>`
    : `<p class="small" style="margin-bottom:14px;">Kazanım bilgisi bu belge biçiminde ayrı olarak listelenmemiş.</p>`;
  const tabloHtml = (r.modulTablosu && r.modulTablosu.length) ? `
    <table style="margin-top:6px;"><thead><tr><th>Modül Adı</th><th>Konular</th><th>Kazanım Sayısı (Modül)</th><th>Kazanım Sayısı (Ders)</th><th>Ders Saati</th><th>Ağırlık (%)</th></tr></thead>
    <tbody>${r.modulTablosu.map(m => `<tr><td>${escHtml(m.modulAdi)}</td><td>${escHtml(m.konular)}</td><td>${escHtml(m.kazanimSayisiModul)}</td><td>${escHtml(m.kazanimSayisiDers)}</td><td>${escHtml(m.dersSaati)}</td><td>${escHtml(m.agirlik)}</td></tr>`).join("")}</tbody></table>` : "";
  const modullerHtml = (r.moduller && r.moduller.length) ? r.moduller.map(m => `
    <div style="margin-top:14px;">
      <div style="font-weight:600;">${escHtml(m.modulAdi)}${m.modulSuresi ? " (" + escHtml(m.modulSuresi) + ")" : ""}</div>
      ${m.modulAmaci ? `<p class="small" style="margin:4px 0;">${escHtml(m.modulAmaci)}</p>` : ""}
      ${(m.konular && m.konular.length) ? `<div class="small" style="margin-top:4px;"><b>Konular:</b><ul style="margin:4px 0 0 18px;">${m.konular.map(k => `<li>${escHtml(k)}</li>`).join("")}</ul></div>` : ""}
      ${(m.kazanimBasarimOlcutleri && m.kazanimBasarimOlcutleri.length) ? `<div class="small" style="margin-top:4px;"><b>Kazanımlar ve Başarım Ölçütleri:</b>${m.kazanimBasarimOlcutleri.map(kb => `
        <div style="margin:6px 0 0 8px;">
          <div>• ${escHtml(kb.kazanim)}</div>
          ${kb.basarimOlcutleri ? (Array.isArray(kb.basarimOlcutleri)
            ? `<ul style="margin:2px 0 0 26px;">${kb.basarimOlcutleri.map(o => `<li>${escHtml(o)}</li>`).join("")}</ul>`
            : `${(kb.basarimOlcutleri.bilgi && kb.basarimOlcutleri.bilgi.length) ? `<div style="margin:2px 0 0 18px;"><i>Bilgi:</i><ul style="margin:2px 0 0 18px;">${kb.basarimOlcutleri.bilgi.map(o => `<li>${escHtml(o)}</li>`).join("")}</ul></div>` : ""}${(kb.basarimOlcutleri.beceri && kb.basarimOlcutleri.beceri.length) ? `<div style="margin:2px 0 0 18px;"><i>Beceri:</i><ul style="margin:2px 0 0 18px;">${kb.basarimOlcutleri.beceri.map(o => `<li>${escHtml(o)}</li>`).join("")}</ul></div>` : ""}`) : ""}
        </div>`).join("")}</div>`
        : (m.kazanimlar && m.kazanimlar.length) ? `<div class="small" style="margin-top:4px;"><b>Kazanımlar:</b><ul style="margin:4px 0 0 18px;">${m.kazanimlar.map(k => `<li>${escHtml(k)}</li>`).join("")}</ul></div>` : ""}
      ${(m.basarimOlcutleriModulSeviyesi && m.basarimOlcutleriModulSeviyesi.length) ? `<div class="small" style="margin-top:4px;"><b>Başarım Ölçütleri:</b><ul style="margin:4px 0 0 18px;">${m.basarimOlcutleriModulSeviyesi.map(o => `<li>${escHtml(o)}</li>`).join("")}</ul></div>` : ""}
      ${(m.aciklamalar && m.aciklamalar.length) ? `<div class="small" style="margin-top:4px;"><b>Açıklamalar:</b><ul style="margin:4px 0 0 18px;">${m.aciklamalar.map(a => `<li>${escHtml(a)}</li>`).join("")}</ul></div>` : ""}
      ${(m.icerikMaddeleri && m.icerikMaddeleri.length) ? `<div class="small" style="margin-top:4px;"><b>Konular ve Kazanımlar:</b><ul style="margin:4px 0 0 18px;">${m.icerikMaddeleri.map(k => `<li>${escHtml(k)}</li>`).join("")}</ul></div>` : ""}
    </div>`).join("") : "";
  return `
  <div style="margin-bottom:10px;"><b>Dersin Adı:</b> ${escHtml(r.dersAdi)}</div>
  <div class="row small" style="flex-wrap:wrap;gap:16px;margin-bottom:10px;">
    ${r.dersSuresi ? `<span><b>Ders Süresi:</b> ${escHtml(r.dersSuresi)}</span>` : ""}
    ${r.dersSinifi ? `<span><b>Dersin Sınıfı:</b> ${escHtml(r.dersSinifi)}</span>` : ""}
  </div>
  ${r.dersAmaci ? `<p style="margin-bottom:10px;"><b>Dersin Amacı:</b> ${escHtml(r.dersAmaci)}</p>` : ""}
  <div style="font-weight:600;margin-top:10px;">Dersin Kazanımları</div>
  ${kazanimlarHtml}
  ${r.ortamDonanim ? `<div style="font-weight:600;margin-top:14px;">Eğitim-Öğretim Ortam ve Donanımı</div><p style="white-space:pre-wrap;margin:6px 0 0;">${nlToBr(r.ortamDonanim)}</p>` : ""}
  ${r.olcmeDegerlendirme ? `<div style="font-weight:600;margin-top:14px;">Ölçme ve Değerlendirme</div><p style="margin:6px 0 0;">${escHtml(r.olcmeDegerlendirme)}</p>` : ""}
  ${tabloHtml ? `<div style="font-weight:600;margin-top:14px;">Modül-Kazanım-Süre Tablosu</div>${tabloHtml}` : ""}
  ${modullerHtml ? `<div style="font-weight:600;margin-top:16px;">Modüller</div>${modullerHtml}` : ""}
  ${r.kazanimSayisiSureTablosuHam ? `<div style="font-weight:600;margin-top:16px;">Kazanım Sayısı ve Süre Tablosu / Öğrenme Birimi Konuları ve Kazanım Açıklamaları</div>
    <div class="small no-print" style="margin:4px 0 8px;color:var(--muted,#777);">Bu tablo kaynak belgeden (PDF) ayrıştırılamayan sütun yapısı nedeniyle kaynaktaki metin biçimiyle gösteriliyor.</div>
    <div style="white-space:pre-wrap;font-family:inherit;font-size:12.5px;line-height:1.5;">${nlToBr(r.kazanimSayisiSureTablosuHam)}</div>` : ""}
  ${r.uygulamaFaaliyetleri ? `<div style="font-weight:600;margin-top:16px;">Uygulama Faaliyetleri/Temrinler</div><div style="white-space:pre-wrap;margin:6px 0 0;">${nlToBr(r.uygulamaFaaliyetleri)}</div>` : ""}
  ${r.dersUygulamaAciklamalari ? `<div style="font-weight:600;margin-top:16px;">Dersin Uygulanmasına İlişkin Açıklamalar</div><div style="white-space:pre-wrap;margin:6px 0 0;">${nlToBr(r.dersUygulamaAciklamalari)}</div>` : ""}
  <p class="small no-print" style="margin-top:16px;">Kaynak: ${escHtml(r.kaynakDosya || "")}</p>`;
}
function viewDersBilgiFormu() {
  const programlar = dbfProgramlar();
  if (programlar.length === 0) {
    return `<div class="card no-print"><h2>Ders Bilgi Formları</h2><p class="small">Henüz kaynak belge yüklenmemiş.</p></div>`;
  }
  if (activeDbfProgram && !programlar.includes(activeDbfProgram)) activeDbfProgram = null;

  const ustBar = `
  <div class="card no-print">
    <h2>Ders Bilgi Formları</h2>
    <p class="small">MEB çerçeve öğretim programlarına ait ders bilgi formları — dersin amacı, kazanımları ve modül/konu tablosu. Yıllık Plan ve Günlük Plan hazırlarken referans olarak kullanabilirsiniz. Program, sonra sınıf, sonra ders seçin.</p>
  </div>`;

  const programBar = `
  <div class="card no-print">
    <div class="small" style="margin-bottom:6px;font-weight:600;">1) Program</div>
    <div class="row" style="flex-wrap:wrap;">
      ${sekmeDropdown("dbf-program", programlar.map(p => ({ value: p, label: p })), activeDbfProgram, "selectDbfProgram('{v}')")}
    </div>
  </div>`;

  if (!activeDbfProgram) return ustBar + programBar;

  const siniflar = dbfSiniflar(activeDbfProgram);
  if (activeDbfSinif && !siniflar.includes(activeDbfSinif)) activeDbfSinif = null;
  const sinifBar = `
  <div class="card no-print">
    <div class="small" style="margin-bottom:6px;font-weight:600;">2) Sınıf</div>
    <div class="row" style="flex-wrap:wrap;">
      ${sekmeDropdown("dbf-sinif", siniflar.map(s => ({ value: s, label: s })), activeDbfSinif, "selectDbfSinif('{v}')")}
    </div>
  </div>`;

  if (!activeDbfSinif) return ustBar + programBar + sinifBar;

  const dersler = dbfDersler(activeDbfProgram, activeDbfSinif);
  if (activeDbfDersAdi && !dersler.some(d => d.dersAdi === activeDbfDersAdi)) activeDbfDersAdi = null;
  const dersBar = `
  <div class="card no-print">
    <div class="small" style="margin-bottom:6px;font-weight:600;">3) Ders</div>
    <div class="row" style="flex-wrap:wrap;">
      ${sekmeDropdown("dbf-ders", dersler.map(d => ({ value: d.dersAdi, label: d.dersAdi })), activeDbfDersAdi, "selectDbfDers('{v}')")}
    </div>
  </div>`;

  if (!activeDbfDersAdi) return ustBar + programBar + sinifBar + dersBar;

  const kayit = dbfKayit(activeDbfProgram, activeDbfSinif, activeDbfDersAdi);
  const dosyaAdi = "Ders Bilgi Formu - " + activeDbfDersAdi + " - " + activeDbfSinif;
  return `
  ${ustBar}
  ${programBar}
  ${sinifBar}
  ${dersBar}
  <div class="card no-print">${belgeAracCubugu(dosyaAdi)}</div>
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    <div class="card" style="overflow-x:auto;">${kayit ? renderDbfDetay(kayit) : '<p class="small">Kayıt bulunamadı.</p>'}</div>
  </div>`;
}

/* ---- Öğrenci Listesi (tek merkezi kaynak) ----
   Her öğretim yılı başında e-Okul'dan alınan "Sınıf Listesi" PDF'i buraya
   içe aktarılır; Beceri Sınavı, Kalfalık/Ustalık Sınavı ve Norm Kadro gibi
   öğrenci listesine ihtiyaç duyan modüller listeyi buradan çeker — her
   modülde ayrı ayrı öğrenci girmeye gerek kalmaz. */
let activeOgrenciListesiSinif = null;
function ogrencilerForSinif(sinif) {
  return S.ogrenciListesi.filter(o => o.sinif === sinif).sort((a, b) => (Number(a.okulNo) || 0) - (Number(b.okulNo) || 0));
}
function ogrenciListesiSiniflari() {
  const set = new Set(S.ogrenciListesi.map(o => o.sinif));
  S.classes.filter(c => c.grade > 0 && !c.excludeFromDistribution).forEach(c => set.add(c.name));
  return Array.from(set).sort((a, b) => a.localeCompare(b, "tr"));
}
/* Bir öğrencinin KAYITLI sınıf değeri (ör. "11/C"), standart listedeki
   (ör. "11-A", tire formatlı) hiçbir seçenekle BİREBİR eşleşmeyebilir —
   modüller arası sınıf yazım farkı (eğik çizgi/tire) yüzünden. Bu durumda
   <select> hiçbir seçenek seçili olmadan açılıyordu ("" seçili), ve
   kullanıcı o alana hiç dokunmadan Kaydet'e bassa bile sinif sessizce
   boşalıyordu (gerçek veri kaybı, denetimde bulundu). Mevcut değer
   listede yoksa onu da bir seçenek olarak EKLEYİP seçili gösteriyoruz —
   böylece hem veri kaybolmuyor hem kullanıcı tutarsızlığı görüp
   düzeltebiliyor. */
function sinifSecenekleriHtmlGuvenli(mevcutDeger) {
  const liste = ogrenciListesiSiniflari();
  const tumSecenekler = (mevcutDeger && !liste.includes(mevcutDeger)) ? [mevcutDeger, ...liste] : liste;
  return tumSecenekler.map(s => `<option value="${escHtml(s)}" ${mevcutDeger === s ? "selected" : ""}>${escHtml(s)}</option>`).join("");
}
/* ogrenciListesiSiniflari()'ın Dal süzgeçli hâli — Öğrenci Listesi, Staj
   Yerleştirme ve Beceri Sınavı/Kalfalık-Ustalık'ın "listeden toplu ekle"
   seçicilerinin hepsi bunu kullanır, böylece Aktif Dal süzgeci her yerde
   tutarlı çalışır. */
function ogrenciListesiSiniflariDalaGore() {
  const liste = ogrenciListesiSiniflari();
  if (dalFiltresi === "ALL") return liste;
  return liste.filter(s => {
    const dal = dalTanimiForSinifAdi(s);
    return !dal || dal.id === dalFiltresi;
  });
}
function mergeOgrenciListesiImport(result) {
  let eklenen = 0, guncellenen = 0;
  (result.siniflar || []).forEach(s => {
    s.ogrenciler.forEach(o => {
      // Okul No, bir öğrencinin sınıf değişse de (üst sınıfa geçme, şube
      // değişikliği) aynı kalan gerçek kimliği — bu yüzden sadece okulNo'ya
      // bakılır. Eskiden (sinif,okulNo) ikilisine bakılıyordu; bu da sınıfı
      // değişen bir öğrenciyi güncellemek yerine ikinci bir kopya olarak
      // ekliyordu (eski sınıfındaki kaydı yetim bırakarak).
      const existing = S.ogrenciListesi.find(x => x.okulNo === o.okulNo);
      if (existing) {
        Object.assign(existing, { sinif: s.sinif, ad: o.ad, soyad: o.soyad, cinsiyet: o.cinsiyet, pansiyon: o.pansiyon });
        guncellenen++;
      } else {
        S.ogrenciListesi.push(Object.assign({ id: uid("og"), sinif: s.sinif }, o));
        eklenen++;
      }
    });
  });
  return { eklenen, guncellenen };
}
function importOgrenciListesiFromPdf() {
  const belge = belgeAraci();
  if (!belge) { alert("PDF yükleme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  belge.openPdfDialog().then(filePath => {
    if (!filePath) return;
    belge.importOgrenciPdf(filePath).then(result => {
      if (!result.siniflar || !result.siniflar.length) {
        alert("Bu PDF'te tanıdığım bir e-Okul Sınıf Listesi bulunamadı. Dosyanın e-Okul'dan alınan \"Sınıf Listesi\" raporu olduğundan emin olun.");
        return;
      }
      const sonuc = mergeOgrenciListesiImport(result);
      activeOgrenciListesiSinif = result.siniflar[0].sinif;
      save();
      renderMain();
      alert(`Yüklendi: ${result.siniflar.length} sınıf, ${sonuc.eklenen} yeni öğrenci eklendi, ${sonuc.guncellenen} öğrenci güncellendi.`);
    }).catch(e => alert("Yükleme hatası: " + e.message));
  });
}
function importOgrenciListesiFromWord() {
  const belge = belgeAraci();
  if (!belge) { alert("Word yükleme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  belge.openWordDialog().then(filePath => {
    if (!filePath) return;
    belge.importOgrenciWord(filePath).then(result => {
      if (!result.siniflar || !result.siniflar.length) {
        alert("Bu Word dosyasında tanıdığım bir e-Okul Sınıf Listesi bulunamadı. Dosyanın e-Okul'dan alınan \"Sınıf Listesi\" raporu olduğundan emin olun.");
        return;
      }
      const sonuc = mergeOgrenciListesiImport(result);
      activeOgrenciListesiSinif = result.siniflar[0].sinif;
      save();
      renderMain();
      alert(`Yüklendi: ${result.siniflar.length} sınıf, ${sonuc.eklenen} yeni öğrenci eklendi, ${sonuc.guncellenen} öğrenci güncellendi.`);
    }).catch(e => alert("Yükleme hatası: " + e.message));
  });
}
function updateOgrenciListesi(id, field, value) {
  const o = S.ogrenciListesi.find(x => x.id === id);
  if (!o) return;
  // Ad/Soyad'da baştaki/sondaki boşluk "Yeni Öğrenci Ekle" formunda zaten
  // trim'leniyor (bkz. aşağıdaki ekleme formu) — buradaki elle düzeltme
  // alanı da aynı kurala uymazsa Dal/Staj Yerleştirme'ye senkronlanırken
  // ("Ahmet " + " Yılmaz" gibi) çift boşluklu isimler sızıyordu (denetimde bulundu).
  o[field] = (field === "ad" || field === "soyad") ? value.trim() : value;
  save();
}
function deleteOgrenci(id) {
  // Bu silme SADECE Öğrenci Listesi'ni temizler — Performans, Sınav
  // Notları, Staj, Beceri Sınavı/Kalfalık-Ustalık gibi diğer modüllerdeki
  // aynı öğrenciye ait kayıtlar otomatik silinmez/güncellenmez (denetimde
  // bulundu) — kullanıcı bunu bilerek onaylasın diye uyarı metnine eklendi.
  if (!confirm("Bu öğrenci listeden silinsin mi?\n\nNot: Bu işlem SADECE Öğrenci Listesi'nden siler — Performans, Sınav Notları, Staj, Beceri Sınavı/Kalfalık-Ustalık gibi diğer modüllerde bu öğrenciye ait kayıt varsa onlar otomatik silinmez, elle kontrol etmeniz gerekir.")) return;
  S.ogrenciListesi = S.ogrenciListesi.filter(x => x.id !== id);
  save(); renderMain();
}
function ogrenciSinifiDegistir(id, yeniSinif) {
  const o = S.ogrenciListesi.find(x => x.id === id);
  if (!o || !yeniSinif || o.sinif === yeniSinif) return;
  o.sinif = yeniSinif;
  save(); renderMain();
}
// Toplu silme — kullanıcı isteği (2026 Aralık): "her yılın başında e-Okul'dan
// yeni listeyi yüklemeden önce eski listeyi toplu silebileyim, tek tek
// silmek zorunda kalmayayım." İkisi de SADECE Öğrenci Listesi'ni temizler
// (deleteOgrenci ile AYNI kapsam/uyarı) — Performans/Sınav/Staj gibi diğer
// modüllerdeki kayıtlara dokunmaz.
function sinifOgrencileriniSil(sinif) {
  if (!sinif) return;
  const sayi = ogrencilerForSinif(sinif).length;
  if (!sayi) { alert(`"${sinif}" sınıfında zaten hiç öğrenci yok.`); return; }
  if (!confirm(`"${sinif}" sınıfındaki ${sayi} öğrenci TOPLU olarak silinsin mi?\n\nNot: Bu işlem SADECE Öğrenci Listesi'nden siler — Performans, Sınav Notları, Staj, Beceri Sınavı/Kalfalık-Ustalık gibi diğer modüllerde bu öğrencilere ait kayıt varsa onlar otomatik silinmez.`)) return;
  S.ogrenciListesi = S.ogrenciListesi.filter(o => o.sinif !== sinif);
  save(); renderMain();
}
function tumOgrencileriSil() {
  if (!S.ogrenciListesi.length) { alert("Zaten hiç öğrenci kaydı yok."); return; }
  if (!confirm(`TÜM sınıflardaki toplam ${S.ogrenciListesi.length} öğrenci TOPLU olarak silinsin mi? Bu, Öğrenci Listesi'ndeki HER ŞEYİ temizler (yeni öğretim yılı başında e-Okul'dan yeni listeyi yüklemeden önce kullanabilirsiniz).\n\nNot: Bu işlem SADECE Öğrenci Listesi'nden siler — Performans, Sınav Notları, Staj, Beceri Sınavı/Kalfalık-Ustalık gibi diğer modüllerdeki kayıtlar etkilenmez.`)) return;
  S.ogrenciListesi = [];
  save(); renderMain();
}
function setOgrenciListesiSinif(sinif) { activeOgrenciListesiSinif = sinif; renderMain(); }
// Mutator'lar (updateOgrenciListesi/deleteOgrenci/ogrenciSinifiDegistir) tek
// satır eklemeyi desteklemiyordu — tek yol PDF/Word yüklemekti. Yıl ortasında
// nakil gelen bir öğrenci, veya e-Okul PDF'inde eksik çıkan bir isim için
// departman şefinin tek satır elle eklemesi gerekebiliyor.
function addOgrenciListesiTek() {
  if (!activeOgrenciListesiSinif) { alert("Önce bir sınıf seçin."); return; }
  const ad = document.getElementById("ol-yeni-ad").value.trim();
  if (!ad) { alert("Öğrenci adı girin."); return; }
  const okulNo = document.getElementById("ol-yeni-okulno").value.trim();
  const soyad = document.getElementById("ol-yeni-soyad").value.trim();
  const cinsiyet = document.getElementById("ol-yeni-cinsiyet").value;
  const pansiyon = document.getElementById("ol-yeni-pansiyon").value.trim();
  // mergeOgrenciListesiImport (PDF/Word yükleme) öğrenciyi SADECE okulNo'ya
  // bakarak eşliyor (bkz. yukarısı) — bu formdan okulNo'su zaten var olan bir
  // öğrenci eklenirse (yazım hatası veya aynı öğrencinin iki kez eklenmesi),
  // bir sonraki PDF/Word yüklemesinde ikisinden hangisinin güncelleneceği
  // belirsizleşir ve sessiz bir kayıt çoğalması oluşur (denetimde bulundu).
  // Boş okulNo (henüz numarası belli olmayan yeni nakil öğrenci) kontrole
  // dahil değil — sadece DOLU ve ÇAKIŞAN bir numara engelleniyor.
  if (okulNo) {
    const mevcut = S.ogrenciListesi.find(o => o.okulNo === okulNo);
    if (mevcut) {
      alert(`"${okulNo}" numaralı öğrenci zaten listede var: ${mevcut.ad} ${mevcut.soyad} (${mevcut.sinif}).\n\nAynı Öğrenci No ile ikinci bir kayıt eklenemez — numarayı kontrol edin veya mevcut kaydı güncelleyin.`);
      return;
    }
  }
  S.ogrenciListesi.push({ id: uid("ol"), sinif: activeOgrenciListesiSinif, okulNo, ad, soyad, cinsiyet, pansiyon });
  save(); renderMain();
}
function viewOgrenciListesi() {
  const siniflar = ogrenciListesiSiniflariDalaGore();
  if (!activeOgrenciListesiSinif || !siniflar.includes(activeOgrenciListesiSinif)) activeOgrenciListesiSinif = siniflar[0] || null;
  const sinifBar = `<div class="row no-print" style="flex-wrap:wrap;">${sekmeDropdown("ogrenci-sinif", siniflar.map(s => ({ value: s, label: s + " (" + ogrencilerForSinif(s).length + ")" })), activeOgrenciListesiSinif, "setOgrenciListesiSinif('{v}')")}</div>`;
  const ogrenciler = activeOgrenciListesiSinif ? ogrencilerForSinif(activeOgrenciListesiSinif) : [];
  const tumSiniflar = ogrenciListesiSiniflari();
  const rows = ogrenciler.map((o, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><input class="no-print" type="text" value="${escHtml(o.okulNo)}" style="width:70px" onchange="updateOgrenciListesi('${o.id}','okulNo',this.value)"><span class="print-only-inline">${escHtml(o.okulNo)}</span></td>
      <td><input class="no-print" type="text" value="${escHtml(o.ad)}" style="width:130px" onchange="updateOgrenciListesi('${o.id}','ad',this.value)"><span class="print-only-inline">${escHtml(o.ad)}</span></td>
      <td><input class="no-print" type="text" value="${escHtml(o.soyad)}" style="width:130px" onchange="updateOgrenciListesi('${o.id}','soyad',this.value)"><span class="print-only-inline">${escHtml(o.soyad)}</span></td>
      <td class="no-print"><select onchange="updateOgrenciListesi('${o.id}','cinsiyet',this.value)">
        <option value="Erkek" ${o.cinsiyet === "Erkek" ? "selected" : ""}>Erkek</option>
        <option value="Kız" ${o.cinsiyet === "Kız" ? "selected" : ""}>Kız</option>
      </select></td>
      <td class="print-only-cell">${escHtml(o.cinsiyet)}</td>
      <td><input class="no-print" type="text" value="${escHtml(o.pansiyon)}" placeholder="-" style="width:80px" onchange="updateOgrenciListesi('${o.id}','pansiyon',this.value)"><span class="print-only-inline">${escHtml(o.pansiyon || "-")}</span></td>
      <td class="no-print"><select onchange="ogrenciSinifiDegistir('${o.id}',this.value)" title="Öğrenciyi başka bir sınıfa taşı">
        ${tumSiniflar.map(s => `<option value="${escHtml(s)}" ${s === o.sinif ? "selected" : ""}>${escHtml(s)}</option>`).join("")}
      </select></td>
      <td class="no-print"><button class="btn danger" onclick="deleteOgrenci('${o.id}')">Sil</button></td>
    </tr>`).join("");
  const erkek = ogrenciler.filter(o => o.cinsiyet === "Erkek").length;
  const kiz = ogrenciler.filter(o => o.cinsiyet === "Kız").length;
  const dosyaAdi = "Sınıf Listesi - " + (activeOgrenciListesiSinif || "");
  return `
  <div class="card no-print">
    <h2>Öğrenci Listesi</h2>
    <p class="small">Her öğretim yılı başında e-Okul'dan aldığınız "Sınıf Listesi" raporunu (PDF veya Word) buraya yükleyin (birden fazla sınıf/şube aynı dosyada olabilir, hepsi tek seferde işlenir). Beceri Sınavı, Kalfalık/Ustalık Sınavı ve Norm Kadro gibi öğrenci listesine ihtiyaç duyan modüller bu listeyi buradan çeker — yıl değiştiğinde tek yapmanız gereken, yeni dosyayı buradan yüklemek.</p>
    <div class="row">
      <button class="btn primary" onclick="importOgrenciListesiFromPdf()">Sınıf Listesi PDF Yükle</button>
      <button class="btn" onclick="importOgrenciListesiFromWord()">Sınıf Listesi Word Yükle</button>
    </div>
    <div class="row" style="margin-top:6px;">
      ${activeOgrenciListesiSinif ? `<button class="btn danger" onclick="sinifOgrencileriniSil('${jsq(activeOgrenciListesiSinif)}')">"${escHtml(activeOgrenciListesiSinif)}" Sınıfının Öğrencilerini Toplu Sil</button>` : ''}
      <button class="btn danger" onclick="tumOgrencileriSil()">TÜM Öğrencileri Toplu Sil</button>
    </div>
    ${sinifBar}
    ${activeOgrenciListesiSinif ? belgeAracCubugu(dosyaAdi) : ''}
  </div>
  ${activeOgrenciListesiSinif ? `
  <div class="card no-print">
    <h2>Tek Öğrenci Ekle — ${escHtml(activeOgrenciListesiSinif)}</h2>
    <div class="grid3">
      <div><label class="small">Öğrenci No</label><input type="text" id="ol-yeni-okulno" style="width:100%"></div>
      <div><label class="small">Adı</label><input type="text" id="ol-yeni-ad" style="width:100%"></div>
      <div><label class="small">Soyadı</label><input type="text" id="ol-yeni-soyad" style="width:100%"></div>
      <div><label class="small">Cinsiyeti</label>
        <select id="ol-yeni-cinsiyet" style="width:100%"><option value="Erkek">Erkek</option><option value="Kız">Kız</option></select>
      </div>
      <div><label class="small">Pansiyon</label><input type="text" id="ol-yeni-pansiyon" style="width:100%"></div>
    </div>
    <div class="row" style="max-width:200px"><button class="btn primary" onclick="addOgrenciListesiTek()">Ekle</button></div>
  </div>` : ''}
  ${activeOgrenciListesiSinif ? `
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    <div class="card" style="overflow-x:auto;">
      <table style="width:100%;">
        <thead><tr><th>S.No</th><th>Öğrenci No</th><th>Adı</th><th>Soyadı</th><th>Cinsiyeti</th><th>Pansiyon</th><th class="no-print">Sınıf</th><th class="no-print"></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="8" class="small">Bu sınıfta henüz öğrenci yok.</td></tr>`}</tbody>
      </table>
      <div class="print-only" style="margin-top:14px;">
        <div>Sınıf Öğretmeni: ..................................</div>
        <div style="margin-top:8px;">Sınıf Müdür Yrd: ..................................</div>
        <div style="margin-top:8px;">Sınıf Başkan Yrd: ..................................</div>
        <div style="margin-top:8px;">Sınıf Başkanı: ..................................</div>
      </div>
      <p class="small" style="margin-top:8px;">Kız Öğrenci Sayısı: ${kiz} · Erkek Öğrenci Sayısı: ${erkek} · Toplam: ${ogrenciler.length}</p>
    </div>
  </div>` : `<div class="card small" style="text-align:center;padding:30px 20px;">Henüz hiçbir sınıf için öğrenci listesi yok. Yukarıdan "Sınıf Listesi PDF Yükle" ile e-Okul'dan aldığınız listeyi yükleyin.</div>`}`;
}

/* ---- Norm Kadro ----
   Grup sayısı öğretmenin ders programındaki fiili atama sayısına DEĞİL,
   öğrenci sayısına endeksli resmi norm formülüne göre hesaplanır (kullanıcı
   tarafından kesinleştirildi -- 10, 11 ve 12. sınıf AYNI formülü paylaşır,
   sadece 9. sınıf farklıdır):
   - 9. sınıf: 20 öğrenciye kadar 1 grup, sonra her +10 öğrencide 1 grup artar
     (10-20→1, 21-30→2, 31-40→3, ...).
   - 10, 11 ve 12. sınıf: 16 öğrenciye kadar 1 grup, sonra her +8 öğrencide 1
     grup artar (8-16→1, 17-24→2, 25-32→3, 33-40→4, ...).
   Bu, kullanıcının gerçek 2026-2027 Norm Kadro dosyasındaki 4 veri
   noktasıyla (10-A 27 öğr.→3, 11-A 20 öğr.→2, 12-A 21 öğr.→2, 12-B 14
   öğr.→1) birebir örtüşüyor.
   ------------------------------------------------------------ */
// Okulun resmi Norm Kadro dosyasındaki formülün (=IF(E<=41,1,IF(E<=81,2,...)))
// birebir JS karşılığı — bir tahmin/yuvarlama DEĞİL, gerçek dosyadan hücre
// hücre okunarak alındı.
function normKadroSayisiHesapla(toplamDersYuku) {
  const E = toplamDersYuku;
  if (E <= 41) return 1;
  if (E <= 81) return 2;
  if (E <= 121) return 3;
  if (E <= 161) return 4;
  if (E <= 201) return 5;
  return 5 + Math.floor((E - 201) / 40) + ((E - 201) % 40 >= 20 ? 1 : 0);
}
function normKadroGrupSayisi(grade, ogrenciSayisi) {
  if (!ogrenciSayisi || ogrenciSayisi <= 0) return null;
  if (grade === 9) return ogrenciSayisi <= 20 ? 1 : Math.ceil((ogrenciSayisi - 20) / 10) + 1;
  return ogrenciSayisi <= 16 ? 1 : Math.ceil((ogrenciSayisi - 16) / 8) + 1;
}
/* Sınıf mevcudu (öğrenci sayısı) tek bir yerde tutulur — S.normKadro.
   ogrenciSayilari[classId] — hem Norm Kadro ekranı hem Sınıflar ve Ders
   Atama ekranı aynı sayıyı okur/yazar; kullanıcı isteği (2026 Aralık):
   "zaten o ders atamaya göre biz norm kadrosunu ayarlıyoruz, düzenlemeyi
   de ona göre yapsın" — yani ders atamadaki öğretmen sayısı Norm Kadro'nun
   resmi formülünden (normKadroGrupSayisi) otomatik türetilir. Bu sayı bir
   TABAN (asla altına inilemez) — ama kullanıcı sonradan netleştirdi: bazı
   derslere (ör. "Mesleki Gelişim", "Sentez Üretim") formülün gerektirdiğinden
   FAZLA öğretmen vermek (boşta kapasitesi olan bir öğretmeni ek olarak
   eklemek, toplam ders saatini arttırıp adaleti kolaylaştırmak için)
   isteniyor — bu yüzden elle arttırmaya izin veriliyor (setAssignmentTeacherCount),
   sadece formülün ALTINA düşürülemiyor. */
// Kullanıcı bulgusu (2026 Aralık): "Sistemden otomatik çekecek sayıyı" dedi —
// Norm Kadro'da elle girilmiş bir sayı yoksa bile, Öğrenci Listesi
// modülünde o sınıfın gerçek kaydı varsa (okul zaten PDF/Word'den
// yüklemiş), hiçbir elle müdahale GEREKMEDEN oradan otomatik okunur.
// Elle girilmiş bir sayı varsa o önceliklidir (ör. henüz Öğrenci
// Listesi'ne işlenmemiş yeni bir dönem için geçici bir tahmin girilebilsin).
function sinifOgrenciSayisi(classId) {
  const manuel = S.normKadro.ogrenciSayilari[classId];
  if (typeof manuel === "number") return manuel;
  const cls = classById(classId);
  if (!cls) return undefined;
  const n = ogrencilerForSinif(cls.name).length;
  return n > 0 ? n : undefined;
}
function otomatikOgretmenSayisi(cls) { return normKadroGrupSayisi(cls.grade, sinifOgrenciSayisi(cls.id)); }
function uygulaOtomatikOgretmenSayisi(classId) {
  const cls = classById(classId);
  if (!cls || cls.id === "cl-idari" || cls.id.startsWith("isletme-")) return;
  let degisti = false;
  // Kullanıcı bulgusu (2026 Aralık): "Rehberlik'e hep uyarı veriyor, o da
  // ekstra bir şey, ders sayısından saymıyoruz zaten — bir öğretmen girecek
  // şekilde net olsun." Rehberlik sonradan ELLE eklenen, tek öğretmenli,
  // sınıf mevcuduyla hiç ilgisi olmayan ayrı bir görev (bkz. scheduler.js
  // teacherRehberlikSaat) — Norm Kadro formülüne göre ÖLÇEKLENMEMELİ, her
  // zaman TAM 1 öğretmen gerektirir. Bu kontrol, altındaki "mevcut henüz
  // girilmedi" erken çıkışından ÖNCE, KOŞULSUZ yapılır — yoksa mevcut hiç
  // girilmemiş bir sınıfta Rehberlik'in eski/bozuk bir sayısı hiç düzelmezdi.
  cls.assignments.forEach(a => {
    const course = courseById(a.courseId);
    if (course && course.name === "Rehberlik" && a.teacherCount !== 1) { a.teacherCount = 1; degisti = true; }
  });
  const grup = otomatikOgretmenSayisi(cls);
  if (grup === null) return degisti;
  // Kullanıcı bulgusu (2026 Aralık): "Malzeme Bilgisi"ne (10-A, 20 öğrenci —
  // formül 2 diyor) ESKİ, sistemin bu özellikten önceki varsayılan verisinden
  // kalma 3 sayısı yazılıydı; önceki Math.max koruması bunu "kullanıcı bilinçli
  // arttırmış" sanıp HİÇ düzeltmiyordu. Artık gerçek bilinçli bir arttırma
  // SADECE setAssignmentTeacherCount'un bıraktığı manualTeacherCount
  // bayrağıyla ayırt ediliyor — bayrak yoksa (eski veri ya da hiç
  // dokunulmamış) sayı HER ZAMAN formüle birebir eşitlenir, kilitli olsun
  // olmasın (burada SADECE "gerekli öğretmen sayısı" bilgisi güncelleniyor,
  // zaten yerleştirilmiş programa/hücrelere dokunulmuyor — o koruma hâlâ
  // geçerli, bkz. distributeAllBestAsync'in kilitli atamaları atlaması).
  cls.assignments.forEach(a => {
    const course = courseById(a.courseId);
    if (course && course.name === "Rehberlik") return;
    if (a.manualTeacherCount && (a.teacherCount || 0) >= grup) return;
    if (a.teacherCount !== grup) { a.teacherCount = grup; degisti = true; }
  });
  return degisti;
}
// Kullanıcı isteği (2026 Aralık): "havuzda öğretmen eksikse onun da
// ayarlamasını kendin yap... oraya bana seçenek verme, havuzu genişlet
// bilmem ne diye... rastgele bir öğretmen de atayabilirsin, önemli olan
// dersi dağıtmak" — yani bir dersin havuzu (eligibleTeacherIds), o dersin
// gerektirdiği öğretmen sayısına (teacherCount) bile ulaşmıyorsa (açıkça
// yetersiz — hiçbir kombinasyon dersi dolduramaz), "Tüm Öğretmen
// Kısıtlarını Kaldır" butonuna tıklamasını beklemeden sistem kendisi
// havuzu herkese açar. Havuz zaten yeterliyse (gerekli sayıya ulaşıyor
// veya aşıyorsa) dokunulmaz — bu, admin'in BİLEREK seçtiği, yeterli bir
// alt kümeyi (ör. gerçekten o dersi verebilecek belirli öğretmenler)
// bozmaz. Kimin gireceğine dağıtım algoritması zaten karar veriyor (en az
// yüklü + müsait + "birlikte girilmeyecek" kısıtına uymayan) — burada
// sadece aday havuzu genişletiliyor, atama yapılmıyor.
function genisletYetersizHavuz(classId) {
  const cls = classById(classId);
  if (!cls || cls.id === "cl-idari" || cls.id.startsWith("isletme-")) return false;
  const allTeacherIds = S.teachers.map(t => t.id);
  let degisti = false;
  cls.assignments.forEach(a => {
    const course = courseById(a.courseId);
    if (!course || course.name === "Rehberlik") return;
    const gerekli = a.teacherCount || 1;
    const havuz = (a.eligibleTeacherIds || []).length;
    if (havuz >= allTeacherIds.length) return;
    if (havuz < gerekli) { a.eligibleTeacherIds = allTeacherIds.slice(); degisti = true; return; }
    // Kullanıcı bulgusu (2026 Aralık): havuz SAYI olarak yeterli görünse bile
    // (ör. 3 öğretmen gerekiyor, havuzda tam 3 kişi var) o 3 kişi HİÇBİR ZAMAN
    // aynı anda müsait olmayabilir (ör. biri haftanın 2 gününü kendi takviminde
    // kapalı işaretlemiş, kalan günler de başka derslerle dolu) — bu durumda
    // dağıtım motoru elinden geleni yapıp eksik bir takımla (ör. 3 yerine 2
    // öğretmenle) yerleştiriyor. Sadece sayıya bakmak bunu yakalayamaz; GERÇEKTEN
    // yerleşmiş (farklı) öğretmen sayısına bakılır — eksikse ve kilitli
    // değilse havuz herkese açılır ki bir sonraki dağıtımda dar üçlünün dışından
    // da aday bulunabilsin (kullanıcı isteği: "önemli olan dersi dağıtmak").
    if (isAssignmentLocked(classId, a.id)) return;
    const yerlesenIds = new Set();
    Object.values(S.schedule).forEach(c => { if (c.classId === classId && c.assignmentId === a.id) (c.teacherIds || []).forEach(id => yerlesenIds.add(id)); });
    if (yerlesenIds.size > 0 && yerlesenIds.size < gerekli) {
      a.eligibleTeacherIds = allTeacherIds.slice();
      degisti = true;
    }
  });
  return degisti;
}
// Kullanıcı isteği: "sistemden otomatik çekecek, elle hiçbir şey yapmama
// gerek kalmayacak" — bu yüzden tek bir ekrana/butona bağlı kalmadan, HER
// render'da sessizce tüm sınıflar için çalıştırılır (ucuz bir işlem — sınıf×
// ders sayısı kadar basit bir döngü). Gerçekten bir şey değiştiyse hemen
// save() da ediliyor — kullanıcı başka hiçbir işlem yapmadan sekmeyi
// kapatsa bile düzeltme kalıcı olsun diye (sadece ekranda görünüp
// kaydedilmeyen "hayalet" bir düzelt me olmasın).
function tumSiniflaraOtomatikOgretmenSayisiUygula() {
  let herhangiDegisti = false;
  S.classes.forEach(cls => {
    if (cls.id === "cl-idari" || cls.id.startsWith("isletme-")) return;
    if (uygulaOtomatikOgretmenSayisi(cls.id)) herhangiDegisti = true;
    if (genisletYetersizHavuz(cls.id)) herhangiDegisti = true;
  });
  if (herhangiDegisti) save();
}
function setNormKadroOgrenciSayisi(classId, value) {
  const n = parseInt(value);
  if (Number.isFinite(n) && n >= 0) S.normKadro.ogrenciSayilari[classId] = n;
  else delete S.normKadro.ogrenciSayilari[classId];
  uygulaOtomatikOgretmenSayisi(classId);
  save(); renderMain();
}
function normKadroOgrenciSayisiniListedenDoldur(classId, sinifAdi) {
  const n = ogrencilerForSinif(sinifAdi).length;
  if (!n) { alert(`"${sinifAdi}" için Öğrenci Listesi'nde henüz kayıt yok. Önce Öğrenci Listesi modülünden PDF yükleyin.`); return; }
  S.normKadro.ogrenciSayilari[classId] = n;
  uygulaOtomatikOgretmenSayisi(classId);
  save(); renderMain();
}
function koordSatirOgrenciSayisiniListedenDoldur(id, sinifAdi) {
  const n = ogrencilerForSinif(sinifAdi).length;
  if (!n) { alert(`"${sinifAdi}" için Öğrenci Listesi'nde henüz kayıt yok. Önce Öğrenci Listesi modülünden PDF yükleyin veya bu satır için bir Sınıf seçin.`); return; }
  updateKoordSatir(id, "ogrenciSayisi", String(n));
}
function addKoordSatir() {
  S.normKadro.koordinatorlukSatirlari.push({ id: uid("nk"), dal: "", sinif: "", ogrenciSayisi: "", haftalikSaat: 24, grupSayisi: 1 });
  save(); renderMain();
}
function updateKoordSatir(id, field, value) {
  const row = S.normKadro.koordinatorlukSatirlari.find(r => r.id === id);
  if (!row) return;
  row[field] = (field === "dal" || field === "sinif") ? value : (parseInt(value) || 0);
  save(); renderMain();
}
function deleteKoordSatir(id) {
  if (!confirm("Bu koordinatörlük satırı silinsin mi?")) return;
  S.normKadro.koordinatorlukSatirlari = S.normKadro.koordinatorlukSatirlari.filter(r => r.id !== id);
  save(); renderMain();
}
function normKadroBolumBasligi(baslik) {
  return `<tr><td colspan="8" style="font-weight:700;background:var(--panel-2);">${escHtml(baslik)}</td></tr>`;
}
function normKadroToplamSatiri(etiket, saat) {
  return `<tr style="font-weight:700;"><td colspan="6">${escHtml(etiket)}</td><td>${saat}</td><td></td></tr>`;
}
/* Not: bu filtre SADECE ekran görünümü içindir — extractNormKadroForExcel()
   kasıtlı olarak buna dokunmaz, çünkü resmî Norm Kadro belgesi her zaman
   alan genelini (tüm dallar birden) göstermek zorunda.
   excludeFromDistribution:true olan sınıflar (henüz öğrencisi/şubesi
   olmayan, ileri yıllar için arşivde tutulan dersler — kullanıcı isteği,
   2026 Aralık: "bu dersler şu an okutulmuyor ki, öğrenci yok, niye
   burada var?") hem ekrandan hem RESMİ Excel/sayı hesabından çıkarılıyor
   — bunlar gerçek/fiili bir ders yükü değil, sadece ileride kullanılacak
   bir taslak. */
function normKadroBaseClasses() {
  return S.classes.filter(c => c.id !== "cl-idari" && c.assignments.length > 0 && !c.id.startsWith("isletme-") && !c.excludeFromDistribution);
}
function normKadroRelevantClasses() {
  let list = normKadroBaseClasses();
  if (dalFiltresi !== "ALL") {
    list = list.filter(c => {
      if (DAL_OZEL_KATEGORILER.includes(c.dal)) return true;
      const dal = dalTanimiForSinifAdi(c.name);
      return !dal || dal.id === dalFiltresi;
    });
  }
  return list;
}
function viewNormKadro() {
  const relevantClasses = normKadroRelevantClasses();
  let siraNo = 0;
  let ampToplam = 0;

  const ampSatirlari = relevantClasses.map(cls => {
    const ogrenciSayisi = S.normKadro.ogrenciSayilari[cls.id];
    const grup = normKadroGrupSayisi(cls.grade, ogrenciSayisi);
    const ogrenciHucresi = `<td class="no-print"><input type="number" min="0" value="${ogrenciSayisi !== undefined ? ogrenciSayisi : ''}" style="width:56px" onchange="setNormKadroOgrenciSayisi('${cls.id}',this.value)"> <button class="btn" style="padding:2px 6px;font-size:10px;" onclick="normKadroOgrenciSayisiniListedenDoldur('${cls.id}','${jsq(cls.name)}')" title="Öğrenci Listesi modülündeki güncel sayıyla doldur">↺</button></td><td class="print-only-cell">${ogrenciSayisi !== undefined ? ogrenciSayisi : '—'}</td>`;
    const dersRows = cls.assignments.map(a => {
      const course = courseById(a.courseId);
      if (!course) return "";
      // Kullanıcı isteği (2026 Aralık): "Rehberlik dersini norm kadroya
      // dahil etmiyoruz, onu da oradan çıkar." Rehberlik zaten sistemin
      // her yerinde (Ders Dağıtım Çizelgesi, Derslik Çizelgesi, öğretmen
      // saat hesapları) "fiili ders" sayılmayan, ayrı/elle eklenen bir
      // görev olarak ele alınıyor — Norm Kadro tablosunda bunun dışarıda
      // bırakılmamış olması bir eksiklikti, buradan da çıkarılıyor
      // (satır hiç basılmıyor, sıra no'su ve ampToplam'a hiç girmiyor).
      if (course.name === "Rehberlik") return "";
      siraNo++;
      const toplam = grup === null ? null : course.hours * grup;
      if (toplam !== null) ampToplam += toplam;
      // Kullanıcı isteği (2026 Aralık): "Koordinatörlük'te ekleyip
      // çıkartabiliyorum ya, sınıftaki dersleri de orada ekleyip
      // çıkartabileyim... sistem yapsın ama ben de düzeltebileyim." Bu
      // satır zaten cls.assignments'tan türüyor — "Sil" burada da AYNI
      // removeAssignment'ı (Sınıflar ve Ders Atama'daki "X" ile BİREBİR
      // aynı işlem) çağırıyor, ikinci bir silme yolu icat edilmedi.
      return `<tr>
        <td>${siraNo}</td><td>${escHtml(cls.name)}</td>${ogrenciHucresi}<td>${escHtml(course.name)}</td>
        <td>${course.hours}</td><td>${grup === null ? '<span class="pill warn">öğr. sayısı girin</span>' : grup}</td>
        <td><b>${toplam === null ? '—' : toplam}</b></td>
        <td class="no-print"><button class="btn danger" style="padding:2px 6px;font-size:10px;" onclick="removeAssignment('${cls.id}','${a.id}')">Sil</button></td>
      </tr>`;
    }).join("");
    // Aynı istek: dersi SADECE Sınıflar ve Ders Atama'ya gitmeden, doğrudan
    // buradan da Ders Havuzu'ndan ekleyebilsin — sinifDersHavuzuDropdown
    // AYNI fonksiyon, addAssignment da AYNI — iki ayrı ekleme yolu değil,
    // aynı işlemin ikinci bir erişim noktası.
    const available = S.courses.filter(c => c.id !== KOORD_COURSE_ID && !cls.assignments.some(a => a.courseId === c.id));
    const ekleSatiri = `<tr class="no-print"><td colspan="8">${sinifDersHavuzuDropdown(cls.id, available)}</td></tr>`;
    // Sınıf başlığı (ör. "12-A Sınıfı") kendi ders satırlarından AYRI bir
    // <tbody>'ye sarılmazsa, gerçek PDF'te doğrulandı: başlık bir sayfanın
    // en altına denk geldiğinde orada YALNIZ kalıyor, o sınıfın ders
    // satırları bambaşka (bir sonraki) sayfada başlıyordu — hangi sınıfa
    // ait olduğu sayfa çevrilmeden anlaşılamıyordu. Maarif Model yıllık
    // plandaki ünite-bloğu deseniyle (bkz. CLAUDE.md) aynı çözüm: her sınıf
    // bloğu (başlık+dersleri, toplamda birkaç satır — kısa/sınırlı) kendi
    // tbody'sine sarılıp page-break-inside:avoid uygulanıyor. Koordinatörlük/
    // Şeflik bölümleri KASITLI OLARAK buna dahil değil — onlar sınırsız
    // sayıda elle eklenebilen satır içerebilir, zorla bölünmez kılmak uzun
    // bir liste birikirse "neredeyse boş sayfa" hatasını geri getirir.
    return `<tbody class="nk-sinif-blok">${normKadroBolumBasligi(cls.name + " Sınıfı") + dersRows + ekleSatiri}</tbody>`;
  }).join("") || `<tr><td colspan="8" class="small">Ders Programı → Sınıflar ve Ders Atama'dan sınıflara ders atadıkça burada otomatik listelenecek.</td></tr>`;

  let koordToplam = 0;
  const koordSinifSecenekleri = ogrenciListesiSiniflari();
  const koordDalSecenekleri = S.dalTanimlari.map(d => "Koordinatörlük – " + d.ad);
  const koordRows = S.normKadro.koordinatorlukSatirlari.map(r => {
    siraNo++;
    // Koordinatörlük grup sayısı, sınıfın fiziksel şube/kontenjan bölünmesiyle
    // ilgili değil (staj/işletme koordinasyonu) — elle girilir, varsayılan 1.
    const grup = r.grupSayisi || 1;
    const toplam = (r.haftalikSaat || 0) * grup;
    koordToplam += toplam;
    const sinifListesi = (r.sinif && !koordSinifSecenekleri.includes(r.sinif)) ? [r.sinif, ...koordSinifSecenekleri] : koordSinifSecenekleri;
    const dalListesi = (r.dal && !koordDalSecenekleri.includes(r.dal)) ? [r.dal, ...koordDalSecenekleri] : koordDalSecenekleri;
    return `<tr>
      <td>${siraNo}</td>
      <td class="no-print"><select style="width:100px" onchange="updateKoordSatir('${r.id}','sinif',this.value)">
        <option value="">—</option>
        ${sinifListesi.map(s => `<option value="${escHtml(s)}" ${r.sinif === s ? "selected" : ""}>${escHtml(s)}</option>`).join("")}
      </select></td>
      <td class="print-only-cell">${escHtml(r.sinif)}</td>
      <td class="no-print"><input type="number" min="0" value="${r.ogrenciSayisi}" style="width:56px" onchange="updateKoordSatir('${r.id}','ogrenciSayisi',this.value)"> <button class="btn" style="padding:2px 6px;font-size:10px;" onclick="koordSatirOgrenciSayisiniListedenDoldur('${r.id}','${jsq(r.sinif)}')" title="Öğrenci Listesi modülündeki güncel sayıyla doldur">↺</button></td>
      <td class="print-only-cell">${r.ogrenciSayisi}</td>
      <td class="no-print"><select style="width:100%" onchange="updateKoordSatir('${r.id}','dal',this.value)">
        <option value="">—</option>
        ${dalListesi.map(d => `<option value="${escHtml(d)}" ${r.dal === d ? "selected" : ""}>${escHtml(d)}</option>`).join("")}
      </select></td>
      <td class="print-only-cell">${escHtml(r.dal)}</td>
      <td class="no-print"><input type="number" min="0" value="${r.haftalikSaat}" style="width:56px" onchange="updateKoordSatir('${r.id}','haftalikSaat',this.value)"></td>
      <td class="print-only-cell">${r.haftalikSaat}</td>
      <td class="no-print"><input type="number" min="1" value="${grup}" style="width:50px" onchange="updateKoordSatir('${r.id}','grupSayisi',this.value)"></td>
      <td class="print-only-cell">${grup}</td>
      <td><b>${toplam === null ? '—' : toplam}</b></td>
      <td class="no-print"><button class="btn danger" onclick="deleteKoordSatir('${r.id}')">Sil</button></td>
    </tr>`;
  }).join("");

  const idari = classById("cl-idari");
  let seflikToplam = 0;
  const seflikRows = (idari ? idari.assignments : []).map(a => {
    const course = courseById(a.courseId);
    if (!course) return "";
    siraNo++;
    const teacherNames = (a.eligibleTeacherIds || []).map(id => { const t = S.teachers.find(x => x.id === id); return t ? t.name : ""; }).filter(Boolean).join(", ");
    const grup = a.teacherCount || 1;
    const toplam = course.hours * grup;
    seflikToplam += toplam;
    return `<tr><td>${siraNo}</td><td>—</td><td>—</td><td>${escHtml(course.name)}</td><td>${course.hours}</td><td>${grup}</td><td><b>${toplam}</b></td><td>${escHtml(teacherNames || "—")}</td></tr>`;
  }).join("");

  const genelToplam = ampToplam + koordToplam + seflikToplam;
  const normKadroSayisi = normKadroSayisiHesapla(genelToplam);
  const alanSefi = S.teachers.find(t => (idari ? idari.assignments : []).some(a => a.courseId === "pbo-10" && (a.eligibleTeacherIds || []).includes(t.id)));

  const dosyaAdi = "Norm Kadro" + (S.akademikTakvim && S.akademikTakvim.ogretimYili ? " " + S.akademikTakvim.ogretimYili : "");
  return `
  <div class="card no-print">
    <h2>Norm Kadro Hesabı</h2>
    <p class="small">Ders Programı'ndaki güncel ders atamalarınızdan otomatik hesaplanır — sınıflara ders/öğretmen ekledikçe/çıkardıkça burası da güncellenir. Öğrenci sayılarını ve koordinatörlük satırlarını elle girin.</p>
    ${dalFiltresi !== "ALL" && dalTanimiById(dalFiltresi) ? `<p class="pill info">Gösterilen AMP dersleri "${escHtml(dalTanimiById(dalFiltresi).ad)}" ile sınırlı — Koordinatörlük ve Şeflik satırları her zaman alan geneli gösterilir. Resmî Norm Kadro sayısını kontrol ederken sol menüden "Tüm Dallar"ı seçin; Excel'e aktarma her zaman alan genelini içerir.</p>` : ""}
    ${belgeAracCubugu(dosyaAdi, false, "indirNormKadroExcel")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    <div class="card" style="overflow-x:auto;">
      <table class="norm-kadro-tablo">
        <colgroup><col style="width:5%"><col style="width:8%"><col style="width:8%"><col style="width:25%"><col style="width:9%"><col style="width:13%"><col style="width:12%"><col style="width:20%"></colgroup>
        <thead><tr><th>No</th><th>Sınıf</th><th>Öğrenci Sayısı</th><th>Ders Adı</th><th>Haftalık Saat</th><th>Grup Sayısı</th><th>Toplam Ders Saati</th><th>Açıklama</th></tr></thead>
        <tbody>${normKadroBolumBasligi("AMP MESLEKİ ALAN DERSLERİ")}</tbody>
        ${ampSatirlari}
        <tbody>
          ${normKadroToplamSatiri("AMP Mesleki Alan Dersleri Toplamı", ampToplam)}
          ${normKadroBolumBasligi("KOORDİNATÖRLÜK DERSLERİ")}
          ${koordRows || `<tr><td colspan="8" class="small">Henüz satır eklenmedi.</td></tr>`}
          ${normKadroToplamSatiri("Koordinatörlük Toplamı", koordToplam)}
          ${normKadroBolumBasligi("ŞEFLİK DERS YÜKLERİ")}
          ${seflikRows || `<tr><td colspan="8" class="small">Ders Programı → Sınıflar ve Ders Atama → İdari Görevler'den ekleyin.</td></tr>`}
          ${normKadroToplamSatiri("Şeflik Ders Yükleri Toplamı", seflikToplam)}
          <tr class="nk-genel-toplam" style="font-weight:700;"><td colspan="6">GENEL TOPLAM DERS YÜKÜ</td><td>${genelToplam}</td><td></td></tr>
        </tbody>
      </table>
      <div class="row no-print" style="margin-top:10px;"><button class="btn" onclick="addKoordSatir()">Koordinatörlük Satırı Ekle</button></div>
    </div>
    <div class="card" style="text-align:center;">
      <p style="font-weight:700;">NORM KADRO: ${normKadroSayisi}</p>
      <p class="small no-print">Toplam ders yükü (${genelToplam} saat) üzerinden okulun resmi Norm Kadro formülüyle otomatik hesaplanır, elle girmeye gerek yok.</p>
      <p class="small print-only" style="margin-top:16px;">Makine ve Tasarım Teknolojisi Alan Şefi<br><b>${alanSefi ? escHtml(alanSefi.name) : ''}</b></p>
    </div>
  </div>`;
}
// Norm Kadro'nun Excel çıktısı için — okulun kendi resmi
// MAKİNE_NORM_2026_2027.xlsx dosyasından hücre hücre okunarak alınan
// sütun genişlikleri/kenar boşlukları/yapıyla birebir eşleşecek şekilde,
// verileri doğrudan S üzerinden derleyip ana sürece gönderiyoruz.
function extractNormKadroForExcel() {
  const kb = S.kurumBilgileri;
  const relevantClasses = normKadroBaseClasses();
  let siraNo = 0;
  let ampToplam = 0;
  const siniflar = relevantClasses.map(cls => {
    const ogrenciSayisi = S.normKadro.ogrenciSayilari[cls.id];
    const grup = normKadroGrupSayisi(cls.grade, ogrenciSayisi);
    const dersler = cls.assignments.map(a => {
      const course = courseById(a.courseId);
      if (!course) return null;
      // Ekrandaki (viewNormKadro) Rehberlik hariç tutma kuralıyla AYNI —
      // Excel'e aktarımda bu satır unutulmuştu, resmi sayı ekranla
      // tutarsız kalıyordu.
      if (course.name === "Rehberlik") return null;
      siraNo++;
      const toplam = grup === null ? 0 : course.hours * grup;
      ampToplam += toplam;
      return { no: siraNo, ders: course.name, saat: course.hours, grup: grup === null ? 0 : grup, toplam };
    }).filter(Boolean);
    return { sinif: cls.name, ogrenciSayisi: ogrenciSayisi !== undefined ? ogrenciSayisi : null, dersler };
  });

  let koordToplam = 0;
  const koordinatorluk = S.normKadro.koordinatorlukSatirlari.map(r => {
    siraNo++;
    const grup = r.grupSayisi || 1;
    const toplam = (r.haftalikSaat || 0) * grup;
    koordToplam += toplam;
    return { no: siraNo, sinif: r.sinif || "", ogrenciSayisi: r.ogrenciSayisi || 0, dal: r.dal || "", saat: r.haftalikSaat || 0, grup, toplam };
  });

  const idari = classById("cl-idari");
  let seflikToplam = 0;
  const seflik = (idari ? idari.assignments : []).map(a => {
    const course = courseById(a.courseId);
    if (!course) return null;
    siraNo++;
    const teacherNames = (a.eligibleTeacherIds || []).map(id => { const t = S.teachers.find(x => x.id === id); return t ? t.name : ""; }).filter(Boolean).join(", ");
    const grup = a.teacherCount || 1;
    const toplam = course.hours * grup;
    seflikToplam += toplam;
    return { no: siraNo, ders: course.name, saat: course.hours, grup, toplam, aciklama: teacherNames || "" };
  }).filter(Boolean);

  const genelToplam = ampToplam + koordToplam + seflikToplam;
  const normKadroSayisi = normKadroSayisiHesapla(genelToplam);
  const alanSefiEntry = S.yillikPlanImzaListesi.find(e => (e.unvan || "").toLocaleLowerCase("tr-TR").includes("alan şefi"));
  const idariAlanSefi = S.teachers.find(t => (idari ? idari.assignments : []).some(a => a.courseId === "pbo-10" && (a.eligibleTeacherIds || []).includes(t.id)));
  const alanSefiAdi = (alanSefiEntry && alanSefiEntry.ad) || (idariAlanSefi && idariAlanSefi.name) || "";

  return {
    okulAdi: kb.okulAdi || "",
    alanAdi: kb.alanAdi || "",
    ogretimYili: S.akademikTakvim ? S.akademikTakvim.ogretimYili : "",
    siniflar, ampToplam,
    koordinatorluk, koordToplam,
    seflik, seflikToplam,
    genelToplam, normKadroSayisi,
    alanSefiAdi
  };
}
async function indirNormKadroExcel(dosyaAdi) {
  const belge = belgeAraci();
  if (!belge) { alert("Excel olarak indirme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  const payload = extractNormKadroForExcel();
  const path = await belge.exportNormKadroExcel(guvenliDosyaAdi(dosyaAdi) + ".xlsx", payload);
  if (path) alert("Excel olarak kaydedildi:\n" + path);
}

/* Kullanıcı isteği (ve DÜZELTME — ilk denemede yanlış kaynağı bağlamıştım):
   "ben program ikiyi oluşturdum, hangi programı imzaya çıkacağımı oradan
   seçeyim" — bu, "Kayıtlı Programlarım" (Farklı Kaydet/loadVersions, tam
   sistem kopyası) DEĞİL, Ders Programı ekranındaki "Programlar" seçicisi
   (S.schedulePrograms — "Program 1", "Program 2"... "+ Yeni Program Ekle",
   bkz. yeniProgramEkle/programaGec, views.js). O ekranda öğretmen/sınıf/
   ders havuzu/koordinatörlük hep ORTAK kalır, sadece S.schedule program
   başına ayrı saklanır — yani Ders Dağılım Çizelgesi için de SADECE
   S.schedule'ı geçici olarak seçilen programın schedule'ıyla değiştirmek
   yeterli (tüm S'i değiştirmeye, normalizeState'e gerek yok). null = o an
   AKTİF olan program (S.activeScheduleProgramId) — yani çalışma alanını
   hiç değiştirmeden mevcut hal. */
let dersDagitimKaynakProgramId = null;
function setDersDagitimKaynak(id) {
  dersDagitimKaynakProgramId = id || null;
  renderMain();
}
/* ---- Ders Dağılım Çizelgesi (öğretmenlerin ders programı tek sayfada,
   müdür onayına sunulacak resmi özet) — kullanıcı isteği (2026 Aralık):
   "bütün öğretmenlerin ders programının içeriğinin kapsamlı göründüğü,
   müdürün imza atacağı tek bir kağıt". İlk sürüm (satır-listesi, öğretmen
   başına sınıf/ders/saat dökümü) kullanıcının gördüğü GERÇEK referans
   çizelgeye (kendi okulunun daha önce kullandığı Excel) göre kullanıcının
   açık isteğiyle GÜN×SAAT×ÖĞRETMEN ızgarasına çevrildi: "Hangi gün, hangi
   saat, hangi derse girecekleri belli olsun." Mevcut yerleştirilmiş
   S.schedule'dan (gerçek program neyse o) türetilir — ayrı bir veri girişi
   gerektirmez. Hücre etiketleme kuralı, zaten güvenilir olan
   renderEditableTeacherGrid ile BİREBİR aynı (satır1: ders/Koordinatörlük
   adı + kilitliyse 🔒, satır2: sınıf adı ya da işletme adı) — tutarlılık
   için kasıtlı olarak kopyalandı. Referans dosyadaki "D.D.H NÖBET KULÜP"
   satırı bu sistemde hiç TAKİP EDİLMEDİĞİ için (nöbet/kulüp ayrı bir veri
   modeli değil) kasıtlı olarak eklenmedi — sessizce atlamak yerine altına
   açık bir not düşülüyor. Kendi özel sıkışık sınıfı (.ders-dagitim-tablo)
   var — Norm Kadro'nunkinden (.norm-kadro-tablo) KASITLI OLARAK ayrı,
   çünkü sütun sayısı öğretmen sayısına göre DEĞİŞKEN ve çok daha sıkışık
   bir punto/dolgu gerektiriyor. */
function viewDersDagitimCizelgesi() {
  const programlar = S.schedulePrograms || [];
  const seciliProgram = dersDagitimKaynakProgramId ? programlar.find(p => p.id === dersDagitimKaynakProgramId) : null;
  if (dersDagitimKaynakProgramId && !seciliProgram) dersDagitimKaynakProgramId = null; // silinmiş program — aktife düş

  const kaynakSeciciHtml = `<div class="no-print" style="margin:10px 0;">
    <label class="small" style="display:block;margin-bottom:4px;">Hangi programdan oluşturulsun?</label>
    <select onchange="setDersDagitimKaynak(this.value)" style="max-width:420px;">
      ${programlar.map(p => {
        const aktifMi = p.id === S.activeScheduleProgramId;
        const seciliMi = seciliProgram ? seciliProgram.id === p.id : aktifMi;
        return `<option value="${p.id}" ${seciliMi ? "selected" : ""}>${escHtml(p.name)}${aktifMi ? " (Aktif)" : ""}</option>`;
      }).join("")}
    </select>
    ${seciliProgram && seciliProgram.id !== S.activeScheduleProgramId ? `<p class="small" style="margin-top:4px;">"${escHtml(seciliProgram.name)}" adlı programdan gösteriliyor — çalışma alanınız değişmedi, o programa geçilmedi.</p>` : ""}
  </div>`;

  // Ders Programı ekranındaki "Programlar" seçicisiyle (S.schedulePrograms)
  // aynı veriyi kullanıyoruz. Öğretmen/sınıf/ders havuzu/koordinatörlük her
  // programda ORTAK olduğu için (sadece S.schedule program başına ayrı),
  // başka bir program seçildiğinde S'in TAMAMINI değil SADECE S.schedule'ı
  // geçici olarak o programın kayıtlı schedule'ıyla değiştirmek yeterli —
  // save() hiç çağrılmıyor, fonksiyon bitmeden (senkron, await yok) finally
  // bloğunda GERÇEK S.schedule'a geri dönülüyor; aktif program hiç değişmiyor.
  const gercekSchedule = S.schedule;
  if (seciliProgram && seciliProgram.id !== S.activeScheduleProgramId) {
    S.schedule = JSON.parse(JSON.stringify(seciliProgram.schedule || {}));
  }
  try {
    return gercekDersDagitimCizelgesiHtml(kaynakSeciciHtml);
  } finally {
    S.schedule = gercekSchedule;
  }
}
function gercekDersDagitimCizelgesiHtml(kaynakSeciciHtml) {
  const kb = S.kurumBilgileri;
  const teachers = S.teachers;
  const grids = teachers.map(t => teacherWeeklySchedule(t.id));

  function hucreIcerik(cell) {
    if (!cell) return "";
    const isKoord = cell.courseId === KOORD_COURSE_ID;
    const isIdari = cell.classId === "cl-idari";
    const course = courseById(cell.courseId);
    let satir1, satir2;
    if (isKoord) {
      satir1 = "Koordinatörlük";
      satir2 = cell.isletme || "İşletme belirlenmedi";
    } else if (isIdari) {
      satir1 = course ? course.name : "İdari Görev";
      satir2 = "İdari Görev";
    } else {
      const cls = classById(cell.classId);
      satir1 = course ? course.name : "?";
      satir2 = cls ? cls.name : "";
    }
    // Resmi/imzalanacak bir belge olduğu için kilit işareti (🔒) kullanıcı
    // isteğiyle bu çizelgede hiç gösterilmiyor (editable öğretmen
    // programındaki 🔒 kuralına dokunulmadı, bu sadece bu belgeye özel).
    return `<div class="ddc-c1">${escHtml(satir1)}</div><div class="ddc-c2">${escHtml(satir2)}</div>`;
  }

  const toplamKolon = 2 + teachers.length;
  let gridRows = "";
  for (let day = 0; day < DAYS.length; day++) {
    let gunSatirlari = "";
    for (let h = 0; h < S.hoursPerDay; h++) {
      const gunHucresi = h === 0 ? `<td rowspan="${S.hoursPerDay}" class="ddc-gun">${escHtml(DAYS[day])}</td>` : "";
      const teacherHucreleri = grids.map(g => `<td>${hucreIcerik(g[day + "_" + h])}</td>`).join("");
      gunSatirlari += `<tr>${gunHucresi}<td class="ddc-saat">${h + 1}</td>${teacherHucreleri}</tr>`;
    }
    // Kullanıcı isteği: günler tablo gibi kesintisiz/bütün görünmesin,
    // birbirine karışmasın diye her günün sonuna (son gün hariç) boş bir
    // ayraç satırı ekleniyor — bu satır day'in KENDİ tbody'sine ait
    // (page-break-inside:avoid bloğunun dışına taşmasın, Gün hücresinin
    // rowspan'ını da etkilemesin diye).
    const ayracSatiri = day < DAYS.length - 1 ? `<tr class="ddc-ayrac"><td colspan="${toplamKolon}"></td></tr>` : "";
    gridRows += `<tbody class="ddc-gun-blok">${gunSatirlari}${ayracSatiri}</tbody>`;
  }

  const dersRow = teachers.map(t => `<td>${teacherDersLoad(t.id)}</td>`).join("");
  const koordRow = teachers.map(t => `<td>${teacherCoordHours(t.id)}</td>`).join("");
  const idariRow = teachers.map(t => `<td>${teacherIdariSaat(t.id)}</td>`).join("");
  const rehberlikRow = teachers.map(t => `<td>${teacherRehberlikSaat(t.id)}</td>`).join("");
  const toplamRow = teachers.map(t => `<td>${teacherTotalHours(t.id)}</td>`).join("");

  const sabitKolonSayisi = 2;
  const teacherGenislik = (89 / Math.max(teachers.length, 1)).toFixed(2);
  const colgroup = `<colgroup><col style="width:6%"><col style="width:5%">${teachers.map(() => `<col style="width:${teacherGenislik}%">`).join("")}</colgroup>`;
  const baslikSatiri = `<tr><th colspan="${sabitKolonSayisi}">Gün / Saat</th>${teachers.map(t => `<th>${escHtml(t.name)}${t.unvan ? `<br><span style="font-weight:400;">${escHtml(t.unvan)}</span>` : ""}</th>`).join("")}</tr>`;

  const dosyaAdi = "Ders Dağılım Çizelgesi" + (S.akademikTakvim && S.akademikTakvim.ogretimYili ? " " + S.akademikTakvim.ogretimYili : "");
  const alanSefiEntry = S.yillikPlanImzaListesi.find(e => (e.unvan || "").toLocaleLowerCase("tr-TR").includes("alan şefi"));
  const idariGorevler = classById("cl-idari");
  const idariAlanSefi = S.teachers.find(t => (idariGorevler ? idariGorevler.assignments : []).some(a => a.courseId === "pbo-10" && (a.eligibleTeacherIds || []).includes(t.id)));
  const alanSefiAdi = (alanSefiEntry && alanSefiEntry.ad) || (idariAlanSefi && idariAlanSefi.name) || "";

  return `
  <div class="card no-print">
    <h2>Ders Dağılım Çizelgesi</h2>
    <p class="small">Ders Programı'ndaki güncel, fiilen yerleştirilmiş programdan otomatik üretilir — hangi öğretmenin hangi gün/saatte hangi derse/sınıfa girdiği tek bir ızgarada, altında da öğretmen başına haftalık saat toplamları. Okul Müdürü onayına sunmak için yazdırın/indirin.</p>
    <p class="small">Not: "D.D.H Nöbet/Kulüp" saatleri bu sistemde ayrı bir veri olarak takip edilmediği için çizelgeye dahil edilmemiştir.</p>
    ${kaynakSeciciHtml}
    ${belgeAracCubugu(dosyaAdi, true, null)}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    <div class="card" style="overflow-x:auto;">
      <table class="ders-dagitim-tablo">
        ${colgroup}
        <thead>${baslikSatiri}</thead>
        ${gridRows}
        <tbody class="nk-sinif-blok">
          <tr><td colspan="${sabitKolonSayisi}">Ders Saati (fiili)</td>${dersRow}</tr>
          <tr><td colspan="${sabitKolonSayisi}">Koordinatörlük/İşletme</td>${koordRow}</tr>
          <tr><td colspan="${sabitKolonSayisi}">İdari/Şeflik</td>${idariRow}</tr>
          <tr><td colspan="${sabitKolonSayisi}">Rehberlik</td>${rehberlikRow}</tr>
          <tr class="nk-genel-toplam" style="font-weight:700;"><td colspan="${sabitKolonSayisi}">GENEL TOPLAM</td>${toplamRow}</tr>
        </tbody>
      </table>
    </div>
    <div class="card print-no-break">
      <table style="table-layout:fixed;width:100%;border:none;margin-top:28px;"><tr>
        <td style="border:none;text-align:center;width:50%;padding:0 12px;">
          <div style="height:46px;border-bottom:1px solid #999;margin-bottom:8px;"></div>
          <div style="font-weight:700;">${escHtml(alanSefiAdi)}</div>
          <div style="font-size:11px;">${escHtml(kb.alanAdi || "")} Alan Şefi</div>
        </td>
        <td style="border:none;text-align:center;width:50%;padding:0 12px;">
          <div style="height:46px;border-bottom:1px solid #999;margin-bottom:8px;"></div>
          <div style="font-weight:700;">UYGUNDUR<br>${escHtml(kb.mudurAdi || "")}</div>
          <div style="font-size:11px;">OKUL MÜDÜRÜ</div>
          <div style="font-size:11px;">…../…../..........</div>
        </td>
      </tr></table>
    </div>
  </div>`;
}

/* ---- Derslik Dağılım Çizelgesi ---- kullanıcı isteği (2026 Aralık):
   "Ders Dağılım Çizelgesi"nin (yukarıda) BİREBİR aynısı ama sütunlar
   öğretmen değil MEKAN (derslik/atölye) — "öğretmen derse girdiği zaman
   hangi sınıfa girdiğini biliyor ama hangi derslikte gireceğini ne öğrenci
   biliyor ne öğretmen biliyor, bizim bunu da planlamamız gerekiyor."
   Mevcut yerleştirilmiş S.schedule'dan (Programı Yenile ile
   doldurulmuş roomIds'ten) türetilir, ayrı bir veri girişi gerektirmez.
   Kaynak program seçici (dersDagitimKaynakProgramId/setDersDagitimKaynak)
   Ders Dağılım Çizelgesi ile BİLEREK ORTAK — ikisi de "hangi programdan
   gösterilsin" sorusunun aynı cevabını paylaşıyor. */
function viewDerslikCizelgesi() {
  const programlar = S.schedulePrograms || [];
  const seciliProgram = dersDagitimKaynakProgramId ? programlar.find(p => p.id === dersDagitimKaynakProgramId) : null;
  if (dersDagitimKaynakProgramId && !seciliProgram) dersDagitimKaynakProgramId = null;

  const kaynakSeciciHtml = `<div class="no-print" style="margin:10px 0;">
    <label class="small" style="display:block;margin-bottom:4px;">Hangi programdan oluşturulsun?</label>
    <select onchange="setDersDagitimKaynak(this.value)" style="max-width:420px;">
      ${programlar.map(p => {
        const aktifMi = p.id === S.activeScheduleProgramId;
        const seciliMi = seciliProgram ? seciliProgram.id === p.id : aktifMi;
        return `<option value="${p.id}" ${seciliMi ? "selected" : ""}>${escHtml(p.name)}${aktifMi ? " (Aktif)" : ""}</option>`;
      }).join("")}
    </select>
    ${seciliProgram && seciliProgram.id !== S.activeScheduleProgramId ? `<p class="small" style="margin-top:4px;">"${escHtml(seciliProgram.name)}" adlı programdan gösteriliyor — çalışma alanınız değişmedi, o programa geçilmedi.</p>` : ""}
  </div>`;

  const gercekSchedule = S.schedule;
  if (seciliProgram && seciliProgram.id !== S.activeScheduleProgramId) {
    S.schedule = JSON.parse(JSON.stringify(seciliProgram.schedule || {}));
  }
  try {
    return gercekDerslikCizelgesiHtml(kaynakSeciciHtml);
  } finally {
    S.schedule = gercekSchedule;
  }
}
function gercekDerslikCizelgesiHtml(kaynakSeciciHtml) {
  const kb = S.kurumBilgileri;
  const rooms = S.rooms;

  if (!rooms.length) {
    return `<div class="card no-print"><h2>Derslik Dağılım Çizelgesi</h2>
      <p class="small">Henüz hiç derslik/atölye tanımlanmadı. Ayarlar &gt; "Laboratuvar / Atölye Listesi"nden ekleyin.</p></div>`;
  }

  const grids = rooms.map(r => roomWeeklySchedule(r.id));

  function hucreIcerik(cell) {
    if (!cell) return "";
    const isKoord = cell.courseId === KOORD_COURSE_ID;
    const isIdari = cell.classId === "cl-idari";
    const course = courseById(cell.courseId);
    const cls = classById(cell.classId);
    const ogretmenAdlari = (cell.teacherIds || []).map(tid => { const t = teacherById(tid); return t ? t.name : "?"; }).join(", ");
    let satir1, satir2;
    if (isKoord) {
      satir1 = "Koordinatörlük";
      satir2 = cell.isletme || "İşletme belirlenmedi";
    } else if (isIdari) {
      satir1 = course ? course.name : "İdari Görev";
      satir2 = "İdari Görev";
    } else {
      satir1 = course ? course.name : "?";
      satir2 = cls ? cls.name : "";
    }
    return `<div class="ddc-c1">${escHtml(satir1)}</div><div class="ddc-c2">${escHtml(satir2)}</div><div class="ddc-c2" style="opacity:.75;">${escHtml(ogretmenAdlari)}</div>`;
  }

  const toplamKolon = 2 + rooms.length;
  let gridRows = "";
  for (let day = 0; day < DAYS.length; day++) {
    let gunSatirlari = "";
    for (let h = 0; h < S.hoursPerDay; h++) {
      const gunHucresi = h === 0 ? `<td rowspan="${S.hoursPerDay}" class="ddc-gun">${escHtml(DAYS[day])}</td>` : "";
      const odaHucreleri = grids.map(g => `<td>${hucreIcerik(g[day + "_" + h])}</td>`).join("");
      gunSatirlari += `<tr>${gunHucresi}<td class="ddc-saat">${h + 1}</td>${odaHucreleri}</tr>`;
    }
    const ayracSatiri = day < DAYS.length - 1 ? `<tr class="ddc-ayrac"><td colspan="${toplamKolon}"></td></tr>` : "";
    gridRows += `<tbody class="ddc-gun-blok">${gunSatirlari}${ayracSatiri}</tbody>`;
  }

  const kullanimRow = rooms.map((r, i) => `<td>${Object.keys(grids[i]).length}</td>`).join("");

  const sabitKolonSayisi = 2;
  const odaGenislik = (89 / Math.max(rooms.length, 1)).toFixed(2);
  const colgroup = `<colgroup><col style="width:6%"><col style="width:5%">${rooms.map(() => `<col style="width:${odaGenislik}%">`).join("")}</colgroup>`;
  const baslikSatiri = `<tr><th colspan="${sabitKolonSayisi}">Gün / Saat</th>${rooms.map(r => `<th>${escHtml(r.name)}</th>`).join("")}</tr>`;

  const dosyaAdi = "Derslik Dağılım Çizelgesi" + (S.akademikTakvim && S.akademikTakvim.ogretimYili ? " " + S.akademikTakvim.ogretimYili : "");
  const alanSefiEntry = S.yillikPlanImzaListesi.find(e => (e.unvan || "").toLocaleLowerCase("tr-TR").includes("alan şefi"));
  const idariGorevler = classById("cl-idari");
  const idariAlanSefi = S.teachers.find(t => (idariGorevler ? idariGorevler.assignments : []).some(a => a.courseId === "pbo-10" && (a.eligibleTeacherIds || []).includes(t.id)));
  const alanSefiAdi = (alanSefiEntry && alanSefiEntry.ad) || (idariAlanSefi && idariAlanSefi.name) || "";

  return `
  <div class="card no-print">
    <h2>Derslik Dağılım Çizelgesi</h2>
    <p class="small">Ders Programı'ndaki güncel, fiilen yerleştirilmiş programdan otomatik üretilir — hangi dersin hangi gün/saatte hangi derslikte/atölyede işlendiği tek bir ızgarada. Mekanlar, Ders Programı'ndaki "Programı Yenile" ile gün/saat/öğretmen seçimiyle AYNI ANDA otomatik atanır (ya da "Sınıflar ve Ders Atama"dan elle Mekan/Atölye seçimiyle sabitlenir). Okul Müdürü onayına sunmak için yazdırın/indirin.</p>
    <p class="small">Not: Koordinatörlük/İşletme ziyaretleri, İdari Görevler ve Rehberlik saatleri fiziksel bir derslik/atölye gerektirmediği için bu çizelgeye hiç yerleşmez (boş görünür).</p>
    ${kaynakSeciciHtml}
    ${belgeAracCubugu(dosyaAdi, true, null)}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    <div class="card" style="overflow-x:auto;">
      <table class="ders-dagitim-tablo">
        ${colgroup}
        <thead>${baslikSatiri}</thead>
        ${gridRows}
        <tbody class="nk-sinif-blok">
          <tr class="nk-genel-toplam" style="font-weight:700;"><td colspan="${sabitKolonSayisi}">Haftalık Kullanım (saat)</td>${kullanimRow}</tr>
        </tbody>
      </table>
    </div>
    <div class="card print-no-break">
      <table style="table-layout:fixed;width:100%;border:none;margin-top:28px;"><tr>
        <td style="border:none;text-align:center;width:50%;padding:0 12px;">
          <div style="height:46px;border-bottom:1px solid #999;margin-bottom:8px;"></div>
          <div style="font-weight:700;">${escHtml(alanSefiAdi)}</div>
          <div style="font-size:11px;">${escHtml(kb.alanAdi || "")} Alan Şefi</div>
        </td>
        <td style="border:none;text-align:center;width:50%;padding:0 12px;">
          <div style="height:46px;border-bottom:1px solid #999;margin-bottom:8px;"></div>
          <div style="font-weight:700;">UYGUNDUR<br>${escHtml(kb.mudurAdi || "")}</div>
          <div style="font-size:11px;">OKUL MÜDÜRÜ</div>
          <div style="font-size:11px;">…../…../..........</div>
        </td>
      </tr></table>
    </div>
  </div>`;
}

/* ---- Toplantı Tutanakları (Şube Öğretmenler Kurulu / Zümre Toplantısı / Veli Toplantısı) ---- */
let activeToplantiId = null;
const SUBE_GUNDEM_STANDART = [
  "Öğrencilerin başarı durumlarının incelenmesi ve başarıyı artırıcı önlemlerin alınması",
  "Derslerin öğretim programlarıyla uyumlu olarak yürütülmesi",
  "Öğrencilerin sınıf geçme ve sınıf tekrarı durumları",
  "Özel eğitim ihtiyacı olan kaynaştırma/bütünleştirme yoluyla eğitimlerine devam eden öğrencilerin başarısının artırılması ve eğitim hizmetlerinden daha etkin yararlanmalarının sağlanması amacıyla alınacak tedbirler, yapılması gereken iş, işlem ve planlamalar",
  "Eğitim kaynaklarıyla atölye, laboratuvar ve diğer birimlerden güvenli bir şekilde yararlanma ve planlama",
  "Okul çevre iş birliği",
  "Üretim etkinliklerinin eğitim ve öğretimi destekleyecek şekilde planlanması",
  "Eğitim kurumu, ilçe, il, yurtiçi ve yurtdışında düzenlenecek bilimsel, sosyal, kültürel, sanatsal ve sportif etkinlikler ve yarışmalar ile geziler, öğrenci kulüp ve sosyal sorumluluk programı kapsamındaki çalışmaları",
  "Öğrencilerde girişimcilik bilincinin kazandırılmasına yönelik çalışmalar",
  "Öğrencilerin kişilik ve sosyal gelişimlerinin desteklenmesi, sağlıklarının korunması ve dengeli beslenmelerinin sağlanması",
  "Okul sağlığı çalışmalarına yer verilmesi",
  "Değerler eğitimi çalışmalarına yer verilmesi",
  "İş sağlığı ve güvenliği tedbirleri doğrultusunda eğitim ve öğretim faaliyetlerinin planlanması",
  "Temenniler ve kapanış"
];
const ZUMRE_GUNDEM_STANDART = [
  "Açılış ve yoklama",
  "Alan Şefi, Atölye/Laboratuvar Şefleri ve Öğretmenlerin görev dağılımının belirlenmesi",
  "Öğrenci devamsızlık ve başarı takibi",
  "Atölyelerdeki makine bakım-onarım formlarının tutulması ve arızalı tezgâhların bildirilmesi",
  "Makine kullanma talimatlarının kontrolü ve güncellenmesi",
  "Seçmeli derslerin belirlenmesi",
  "Sınıf öğretmenliği (rehberlik) görevlendirmesi",
  "Atölye İSG kuralları ve uyulmaması hâlinde uygulanacak yaptırımların belirlenmesi",
  "Makine ve Tasarım Teknolojisi Alanı derslerinde sınav değerlendirmesi ve rotasyon uygulaması",
  "Atölye düzeni ve kullanılan ekipmanın öğrenci tarafından temizlenmesi",
  "Girişimcilik ve döner sermaye üretim çalışmalarının değerlendirilmesi",
  "Alan tanıtımı (ortaokul öğrencilerine yönelik) çalışmalarının planlanması",
  "Başarılı ve özendirici öğrenci çalışmalarının değerlendirilmesi",
  "Dilek, temenniler ve kapanış"
];
const VELI_GUNDEM_STANDART = [
  "Açılış ve yoklama",
  "Sınıf/alan öğretmeninin ve okul idaresinin tanıtılması",
  "Okulun ve alanın fiziki imkanları, atölye/laboratuvar olanakları hakkında bilgilendirme",
  "Eğitim-öğretim yılı akademik takvimi, ders programı ve haftalık ders saatleri hakkında bilgilendirme",
  "Ölçme-değerlendirme sistemi, sınav ve performans değerlendirme kriterleri hakkında bilgilendirme",
  "Öğrencilerin genel akademik ve davranışsal durumu hakkında bilgilendirme",
  "Devam-devamsızlık kuralları ve önemi",
  "Okul kuralları, kılık-kıyafet ve disiplin yönetmeliği hakkında bilgilendirme",
  "İş sağlığı ve güvenliği, atölye çalışma kuralları ve kişisel koruyucu donanım kullanımı hakkında bilgilendirme",
  "Staj / işletmede mesleki eğitim süreci hakkında bilgilendirme (varsa)",
  "Veli-öğretmen iletişim yöntemleri (e-Okul, görüşme saatleri, telefon/e-posta)",
  "Ders dışı etkinlikler, sosyal kulüpler ve geziler hakkında bilgilendirme",
  "Veli görüş, öneri ve talepleri",
  "Dilek, temenniler ve kapanış"
];
/* Gönderilen gerçek "9/A Veli Toplantısı Tutanağı" (dönem sonu) örneğinden
   alınan, kelimesi kelimesine aynı 13 maddelik gündem — yukarıdaki
   VELI_GUNDEM_STANDART'tan (tanışma/ilk toplantı) farklı olarak, dönem
   ortası/sonu toplantılarında kullanılan okul güvenliği/disiplin
   bildirimlerini ve devamsızlık/başarı değerlendirme maddelerini içerir.
   2. ve 3. maddenin devamsızlık/başarı İÇERİĞİ (gerçek öğrenci adı, gün
   sayısı, notlar) KASITLI OLARAK buraya kopyalanmadı — bunlar hassas
   kişisel veri; bunun yerine renderToplantiDetay()'da ayrı, boş/
   doldurulabilir bir tabloya yönlendirilir (bkz. devamsizlikBasariTablosu). */
const VELI_DONEM_SONU_GUNDEM_STANDART = [
  { baslik: "Açılış ve Yoklama", notlar: "Toplantı açılmış ve katılan velilerin yoklaması yapılmıştır. Katılım listesi tutanağa eklenmiştir." },
  { baslik: "Devamsızlık Durumunun Değerlendirilmesi", notlar: "Velilere devamsızlık sınırları hatırlatılmıştır: Özürsüz devamsızlık en fazla 10 gün, özürlü devamsızlık en fazla 20 gün, toplamda ise 30 gün olup bu sınırı aşan öğrenciler o ders yılını tamamlayamamaktadır. (Aşağıdaki Devamsızlık Durumu tablosuna bakınız.)" },
  { baslik: "Dönem Ders Başarı Durumunun Değerlendirilmesi", notlar: "Öğrencilerin dönem ders notları incelenmiş, 50 puanın altında kalan dersler başarısız olarak değerlendirilmiştir. (Aşağıdaki Ders Başarı Durumu tablosuna bakınız.)" },
  { baslik: "Okul Güvenliği İçin Alınan Önlemler Hakkında Bilgilendirme", notlar: "Son dönemde yaşanan hadiseler nedeniyle eğitim kurumlarımızda güvenlik ve disiplin tedbirlerinin yeniden hatırlatılması ve daha sıkı uygulanması zaruri hâle gelmiştir. Bilindiği üzere; başta Millî Eğitim Bakanlığı Ortaöğretim Kurumları Yönetmeliği, Millî Eğitim Bakanlığı Okul Öncesi ve İlköğretim Kurumları Yönetmeliği, Millî Eğitim Bakanlığı Eğitim Kurumları Sosyal Etkinlikler Yönetmeliği ve ilgili genelgeler olmak üzere yürürlükteki mevzuat; okul düzeni, öğrenci davranışları ve güvenlik hususunda açık hükümler içermektedir. Bu çerçevede aşağıda belirtilen hususların istisnasız ve tavizsiz uygulanması gerekmektedir." },
  { baslik: "Okul Giriş-Çıkış ve Zaman Disiplini", notlar: "Öğrencilerin okula zamanında gelmeleri ve derslere katılmaları zorunludur. Okula giriş-çıkış saatleri dışında izinsiz ayrılmalara kesinlikle müsaade edilmeyecektir. İlk ders yoklamasında devamsızlığı tespit edilen öğrencilerin velileriyle aynı gün nöbetçi idareci tarafından iletişime geçileceği ve devamsızlık gerekçelerinin kayıt altına alınacağı belirtilmiştir." },
  { baslik: "Kıyafet (Okul Forması) Zorunluluğu", notlar: "Okulumuzda okul kıyafeti zorunludur. Belirlenen kıyafete aykırı durumlarda gerekli uyarılar yapılacak; tekrar eden ihlallerde ilgili mevzuat çerçevesinde işlem tesis edilecektir. Öğrencilerin okul önlüğü veya iş önlüğü ile okula gelmeleri, atölye ve laboratuvar derslerinde koruyucu ekipman kullanmaları zorunludur." },
  { baslik: "Okula Girişler ve Ziyaretçi Uygulaması", notlar: "Okul ve kurumlarımıza ziyaretçi kabulü sınırlandırılmıştır. Zorunlu hâllerde ve randevu alınarak gelen ziyaretçiler için kimlik kontrolü yapılacak, ziyaret kaydı tutulacak ve görüşmeler kontrollü alanlarda gerçekleştirilecektir. Velilerin çocuklarını okul kapısından teslim etmeleri ve kapıdan almaları gerektiği hatırlatılmıştır." },
  { baslik: "Öğle Arası ve Okul Dışına Çıkış", notlar: "Öğle aralarında okul bahçe kapıları kapalı tutulacaktır. Okuldan çıkış yalnızca öğrenci velisinin yazılı talebi ve okul idaresinin uygun görmesi hâlinde mümkündür. Bunun dışındaki çıkışlar disiplin ihlali sayılacaktır." },
  { baslik: "Cep Telefonu ve Dijital Araçların Kullanımı", notlar: "Okul ortamlarında öğrencilerin cep telefonu kullanımı ilgili genelge doğrultusunda sınırlandırılmıştır. Ders saatlerinde cep telefonu kullanımına kesinlikle izin verilmeyecek; ihlallerde gerekli işlemler yapılacaktır." },
  { baslik: "Okul Çevresi ve Veli Erişim Düzeni", notlar: "Öğrencilerini okula getiren veliler çocuklarını okul kapısından teslim edecek ve aynı şekilde kapıdan teslim alacaktır. Velilerin okul bahçesine girişleri sınırlandırılmıştır. Okul içi alanların yalnızca eğitim faaliyetleri için kullanılacağı ve kontrolsüz kalabalık oluşumuna izin verilmeyeceği belirtilmiştir." },
  { baslik: "Genel Esas", notlar: "Okulumuzda uygulanan okul kıyafeti zorunluluğu, cep telefonu sınırlaması, giriş-çıkış kuralları ve ziyaretçi düzenlemeleri bir kısıtlama değil; düzen, disiplin ve öğrencilerin güvenliğinin teminatıdır. Velilerimizin bu kuralları tartışma konusu yapmamaları, çocuklarını bu kurallara uygun şekilde yönlendirmeleri ve okul idarelerinin aldığı kararları desteklemeleri beklenmektedir." },
  { baslik: "Okul-Veli İletişimi ve e-Okul Kullanımı", notlar: "Velilerin e-Okul sistemi üzerinden öğrencilerinin devamsızlık, not ve davranış bilgilerini takip etmeleri gerektiği hatırlatılmıştır. Sınıf öğretmeniyle iletişimin kopmaması ve sorun yaşandığında derhal okula başvurulması istenmiştir." },
  { baslik: "Dilek ve Temenniler", notlar: "Velilerin soru ve görüşleri dinlenmiştir. Toplantı, tüm katılımcıların dilek ve temennileriyle sona ermiştir." }
];
/* ---- Sınıf Rehberlik Faaliyet Raporu ----
   Gönderilen gerçek "Sınıf Rehberlik Faaliyet Raporu" (1. ve 2. Dönem)
   örneklerinden (10-A sınıfı, 2025-2026) alınan AY/HAFTA/KAZANIM tablosu.
   Bu MEB sınıf rehberlik programının haftalık kazanım sırası — gerçekte
   bulunan tek örnek 10. sınıfa ait olduğu için, diğer sınıflar için de
   BAŞLANGIÇ ŞABLONU olarak kullanılır ama her hücre serbestçe
   düzenlenebilir (farklı sınıf/yıl için kazanım farklıysa elle
   düzeltilsin diye asla salt-okunur yapılmadı). */
const REHBERLIK_KAZANIM_SABLONU = {
  "1": [
    { ay: "EYLÜL", hafta: 1, kazanim: "" },
    { ay: "EYLÜL", hafta: 2, kazanim: "Okul içinde ve dışında eğitsel ve sosyal etkinliklere katılmanın gelişimine katkılarını değerlendirir." },
    { ay: "EYLÜL", hafta: 3, kazanim: "Okul içinde ve dışında etkinliklere katılırken ilgi ve yeteneklerini dikkate alır." },
    { ay: "EYLÜL", hafta: 4, kazanim: "Alan/Bölüm/Dal/ders seçiminde ilgi yeteneklerini dikkate alır." },
    { ay: "EYLÜL", hafta: 5, kazanim: "" },
    { ay: "EKİM", hafta: 1, kazanim: "Yaşamındaki karar verme sürecini etkileyen faktörleri açıklar." },
    { ay: "EKİM", hafta: 2, kazanim: "Karar verme basamaklarını kullanır." },
    { ay: "EKİM", hafta: 3, kazanim: "Öğrenme ve verimli çalışma stratejilerini açıklar." },
    { ay: "EKİM", hafta: 4, kazanim: "Öğrenme ve verimli çalışma stratejilerini açıklar." },
    { ay: "EKİM", hafta: 5, kazanim: "Hatırlamayı zorlaştıran ve unutmaya neden olan faktörleri açıklar." },
    { ay: "KASIM", hafta: 1, kazanim: "Sınıf Risk Haritasının oluşturulması." },
    { ay: "KASIM", hafta: 2, kazanim: "Ara Tatili" },
    { ay: "KASIM", hafta: 3, kazanim: "Öğrenme ve verimli çalışma stratejilerini kullanma açısından kendisini değerlendirir." },
    { ay: "KASIM", hafta: 4, kazanim: "Kısa ve uzun vadeli kariyer amaçlarını belirler." },
    { ay: "KASIM", hafta: 5, kazanim: "" },
    { ay: "ARALIK", hafta: 1, kazanim: "Kısa ve uzun vadeli kariyer amaçlarını belirler." },
    { ay: "ARALIK", hafta: 2, kazanim: "Akademik amaçlarıyla seçmek istediği kariyerlerin gerektirdiği akademik koşullar arasında bağ kurar." },
    { ay: "ARALIK", hafta: 3, kazanim: "Beden imgesini etkileyen faktörler açısından kendini değerlendirir." },
    { ay: "ARALIK", hafta: 4, kazanim: "Gelişim dönemi ile duygusal dalgalanmaları arasında bağ kurar." },
    { ay: "ARALIK", hafta: 5, kazanim: "Kariyer beklentileri ile kariyer amaçlarını karşılaştırır." },
    { ay: "OCAK", hafta: 1, kazanim: "Kariyer beklentileri ile kariyer amaçlarını karşılaştırır." },
    { ay: "OCAK", hafta: 2, kazanim: "Kariyer karar verme süreçlerinde kendi görüşleri ile aile ve yakın çevresinin görüşlerini karşılaştırır." },
    { ay: "OCAK", hafta: 3, kazanim: "Derslerin mesleklerle ilişkisini açıklar." },
    { ay: "OCAK", hafta: 4, kazanim: "Yarıyıl tatili" },
    { ay: "OCAK", hafta: 5, kazanim: "" }
  ],
  "2": [
    { ay: "ŞUBAT", hafta: 1, kazanim: "Ders/alan/dal seçerken karar verme becerisini kullanır." },
    { ay: "ŞUBAT", hafta: 2, kazanim: "Kariyer hazırlığı sürecinde belirlediği amaçlar doğrultusunda alan/dal/ders seçimi yapar." },
    { ay: "ŞUBAT", hafta: 3, kazanim: "Eğitsel çabanın akademik hedeflere ulaşmadaki etkisini değerlendirir." },
    { ay: "ŞUBAT", hafta: 4, kazanim: "Sosyal ipuçlarını yorumlayarak uygun tepkiler verir." },
    { ay: "ŞUBAT", hafta: 5, kazanim: "" },
    { ay: "MART", hafta: 1, kazanim: "Sahip olduğu karakter güçlerini geliştirmek için çaba gösterir." },
    { ay: "MART", hafta: 2, kazanim: "Yaşamda karşılaşılan zorlukların çaba ve zaman ile üstesinden gelebileceğini fark eder." },
    { ay: "MART", hafta: 3, kazanim: "Ara Tatili" },
    { ay: "MART", hafta: 4, kazanim: "Yaşamda karşılaşılan zorlukların çaba ve zaman ile üstesinden gelebileceğini fark eder." },
    { ay: "MART", hafta: 5, kazanim: "" },
    { ay: "NİSAN", hafta: 1, kazanim: "Çatışma çözme becerilerini kullanır." },
    { ay: "NİSAN", hafta: 2, kazanim: "İyilik haline ilişkin edindiği bilgileri yaşamında uygulamayı alışkanlık haline getirir." },
    { ay: "NİSAN", hafta: 3, kazanim: "Bilişim teknolojileri kullanımında kendini yönetir." },
    { ay: "NİSAN", hafta: 4, kazanim: "Yerel ve küresel sorunları fark eder." },
    { ay: "NİSAN", hafta: 5, kazanim: "Öğrenme ortamlarındaki duygularını düzenler." },
    { ay: "MAYIS", hafta: 1, kazanim: "Gerektiğinde arkadaşlığını sonlandırır." },
    { ay: "MAYIS", hafta: 2, kazanim: "" },
    { ay: "MAYIS", hafta: 3, kazanim: "Gerektiğinde arkadaşlığını sonlandırır." },
    { ay: "MAYIS", hafta: 4, kazanim: "" },
    { ay: "MAYIS", hafta: 5, kazanim: "" },
    { ay: "HAZİRAN", hafta: 1, kazanim: "Takım çalışmalarının kişisel gelişimine olan etkilerini fark eder." },
    { ay: "HAZİRAN", hafta: 2, kazanim: "Kişisel hakların korunması ve kişisel güvenliğin sağlanması için yönergeleri izlemeyi alışkanlık haline getirir." },
    { ay: "HAZİRAN", hafta: 3, kazanim: "Doğal yaşamı korumak için duyarlı davranır." },
    { ay: "HAZİRAN", hafta: 4, kazanim: "Sınıf rehberlik programı etkinliklerine/yaşantılarına ilişkin duygu ve düşüncelerini yansıtır." }
  ]
};
function rehberlikRaporuById(id) { return S.rehberlikFaaliyetRaporlari.find(x => x.id === id); }
let activeRehberlikRaporuId = null;
function addRehberlikRaporuModal() {
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:380px;">
        <h3>Yeni Rehberlik Faaliyet Raporu</h3>
        <label class="small">Sınıf</label>
        <select id="rfr-sinif" style="width:100%">
          ${ogrenciListesiSiniflariDalaGore().map(s => `<option value="${escHtml(s)}">${escHtml(s)}</option>`).join("")}
        </select>
        <label class="small">Dönem</label>
        <select id="rfr-donem" style="width:100%"><option value="1">1. Dönem</option><option value="2">2. Dönem</option></select>
        <div class="row">
          <button class="btn primary" onclick="saveNewRehberlikRaporu()">Oluştur</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewRehberlikRaporu() {
  const classId = document.getElementById("rfr-sinif").value;
  const donem = document.getElementById("rfr-donem").value;
  if (!classId) { alert("Sınıf seçin."); return; }
  const r = {
    id: uid("rfr"), classId, donem,
    ogretimYili: S.akademikTakvim ? S.akademikTakvim.ogretimYili : "",
    haftalar: (REHBERLIK_KAZANIM_SABLONU[donem] || []).map(h => ({ ay: h.ay, hafta: h.hafta, kazanim: h.kazanim })),
    veliToplantiSayisi: "", yonlendirilenKizSayisi: "", yonlendirilenErkekSayisi: ""
  };
  S.rehberlikFaaliyetRaporlari.push(r);
  activeRehberlikRaporuId = r.id;
  save(); closeModal(); renderMain();
}
function deleteRehberlikRaporu(id) {
  if (!confirm("Bu rehberlik faaliyet raporu silinsin mi? Bu işlem geri alınamaz.")) return;
  S.rehberlikFaaliyetRaporlari = S.rehberlikFaaliyetRaporlari.filter(x => x.id !== id);
  if (activeRehberlikRaporuId === id) activeRehberlikRaporuId = null;
  save(); renderMain();
}
function selectRehberlikRaporu(id) { activeRehberlikRaporuId = id; renderMain(); }
function updateRehberlikHaftaKazanim(raporId, index, value) {
  const r = rehberlikRaporuById(raporId);
  if (!r || !r.haftalar[index]) return;
  r.haftalar[index].kazanim = value;
  save();
}
function updateRehberlikAlan(raporId, field, value) {
  const r = rehberlikRaporuById(raporId);
  if (r) r[field] = value.trim();
  save();
}
/* Veli toplantı/yönlendirme sayıları serbest metin alanı — idareye
   teslim edilen resmi raporda "-5"/"abc" gibi anlamsız girişler sessizce
   basılmasın diye sadece GÖSTERİMDE negatif/sayısal-olmayan değerler
   "—" ile değiştirilir (kullanıcının yazdığı ham değer silinmez/değiştirilmez,
   sadece yazdırma/özet metninde süzülür). */
function rehberlikSayiGoster(v) {
  if (v === "" || v === null || v === undefined) return "—";
  const n = Number(v);
  return (isNaN(n) || n < 0) ? "—" : String(v).trim();
}
function renderRehberlikRaporuDetay(r) {
  const k = S.kurumBilgileri;
  const ayGruplari = [];
  r.haftalar.forEach((h, i) => {
    let grup = ayGruplari.find(g => g.ay === h.ay);
    if (!grup) { grup = { ay: h.ay, satirlar: [] }; ayGruplari.push(grup); }
    grup.satirlar.push({ ...h, index: i });
  });
  const tabloSatirlari = ayGruplari.map(g => g.satirlar.map((s, i) => `
    <tr>
      ${i === 0 ? `<td rowspan="${g.satirlar.length}" style="font-weight:600;vertical-align:top;">${escHtml(g.ay)}</td>` : ""}
      <td style="text-align:center;">${s.hafta}. Hafta</td>
      <td class="no-print"><input type="text" style="width:100%" value="${escHtml(s.kazanim)}" onchange="updateRehberlikHaftaKazanim('${r.id}',${s.index},this.value)"></td>
      <td class="print-only-cell">${escHtml(s.kazanim || '—')}</td>
    </tr>`).join("")).join("");
  return `
  <div style="text-align:center;margin-bottom:10px;">
    <div style="font-weight:700;">${escHtml((k.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">${escHtml(r.ogretimYili)} EĞİTİM-ÖĞRETİM YILI ${escHtml(r.classId)} SINIFI REHBERLİK ${r.donem}. DÖNEM SONU FAALİYET RAPORU</div>
  </div>
  <h3>Yapılan Çalışmalar (Sınıf Rehberlik Kazanımları, Etkinlik, Sunum, Bilgilendirme vs.)</h3>
  <table><thead><tr><th>Ay</th><th style="width:90px;">Hafta</th><th>Yapılan Çalışma</th></tr></thead><tbody>${tabloSatirlari}</tbody></table>
  <div class="row no-print" style="margin-top:12px;flex-wrap:wrap;">
    <div><label class="small">Yapılan Veli Toplantı Sayısı</label><input type="text" style="width:80px" value="${escHtml(r.veliToplantiSayisi)}" onchange="updateRehberlikAlan('${r.id}','veliToplantiSayisi',this.value)"></div>
    <div><label class="small">Rehberlik Servisine Yönlendirilen Kız</label><input type="text" style="width:80px" value="${escHtml(r.yonlendirilenKizSayisi)}" onchange="updateRehberlikAlan('${r.id}','yonlendirilenKizSayisi',this.value)"></div>
    <div><label class="small">Erkek</label><input type="text" style="width:80px" value="${escHtml(r.yonlendirilenErkekSayisi)}" onchange="updateRehberlikAlan('${r.id}','yonlendirilenErkekSayisi',this.value)"></div>
  </div>
  <p class="small">Yapılan Veli Toplantı Sayısı: ${escHtml(rehberlikSayiGoster(r.veliToplantiSayisi))} &nbsp;&nbsp; Rehberlik Servisine Yönlendirilen Öğrenci Sayısı: Kız: ${escHtml(rehberlikSayiGoster(r.yonlendirilenKizSayisi))} &nbsp; Erkek: ${escHtml(rehberlikSayiGoster(r.yonlendirilenErkekSayisi))}</p>
  <p class="small" style="margin-top:10px;">Sınıf rehberlik planındaki çalışmalar yapılıp yazılacak. Her dönem sonunda idareye teslim edilecek. 4 hafta süren aylar için 4 hafta, 5 hafta süren aylar için 5 hafta doldurulacak.<br>
  ı) Sınıfıyla ilgili yürüttüğü rehberlik çalışmalarına ilişkin raporu her dönem sonunda eğitim kurumu müdürüne sunar. (Millî Eğitim Bakanlığı Rehberlik ve Psikolojik Danışma Hizmetleri Yönetmeliği, Sınıf Rehber Öğretmeninin Görevleri)</p>
  <table class="print-no-break" style="width:100%;border:none;margin-top:24px;"><colgroup><col style="width:50%"><col style="width:50%"></colgroup><tr>
    <td style="border:none;"><div>Sınıf Rehber Öğretmeni</div><div style="margin-top:24px;font-weight:600;">${escHtml(k.alanSefiAdi || "")}</div></td>
    <td style="border:none;text-align:right;"><div>Okul Müdürü</div><div style="margin-top:24px;font-weight:600;">${escHtml(k.mudurAdi || "")}</div></td>
  </tr></table>`;
}
function viewRehberlikFaaliyetRaporu() {
  const entries = S.rehberlikFaaliyetRaporlari.slice().sort((a, b) => (b.classId || "").localeCompare(a.classId || "") || (a.donem || "").localeCompare(b.donem || ""));
  if (entries.length && !entries.some(e => e.id === activeRehberlikRaporuId)) activeRehberlikRaporuId = entries[0].id;
  if (!entries.length) activeRehberlikRaporuId = null;
  const active = rehberlikRaporuById(activeRehberlikRaporuId);
  const listHtml = entries.length === 0 ? "" : `
    <div class="card no-print">
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("rfr", entries.map(e => ({ value: e.id, label: e.classId + " · " + e.donem + ". Dönem" })), activeRehberlikRaporuId, "selectRehberlikRaporu('{v}')")}
      </div>
    </div>`;
  const dosyaAdi = active ? "Rehberlik Faaliyet Raporu - " + active.classId + " - " + active.donem + ". Dönem" : "Rehberlik Faaliyet Raporu";
  const content = active ? renderRehberlikRaporuDetay(active) : `<div class="card small" style="text-align:center;padding:30px 20px;">Henüz bir rehberlik faaliyet raporu oluşturulmadı. "Yeni Rapor Oluştur" ile başlayın.</div>`;
  return `
  <div class="card no-print">
    <h2>Sınıf Rehberlik Faaliyet Raporu</h2>
    <p class="small">Her dönem sonunda sınıf bazında idareye teslim edilen rehberlik faaliyet raporu. Haftalık kazanım listesi, gerçek bir 10. sınıf örneğinden alınan MEB rehberlik programı şablonuyla geliyor — her hücreyi kendi sınıfınıza/yılınıza göre serbestçe düzenleyebilirsiniz.</p>
    <div class="row">
      <button class="btn primary" onclick="addRehberlikRaporuModal()">Yeni Rapor Oluştur</button>
      ${active ? `<button class="btn danger" onclick="deleteRehberlikRaporu('${active.id}')">Bu Raporu Sil</button>` : ""}
    </div>
    ${active ? belgeAracCubugu(dosyaAdi) : ""}
  </div>
  ${listHtml}
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    <div class="card" style="overflow-x:auto;">${content}</div>
  </div>`;
}
function toplantiById(id) { return S.toplantilar.find(x => x.id === id); }
/* Her toplantı türünün kendi sekmesi/ekranı var (bkz. TOPLANTI_TABS,
   viewToplantiTur) — bu yüzden tür artık modalde SEÇİLMİYOR, hangi
   ekrandan açıldıysa o türle (parametre) sabit geliyor. Tür gizli bir
   input'ta tutuluyor ki saveNewToplanti() aynen eskisi gibi
   document.getElementById("at-tur").value ile okuyabilsin. */
const TOPLANTI_TUR_ETIKET = { sube: "Şube Öğretmenler Kurulu", zumre: "Zümre Toplantısı", veli: "Veli Toplantısı" };
function addToplanti(tur) {
  const etiket = TOPLANTI_TUR_ETIKET[tur] || "Toplantı";
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>Yeni ${escHtml(etiket)} Tutanağı Ekle</h3>
        <input type="hidden" id="at-tur" value="${escHtml(tur)}">
        ${tur === "veli" ? `
        <label class="small">Veli Toplantısı Şablonu</label>
        <select id="at-veli-sablon" style="width:100%">
          <option value="ilk">Tanışma / İlk Toplantı</option>
          <option value="donem-sonu">Dönem Ortası / Sonu Toplantısı (devamsızlık+başarı değerlendirmesi, okul güvenliği bildirimi)</option>
        </select>` : ""}
        <label class="small">Başlık</label><input type="text" id="at-baslik" placeholder="örn. 10-A Sınıfı 1. Dönem ${escHtml(etiket)}" style="width:100%">
        <label class="small">Sınıf / Ders (opsiyonel)</label><input type="text" id="at-sinifders" style="width:100%">
        <label class="small">Öğretim Yılı</label><input type="text" id="at-yil" value="${S.akademikTakvim ? S.akademikTakvim.ogretimYili : ''}" style="width:100%">
        <label class="small">Dönem</label><input type="text" id="at-donem" placeholder="örn. 1. Dönem" style="width:100%">
        <label class="small">Toplantıyı Yöneten (Başkan / Sınıf Öğretmeni)</label><input type="text" id="at-baskan" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="saveNewToplanti()">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewToplanti() {
  const baslik = document.getElementById("at-baslik").value.trim();
  if (!baslik) { alert("Başlık girin."); return; }
  const tur = document.getElementById("at-tur").value;
  const veliSablon = tur === "veli" && document.getElementById("at-veli-sablon") ? document.getElementById("at-veli-sablon").value : "";
  const standart = tur === "sube" ? SUBE_GUNDEM_STANDART
    : tur === "veli" ? (veliSablon === "donem-sonu" ? VELI_DONEM_SONU_GUNDEM_STANDART : VELI_GUNDEM_STANDART)
    : ZUMRE_GUNDEM_STANDART;
  const top = {
    id: uid("top"), tur, baslik,
    sinifVeyaDers: document.getElementById("at-sinifders").value.trim(),
    ogretimYili: document.getElementById("at-yil").value.trim(),
    donem: document.getElementById("at-donem").value.trim(),
    baskan: document.getElementById("at-baskan").value.trim(),
    zumreNo: "", tarih: "", yer: "", saat: "",
    katilimcilar: [], gorevDagilimi: [], devamsizlikBasariTablosu: [],
    gundemMaddeleri: standart.map(s => ({ id: uid("gm"), baslik: s.baslik || s, notlar: s.notlar || "" }))
  };
  S.toplantilar.push(top);
  activeToplantiId = top.id;
  save(); closeModal(); renderMain();
}
function editToplantiMeta(id) {
  const top = toplantiById(id);
  if (!top) return;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>Toplantı Bilgilerini Düzenle</h3>
        <label class="small">Başlık</label><input type="text" id="at-baslik" value="${escHtml(top.baslik)}" style="width:100%">
        <label class="small">Sınıf / Ders</label><input type="text" id="at-sinifders" value="${escHtml(top.sinifVeyaDers || '')}" style="width:100%">
        <label class="small">Öğretim Yılı</label><input type="text" id="at-yil" value="${escHtml(top.ogretimYili || '')}" style="width:100%">
        <label class="small">Dönem</label><input type="text" id="at-donem" value="${escHtml(top.donem || '')}" style="width:100%">
        <label class="small">Kurul/Zümre Başkanı</label>
        ${(() => {
          const adlar = S.imzaSirkuleri.map(im => im.adSoyad).filter(Boolean);
          if (!adlar.length) return `<input type="text" id="at-baskan" value="${escHtml(top.baskan || '')}" style="width:100%">`;
          const liste = (top.baskan && !adlar.includes(top.baskan)) ? [top.baskan, ...adlar] : adlar;
          return `<select id="at-baskan" style="width:100%">
            <option value="">— seçin —</option>
            ${liste.map(ad => `<option value="${escHtml(ad)}" ${top.baskan === ad ? "selected" : ""}>${escHtml(ad)}</option>`).join("")}
          </select>`;
        })()}
        <label class="small">Zümre No</label><input type="text" id="at-zumreno" value="${escHtml(top.zumreNo || '')}" style="width:100%">
        <label class="small">Toplantı Tarihi</label><input type="text" id="at-tarih" value="${escHtml(top.tarih || '')}" style="width:100%">
        <label class="small">Toplantı Yeri</label><input type="text" id="at-yer" value="${escHtml(top.yer || '')}" style="width:100%">
        <label class="small">Toplantı Saati</label><input type="text" id="at-saat" value="${escHtml(top.saat || '')}" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="saveToplantiMeta('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveToplantiMeta(id) {
  const top = toplantiById(id);
  if (!top) return;
  const baslik = document.getElementById("at-baslik").value.trim();
  if (!baslik) { alert("Başlık girin."); return; }
  top.baslik = baslik;
  top.sinifVeyaDers = document.getElementById("at-sinifders").value.trim();
  top.ogretimYili = document.getElementById("at-yil").value.trim();
  top.donem = document.getElementById("at-donem").value.trim();
  top.baskan = document.getElementById("at-baskan").value.trim();
  top.zumreNo = document.getElementById("at-zumreno").value.trim();
  top.tarih = document.getElementById("at-tarih").value.trim();
  top.yer = document.getElementById("at-yer").value.trim();
  top.saat = document.getElementById("at-saat").value.trim();
  save(); closeModal(); renderMain();
}
function deleteToplanti(id) {
  if (!confirm("Bu toplantı tutanağı silinsin mi? Bu işlem geri alınamaz.")) return;
  S.toplantilar = S.toplantilar.filter(x => x.id !== id);
  if (activeToplantiId === id) activeToplantiId = null;
  save(); renderMain();
}
function toplantiYeniDonemeKopyala(id) {
  const top = toplantiById(id);
  if (!top) return;
  const varsayilan = (S.akademikTakvim && S.akademikTakvim.ogretimYili ? S.akademikTakvim.ogretimYili : "") + " " + (top.baslik || "");
  promptModal('Bu tutanak, içeriği (katılımcılar, gündem maddeleri, kararlar) korunarak yeni bir tutanak olarak kopyalanacak — orijinali silinmeyecek. Yeni tutanağa hangi başlığı vermek istersiniz?', varsayilan.trim(), (yeniBaslik) => {
    if (!yeniBaslik || !yeniBaslik.trim()) return;
    const kopya = JSON.parse(JSON.stringify(top));
    kopya.id = uid("top");
    kopya.baslik = yeniBaslik.trim();
    kopya.ogretimYili = S.akademikTakvim && S.akademikTakvim.ogretimYili ? S.akademikTakvim.ogretimYili : top.ogretimYili;
    kopya.tarih = ""; kopya.yer = ""; kopya.saat = ""; kopya.zumreNo = "";
    kopya.katilimcilar = kopya.katilimcilar.map(k => Object.assign({}, k, { id: uid("kt") }));
    kopya.gorevDagilimi = kopya.gorevDagilimi.map(g => Object.assign({}, g, { id: uid("gd") }));
    kopya.gundemMaddeleri = kopya.gundemMaddeleri.map(g => Object.assign({}, g, { id: uid("gm") }));
    // Devamsızlık/başarı tablosundaki öğrenci adları (roster) kopyalanır ama
    // gün sayısı/başarısız dersler ÖNCEKİ döneme ait veridir — yeni döneme
    // sessizce taşınırsa yanıltıcı olur, bu yüzden sıfırlanır.
    kopya.devamsizlikBasariTablosu = (kopya.devamsizlikBasariTablosu || []).map(r => ({ id: uid("dbt"), ad: r.ad, gun: "", basarisizDersler: "" }));
    S.toplantilar.push(kopya);
    activeToplantiId = kopya.id;
    save();
    renderMain();
    alert('"' + kopya.baslik + '" adıyla yeni bir tutanak olarak kaydedildi. Gündem/katılımcı içeriği kopyalandı, tarih/yer/saat alanlarını güncelleyin. Orijinal tutanak olduğu gibi duruyor.');
  });
}
function addKatilimci(topId) {
  const top = toplantiById(topId);
  if (!top) return;
  top.katilimcilar.push({ id: uid("kt"), ad: "", brans: "" });
  save(); renderMain();
}
function addKatilimciFromSirku(topId, imzaId) {
  const top = toplantiById(topId);
  const im = S.imzaSirkuleri.find(x => x.id === imzaId);
  if (!top || !im) return;
  top.katilimcilar.push({ id: uid("kt"), ad: im.adSoyad, brans: im.unvan });
  save(); renderMain();
}
function updateKatilimci(topId, id, field, value) {
  const top = toplantiById(topId);
  const k = top && top.katilimcilar.find(x => x.id === id);
  if (k) k[field] = value;
  save();
}
function removeKatilimci(topId, id) {
  if (!confirm("Bu katılımcı silinsin mi?")) return;
  const top = toplantiById(topId);
  if (!top) return;
  top.katilimcilar = top.katilimcilar.filter(x => x.id !== id);
  save(); renderMain();
}
function addGorevSatiri(topId) {
  const top = toplantiById(topId);
  if (!top) return;
  top.gorevDagilimi.push({ id: uid("gd"), kisi: "", gorev: "", sorumluluk: "" });
  save(); renderMain();
}
function updateGorevSatiri(topId, id, field, value) {
  const top = toplantiById(topId);
  const g = top && top.gorevDagilimi.find(x => x.id === id);
  if (g) g[field] = value;
  save();
}
function removeGorevSatiri(topId, id) {
  if (!confirm("Bu görev satırı silinsin mi?")) return;
  const top = toplantiById(topId);
  if (!top) return;
  top.gorevDagilimi = top.gorevDagilimi.filter(x => x.id !== id);
  save(); renderMain();
}
function addGundemMaddesi(topId) {
  const top = toplantiById(topId);
  if (!top) return;
  top.gundemMaddeleri.push({ id: uid("gm"), baslik: "", notlar: "" });
  save(); renderMain();
}
function updateGundemMaddesi(topId, id, field, value) {
  const top = toplantiById(topId);
  const g = top && top.gundemMaddeleri.find(x => x.id === id);
  if (g) g[field] = value;
  save();
}
function removeGundemMaddesi(topId, id) {
  if (!confirm("Bu gündem maddesi silinsin mi?")) return;
  const top = toplantiById(topId);
  if (!top) return;
  top.gundemMaddeleri = top.gundemMaddeleri.filter(x => x.id !== id);
  save(); renderMain();
}
function selectToplanti(id) { activeToplantiId = id; renderMain(); }
/* Veli toplantısı (dönem sonu şablonu) için devamsızlık/başarı tablosu —
   gerçek belgedeki "Normal/Takipte/Dikkat/Sınır Aşıldı" eşiklerini aynen
   uygular. Öğrenci adları "Sınıftan Doldur" ile S.ogrenciListesi'nden
   çekilir, gün sayısı/başarısız dersler HER ZAMAN BOŞ gelir — kullanıcı
   kendi e-Okul verisine göre elle girer, asla tahmin edilmez. */
function devamsizlikDurumHesapla(gun) {
  const n = parseFloat(String(gun).replace(",", "."));
  if (isNaN(n)) return "";
  if (n < 0) return "—";
  if (n >= 30) return "SINIR AŞILDI";
  if (n >= 25) return "DİKKAT";
  if (n >= 20) return "TAKİPTE";
  return "Normal";
}
function toplantiSinifSinaDoldur(topId) {
  const top = toplantiById(topId);
  if (!top) return;
  if (!top.sinifVeyaDers) { alert("Önce \"Bilgileri Düzenle\"den Sınıf/Ders alanına sınıfı yazın (örn. 9-A)."); return; }
  const mevcutAdlar = new Set(top.devamsizlikBasariTablosu.map(r => r.ad));
  const ogrenciler = ogrencilerForSinif(top.sinifVeyaDers);
  if (!ogrenciler.length) { alert(`Öğrenci Listesi'nde "${top.sinifVeyaDers}" sınıfına ait kayıt bulunamadı.`); return; }
  let eklenen = 0;
  ogrenciler.forEach(o => {
    const ad = (o.ad + " " + o.soyad).trim();
    if (mevcutAdlar.has(ad)) return;
    top.devamsizlikBasariTablosu.push({ id: uid("dbt"), ad, gun: "", basarisizDersler: "" });
    mevcutAdlar.add(ad);
    eklenen++;
  });
  save(); renderMain();
  alert(eklenen ? `${eklenen} öğrenci eklendi.` : "Eklenecek yeni öğrenci bulunamadı (hepsi zaten listede).");
}
function devamsizlikBasariSatirEkle(topId) {
  const top = toplantiById(topId);
  if (!top) return;
  top.devamsizlikBasariTablosu.push({ id: uid("dbt"), ad: "", gun: "", basarisizDersler: "" });
  save(); renderMain();
}
function updateDevamsizlikBasariSatir(topId, id, field, value) {
  const top = toplantiById(topId);
  const r = top && top.devamsizlikBasariTablosu.find(x => x.id === id);
  if (r) r[field] = value;
  save(); renderMain();
}
function removeDevamsizlikBasariSatir(topId, id) {
  const top = toplantiById(topId);
  if (!top) return;
  top.devamsizlikBasariTablosu = top.devamsizlikBasariTablosu.filter(x => x.id !== id);
  save(); renderMain();
}
function renderToplantiDetay(top) {
  const isVeli = top.tur === "veli";
  const katilimciAdPlaceholder = isVeli ? "Veli Adı Soyadı" : "Ad Soyad";
  const katilimciIkinciPlaceholder = isVeli ? "Öğrencinin Adı Soyadı / Sınıfı" : "Branş/Görev";
  const katilimciRows = top.katilimcilar.map(k => `
    <tr>
      <td class="no-print"><input type="text" value="${escHtml(k.ad)}" placeholder="${katilimciAdPlaceholder}" style="width:100%" onchange="updateKatilimci('${top.id}','${k.id}','ad',this.value)"></td>
      <td class="print-only-cell">${escHtml(k.ad)}</td>
      <td class="no-print"><input type="text" value="${escHtml(k.brans)}" placeholder="${katilimciIkinciPlaceholder}" style="width:100%" onchange="updateKatilimci('${top.id}','${k.id}','brans',this.value)"></td>
      <td class="print-only-cell">${escHtml(k.brans)}</td>
      <td class="print-only" style="width:80px;"></td>
      <td class="no-print"><button class="btn danger" onclick="removeKatilimci('${top.id}','${k.id}')">Sil</button></td>
    </tr>`).join("");
  const gorevRows = top.gorevDagilimi.map(g => `
    <tr>
      <td class="no-print"><input type="text" value="${escHtml(g.kisi)}" style="width:100%" onchange="updateGorevSatiri('${top.id}','${g.id}','kisi',this.value)"></td>
      <td class="print-only-cell">${escHtml(g.kisi)}</td>
      <td class="no-print"><input type="text" value="${escHtml(g.gorev)}" style="width:100%" onchange="updateGorevSatiri('${top.id}','${g.id}','gorev',this.value)"></td>
      <td class="print-only-cell">${escHtml(g.gorev)}</td>
      <td class="no-print"><textarea rows="2" style="width:100%;" onchange="updateGorevSatiri('${top.id}','${g.id}','sorumluluk',this.value)">${escHtml(g.sorumluluk)}</textarea></td>
      <td class="print-only-cell">${escHtml(g.sorumluluk)}</td>
      <td class="no-print"><button class="btn danger" onclick="removeGorevSatiri('${top.id}','${g.id}')">Sil</button></td>
    </tr>`).join("");
  const dbtRows = top.devamsizlikBasariTablosu.map((r, i) => {
    const durum = devamsizlikDurumHesapla(r.gun);
    return `<tr>
      <td>${i + 1}</td>
      <td class="no-print"><input type="text" value="${escHtml(r.ad)}" style="width:100%" onchange="updateDevamsizlikBasariSatir('${top.id}','${r.id}','ad',this.value)"></td>
      <td class="print-only-cell">${escHtml(r.ad)}</td>
      <td class="no-print"><input type="text" value="${escHtml(r.gun)}" style="width:70px;text-align:center;" placeholder="gün" onchange="updateDevamsizlikBasariSatir('${top.id}','${r.id}','gun',this.value)"></td>
      <td class="print-only-cell" style="text-align:center;">${escHtml(r.gun || '—')}</td>
      <td class="no-print"><textarea rows="2" style="width:100%;" placeholder="örn. Matematik: 26" onchange="updateDevamsizlikBasariSatir('${top.id}','${r.id}','basarisizDersler',this.value)">${escHtml(r.basarisizDersler)}</textarea></td>
      <td class="print-only-cell">${escHtml(r.basarisizDersler || '—')}</td>
      <td class="small" style="text-align:center;font-weight:${durum === 'Normal' || !durum ? '400' : '700'};color:${durum === 'SINIR AŞILDI' ? 'var(--warn)' : durum === 'DİKKAT' ? 'var(--warn)' : durum === 'TAKİPTE' ? 'var(--accent-ink)' : 'inherit'};">${escHtml(durum || '—')}</td>
      <td class="no-print"><button class="btn danger" onclick="removeDevamsizlikBasariSatir('${top.id}','${r.id}')">Sil</button></td>
    </tr>`;
  }).join("");
  const gundemHtml = top.gundemMaddeleri.map((g, i) => `
    <div class="card" style="page-break-inside:avoid;">
      <div class="row" style="justify-content:space-between;align-items:center;margin-top:0;">
        <input class="no-print" type="text" value="${escHtml(g.baslik)}" style="font-weight:700;flex:1;border:1px solid var(--line);border-radius:4px;padding:4px 6px;" onchange="updateGundemMaddesi('${top.id}','${g.id}','baslik',this.value)">
        <b class="print-only-inline">MADDE ${i + 1}: ${escHtml(g.baslik)}</b>
        <button class="btn danger no-print" onclick="removeGundemMaddesi('${top.id}','${g.id}')">Sil</button>
      </div>
      <div class="small no-print" style="margin-top:4px;font-weight:600;">Görüşmeler / Alınan Kararlar</div>
      <textarea class="no-print" rows="4" style="width:100%;margin-top:4px;border:1px solid var(--line);border-radius:4px;padding:6px;resize:vertical;font-family:inherit;font-size:11.5px;" oninput="updateGundemMaddesi('${top.id}','${g.id}','notlar',this.value)" onblur="save()">${escHtml(g.notlar)}</textarea>
      <div class="print-only" style="margin-top:4px;">${nlToBr(g.notlar) || '<span class="small">—</span>'}</div>
    </div>`).join("");

  const turEtiket = top.tur === 'sube' ? 'Şube Öğretmenler Kurulu' : top.tur === 'veli' ? 'Veli Toplantısı' : 'Zümre Toplantısı';
  const sirkuOptions = S.imzaSirkuleri.map(im => `<option value="${im.id}">${escHtml(im.adSoyad)} — ${escHtml(im.unvan)}</option>`).join("");
  const baskanEtiket = isVeli ? 'Sınıf Öğretmeni' : (top.tur === 'sube' ? 'Kurul Başkanı' : 'Zümre Başkanı');
  const gundemListesi = top.gundemMaddeleri.map((g, i) => `<li>${escHtml(g.baslik)}</li>`).join("");
  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Tür:</b> ${turEtiket}</span>
      <span><b>Sınıf/Ders:</b> ${escHtml(top.sinifVeyaDers || '-')}</span>
      <span><b>Öğretim Yılı:</b> ${escHtml(top.ogretimYili || '-')}</span>
      <span><b>Dönem:</b> ${escHtml(top.donem || '-')}</span>
      <span><b>${baskanEtiket}:</b> ${escHtml(top.baskan || '-')}</span>
      <span><b>Tarih:</b> ${escHtml(top.tarih || '-')}</span>
      <span><b>Yer:</b> ${escHtml(top.yer || '-')}</span>
      <span><b>Saat:</b> ${escHtml(top.saat || '-')}</span>
      <button class="btn" onclick="editToplantiMeta('${top.id}')">Bilgileri Düzenle</button>
    </div>
  </div>
  <div class="print-only" style="text-align:center;margin-bottom:12px;">
    <div style="font-weight:700;">${escHtml((S.kurumBilgileri.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">${escHtml(top.ogretimYili || '')} EĞİTİM-ÖĞRETİM YILI ${escHtml((S.kurumBilgileri.alanAdi || "").toLocaleUpperCase("tr-TR"))} ALANI ${turEtiket.toLocaleUpperCase("tr-TR")} TUTANAĞIDIR</div>
  </div>
  <table class="print-only print-no-break" style="margin-bottom:12px;">
    <tr><td><b>Zümre No</b></td><td>${escHtml(top.zumreNo || '-')}</td><td><b>Dersin Adı</b></td><td>${escHtml(top.sinifVeyaDers || '-')}</td></tr>
    <tr><td><b>${baskanEtiket}</b></td><td>${escHtml(top.baskan || '-')}</td><td><b>Toplantı Yeri</b></td><td>${escHtml(top.yer || '-')}</td></tr>
    <tr><td><b>Toplantı Tarihi</b></td><td>${escHtml(top.tarih || '-')}</td><td><b>Toplantı Saati</b></td><td>${escHtml(top.saat || '-')}</td></tr>
  </table>
  <div class="card">
    <h2>${isVeli ? 'Toplantıya Katılan Veliler' : 'Toplantıya Katılanlar'}</h2>
    <table><thead><tr><th>${katilimciAdPlaceholder}</th><th>${katilimciIkinciPlaceholder}</th><th class="print-only">İmza</th><th class="no-print"></th></tr></thead>
    <tbody>${katilimciRows || `<tr><td colspan="4" class="small">Henüz katılımcı eklenmedi.</td></tr>`}</tbody></table>
    <div class="row no-print" style="align-items:center;">
      <button class="btn" onclick="addKatilimci('${top.id}')">Katılımcı Ekle</button>
      ${!isVeli && S.imzaSirkuleri.length ? `
      <select onchange="if(this.value){addKatilimciFromSirku('${top.id}', this.value); this.value='';}">
        <option value="">İmza Sirkülerinden Ekle...</option>
        ${sirkuOptions}
      </select>` : ''}
    </div>
    <p class="small print-only" style="margin-top:8px;">Toplam Katılımcı: ${top.katilimcilar.length}</p>
  </div>
  ${isVeli ? `
  <div class="card" style="overflow-x:auto;">
    <h2>Devamsızlık ve Ders Başarı Durumu</h2>
    <p class="small no-print">Gün sayısı ve başarısız dersler e-Okul'dan bakılarak elle girilir — sistem sadece durumu (Normal/Takipte/Dikkat/Sınır Aşıldı) otomatik hesaplar. "Sınıftan Doldur", Öğrenci Listesi'ndeki (Sınıf/Ders alanına yazdığınız) sınıfın tüm öğrencilerini tek seferde ekler.</p>
    <table><thead><tr><th>No</th><th>Öğrenci Adı Soyadı</th><th>Devamsızlık (gün)</th><th>Başarısız Dersler (50 Altı)</th><th>Durum</th><th class="no-print"></th></tr></thead>
    <tbody>${dbtRows || `<tr><td colspan="6" class="small">Henüz öğrenci eklenmedi.</td></tr>`}</tbody></table>
    <div class="row no-print" style="margin-top:6px;">
      <button class="btn" onclick="toplantiSinifSinaDoldur('${top.id}')">Sınıftan Doldur</button>
      <button class="btn" onclick="devamsizlikBasariSatirEkle('${top.id}')">Satır Ekle</button>
    </div>
    <p class="small" style="margin-top:6px;">* Kırmızı: Sınır Aşıldı (30+ gün) &nbsp;|&nbsp; Dikkat (25-29 gün) &nbsp;|&nbsp; Takipte (20-24 gün)</p>
  </div>` : ''}
  ${top.tur === 'zumre' ? `
  <div class="card">
    <h2>Görev Dağılımı</h2>
    <table><thead><tr><th>Kişi</th><th>Görev</th><th>Sorumluluk</th><th class="no-print"></th></tr></thead>
    <tbody>${gorevRows || `<tr><td colspan="4" class="small">Henüz satır eklenmedi.</td></tr>`}</tbody></table>
    <div class="row no-print"><button class="btn" onclick="addGorevSatiri('${top.id}')">Satır Ekle</button></div>
  </div>` : ''}
  <div class="card no-print">
    <h2>Gündem Maddeleri</h2>
    <div class="row"><button class="btn" onclick="addGundemMaddesi('${top.id}')">Gündem Maddesi Ekle</button></div>
  </div>
  <div class="card print-only">
    <h2>GÜNDEM</h2>
    <ol>${gundemListesi || '<li class="small">—</li>'}</ol>
  </div>
  <h2 class="print-only" style="margin-top:6px;">GÜNDEM MADDELERİNİN GÖRÜŞÜLMESİ</h2>
  ${gundemHtml}
  <div class="card print-no-break">
    <table style="width:100%;border:none;"><colgroup><col style="width:50%"><col style="width:50%"></colgroup><tr>
      <td style="border:none;">
        <div>${escHtml(top.tarih || ".../.../....")}</div>
        <div style="margin-top:24px;font-weight:600;">${escHtml(top.baskan)}</div>
        <div>${baskanEtiket}</div>
      </td>
      <td style="border:none;text-align:right;">
        <div>UYGUNDUR</div>
        <div style="margin-top:24px;font-weight:600;">${escHtml(S.kurumBilgileri.mudurAdi)}</div>
        <div>Okul Müdürü</div>
      </td>
    </tr></table>
  </div>`;
}
/* Her tür (Şube Öğretmenler Kurulu / Zümre Toplantısı / Veli Toplantısı)
   kendi sekmesinde SADECE kendi türündeki tutanakları listeler — eskiden
   tek bir "Okul Zümresi" ekranı üçünü birlikte gösteriyordu (bkz. TOPLANTI_TABS
   üstündeki not). S.toplantilar (ve top.tur alanı) ortak veri kaynağı
   olarak aynen kalıyor, sadece bu görünüm türe göre süzüyor. */
const TOPLANTI_TUR_BASLIK = {
  sube: "Şube Öğretmenler Kurulu Tutanakları",
  zumre: "Zümre Toplantısı Tutanakları",
  veli: "Veli Toplantısı Tutanakları"
};
const TOPLANTI_TUR_ACIKLAMA = {
  sube: "Şube Öğretmenler Kurulu tutanaklarınızı burada tutun — katılımcılar, gündem maddeleri, görüşmeler ve kararlar. Yeni bir tutanak eklediğinizde standart gündem maddeleri otomatik geliyor, dilediğiniz gibi düzenleyip Yazdır/PDF/Word/Excel alabilirsiniz.",
  zumre: "Zümre Toplantısı tutanaklarınızı burada tutun — katılımcılar, görev dağılımı, gündem maddeleri, görüşmeler ve kararlar. Yeni bir tutanak eklediğinizde standart gündem maddeleri otomatik geliyor, dilediğiniz gibi düzenleyip Yazdır/PDF/Word/Excel alabilirsiniz.",
  veli: "Veli Toplantısı tutanaklarınızı burada tutun — katılan veliler, devamsızlık/başarı durumu, gündem maddeleri ve kararlar. Yeni bir tutanak eklediğinizde standart gündem maddeleri otomatik geliyor, dilediğiniz gibi düzenleyip Yazdır/PDF/Word/Excel alabilirsiniz."
};
function viewToplantiTur(tur) {
  const etiket = TOPLANTI_TUR_ETIKET[tur] || "Toplantı";
  const entries = S.toplantilar.filter(t => t.tur === tur).sort((a, b) => (a.baslik || "").localeCompare(b.baslik || "", "tr"));
  if (entries.length && !entries.some(e => e.id === activeToplantiId)) activeToplantiId = entries[0].id;
  if (!entries.length) activeToplantiId = null;
  const active = toplantiById(activeToplantiId);

  const listHtml = entries.length === 0 ? "" : `
    <div class="card no-print">
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("toplanti", entries.map(e => ({ value: e.id, label: e.baslik })), activeToplantiId, "selectToplanti('{v}')")}
      </div>
    </div>`;

  const dosyaAdi = active ? active.baslik : etiket + " Tutanağı";
  const content = active ? renderToplantiDetay(active) : `<div class="card small" style="text-align:center;padding:30px 20px;">Henüz bir ${escHtml(etiket)} tutanağı eklenmedi. "Yeni Tutanak Ekle" ile oluşturabilirsiniz — standart gündem maddeleri otomatik hazırlanır.</div>`;

  return `
  <div class="card no-print">
    <h2>${escHtml(TOPLANTI_TUR_BASLIK[tur] || "Toplantı Tutanakları")}</h2>
    <p class="small">${escHtml(TOPLANTI_TUR_ACIKLAMA[tur] || "")}</p>
    <div class="row"><button class="btn primary" onclick="addToplanti('${tur}')">Yeni Tutanak Ekle</button>
      ${active ? `<button class="btn" onclick="toplantiYeniDonemeKopyala('${active.id}')" title="İçeriği koruyarak yeni bir dönem için kopyala, orijinali silinmez">Kopyala (Yeni Döneme)</button><button class="btn danger" onclick="deleteToplanti('${active.id}')">Bu Tutanağı Sil</button>` : ""}
    </div>
    ${active ? belgeAracCubugu(dosyaAdi) : ""}
  </div>
  ${listHtml}
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    ${content}
  </div>`;
}

/* ---- Atölye / Envanter ---- */
let activeEnvanterTab = "makineler";
let activeMakineId = "__ALL__";
let activeDurumTespitId = null;
let activeBakimKartId = null;

/* ---- Atölye Bakım Formu ----
   Gerçek, okulda kullanılan "Atölye Bakım Formu" dosyalarından (öğretmen
   başına, makine başına Günlük/Haftalık/6 Aylık sekmeler) alınan AYNI,
   sabit kontrol madde listeleri — her makinede ve her öğretmende birebir
   aynı metinle tekrar ediyordu, bu yüzden tek bir kanonik sabit olarak
   tutuluyor (makineye özel değil, tür'e özel). Kullanıcının isteği: makine
   SEÇ -> tür SEÇ -> form (kart) açılsın -> madde/kolon hücrelerine tıklayıp
   işaretle, açıklama yaz -> yazdır/indir -> imza atacak öğretmenin adı da
   seçilsin (kayıtlı öğretmen listesinden). Öğretmen bazlı AYRI formlar
   kasıtlı olarak YAPILMADI — kullanıcı bunu özellikle istemedi. */
const BAKIM_FORMU_TURLERI = {
  gunluk: {
    label: "Günlük",
    baslik: "Makine Günlük Kontrol Formu",
    not: "Ders başlamadan önce yapılacak hızlı kontroller (5 Haftalık Standart Periyot)",
    kolonBasligi: "KONTROL MADDESİ",
    kolonlar: ["Hafta 1", "Hafta 2", "Hafta 3", "Hafta 4", "Hafta 5"],
    maddeler: [
      "Genel görsel kontrol (Kırık, hasar var mı?)",
      "Acil durdurma butonu çalışıyor mu?",
      "Koruyucu siperliklerin durumu",
      "Tezgah etrafı temizliği",
      "Elektrik kabloları sağlam mı?",
      "Talaş toplama sistemi çalışıyor mu?",
      "Işıklandırma yeterli mi?",
      "Makine yağ seviyesi (Gözle kontrol)",
      "Soğutma sıvısı seviyesi (Varsa)",
      "Tezgah üzerinde yabancı cisim var mı?"
    ],
    durumSecenekleri: [
      { kod: "ok", sembol: "✓", etiket: "Sorun Yok" },
      { kod: "sorun", sembol: "X", etiket: "Sorun Var" },
      { kod: "atlandi", sembol: "-", etiket: "Kontrol Edilmedi" }
    ],
    aciklamaBasligi: "ARIZALI DURUMLAR VE AÇIKLAMALAR",
    aciklamaYerTutucu: "Örnek: Hafta 2'de acil durdurma butonunda takılma oldu, hafif zorlama ile çalışıyor. Elektrik kablosunda ezilme tespit edildi vs."
  },
  haftalik: {
    label: "Haftalık",
    baslik: "Makine Haftalık Bakım Formu",
    not: "Haftalık şeflik görevleriyle birlikte yapılacak bakımlar (5 Haftalık Standart Periyot)",
    kolonBasligi: "BAKIM MADDESİ",
    kolonlar: ["Hafta 1", "Hafta 2", "Hafta 3", "Hafta 4", "Hafta 5"],
    maddeler: [
      "Kılavuz yüzeylerinin temizliği ve yağlanması",
      "Rulmanların kontrolü ve greslemesi",
      "Talaş çekmecesi boşaltma ve temizlik",
      "Soğutma sıvısı tankı temizliği (Varsa)",
      "Sızdırmazlık elemanlarının kontrolü",
      "Vida bağlantılarının sıkılık kontrolü",
      "Hidrolik/Pnömatik hortum kontrolü",
      "Elektrik panosu temizliği",
      "Filtre temizliği/değişimi",
      "Alet tutucu ve mandren temizliği",
      "Kumanda paneli temizliği",
      "Tezgah altı ve etrafının detaylı temizliği"
    ],
    durumSecenekleri: [
      { kod: "ok", sembol: "✓", etiket: "Yapıldı" },
      { kod: "sorun", sembol: "X", etiket: "Sorun Tespit Edildi" },
      { kod: "atlandi", sembol: "-", etiket: "Yapılmadı" }
    ],
    aciklamaBasligi: "TESPİT EDİLEN SORUNLAR VE YAPILAN İŞLEMLER",
    aciklamaYerTutucu: "Örnek: Hafta 3'te rulman sesli çalışıyor tespit edildi, gresleme yapıldı ancak ses devam ediyor. Değişim gerekebilir. Talaş çekmecesinde kırık tespit edildi vs."
  },
  altiAylik: {
    label: "6 Aylık",
    baslik: "Makine 6 Aylık Bakım Formu",
    not: "Yaz ve kış tatillerinde yapılacak kapsamlı bakımlar",
    kolonBasligi: "BAKIM MADDESİ",
    kolonlar: ["HAZİRAN (Yaz Tatili)", "ARALIK (Kış Tatili)"],
    maddeler: [
      "Motor rulmanlarının kontrolü ve değişimi (Gerekirse)",
      "V-kayış gerginliği kontrolü ve değişimi",
      "Hidrolik yağ seviyesi ve kalitesi kontrolü",
      "Pnömatik sistem basınç kontrolü",
      "Tüm elektrik bağlantılarının sıkılık kontrolü",
      "Tesviye kontrolü (Seviye ayarı)",
      "Mil ayarları ve kontrolleri",
      "Hassasiyet testleri",
      "CNC sistemlerinde yazılım güncellemesi (Varsa)",
      "Tüm güvenlik sistemlerinin fonksiyon testi",
      "Acil durdurma butonlarının test edilmesi",
      "Genel boya ve estetik bakım",
      "Teknik dokümantasyon güncellemesi",
      "Yedek parça envanteri kontrolü",
      "Kalibrasyon kontrolü"
    ],
    durumSecenekleri: [
      { kod: "ok", sembol: "✓", etiket: "Yapıldı ve Normal" },
      { kod: "sorun", sembol: "!", etiket: "Parça Değişimi Gerekli" },
      { kod: "ariza", sembol: "X", etiket: "Arızalı" }
    ],
    aciklamaBasligi: "KAPSAMLI BAKIM SONUÇLARI VE TESPİTLER",
    aciklamaYerTutucu: "Örnek: Motor rulmanları değiştirildi. V-kayış eskimesi tespit edildi, yeni kayış sipariş edildi. Hidrolik yağ seviyesi düşük bulundu, ilave edildi. Kalibrasyon testi yapıldı, hassasiyet normal sınırlarda vs."
  }
};
function bakimKartiById(id) { return S.bakimKartlari.find(x => x.id === id); }
function addBakimKartiModal() {
  if (!S.envanter.makineler.length) { alert("Önce Makine Envanteri sekmesinden makine ekleyin."); return; }
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:380px;">
        <h3>Yeni Bakım Kartı Oluştur</h3>
        <label class="small">Makine</label>
        <select id="bk-makine" style="width:100%">
          ${S.envanter.makineler.map(m => `<option value="${m.id}">${escHtml(m.ad)}${m.lab ? " · " + escHtml(m.lab) : ""}</option>`).join("")}
        </select>
        <label class="small">Bakım Türü</label>
        <select id="bk-tur" style="width:100%">
          ${Object.keys(BAKIM_FORMU_TURLERI).map(t => `<option value="${t}">${escHtml(BAKIM_FORMU_TURLERI[t].label)}</option>`).join("")}
        </select>
        <label class="small">Ay (opsiyonel)</label>
        <input type="text" id="bk-ay" style="width:100%" placeholder="örn. Kasım 2026">
        <div class="row">
          <button class="btn primary" onclick="saveNewBakimKarti()">Oluştur</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewBakimKarti() {
  const makineId = document.getElementById("bk-makine").value;
  const tur = document.getElementById("bk-tur").value;
  const ay = document.getElementById("bk-ay").value.trim();
  const kart = { id: uid("bk"), makineId, tur, ay, olusturmaTarihi: formatTrTarih(new Date()), imzaOgretmeni: "", durumlar: {}, tarihler: {}, aciklama: "" };
  S.bakimKartlari.push(kart);
  activeBakimKartId = kart.id;
  save(); closeModal(); renderMain();
}
function deleteBakimKarti(id) {
  if (!confirm("Bu bakım kartı silinsin mi? Bu işlem geri alınamaz.")) return;
  S.bakimKartlari = S.bakimKartlari.filter(x => x.id !== id);
  if (activeBakimKartId === id) activeBakimKartId = null;
  save(); renderMain();
}
function selectBakimKarti(id) { activeBakimKartId = id; renderMain(); }
function closeBakimKarti() { activeBakimKartId = null; renderMain(); }
function bakimKartiYeniDonemBaslat(id) {
  const kart = bakimKartiById(id);
  if (!kart) return;
  if (!confirm("Bu kart olduğu gibi arşivde kalacak (Bakım Yapılan Tezgahlar sekmesinden her zaman erişebilirsiniz) ve aynı makine/tür için boş, temiz yeni bir kart açılıp hemen gösterilecek. Devam edilsin mi?")) return;
  const yeni = { id: uid("bk"), makineId: kart.makineId, tur: kart.tur, ay: "", olusturmaTarihi: formatTrTarih(new Date()), imzaOgretmeni: kart.imzaOgretmeni, durumlar: {}, tarihler: {}, aciklama: "" };
  S.bakimKartlari.push(yeni);
  // Eskiden burada activeBakimKartId=null yapılıp listeye dönülüyordu — ama
  // bu, "Yeni Sayfa Aç" denen butonun kendi sözünü tutmuyordu (kullanıcı
  // "açılacak" ifadesini okuyup yeni boş kartı doğrudan görmeyi bekliyor,
  // ama ekranda listeye düşüyordu). "Yeni Bakım Kartı Oluştur" modalındaki
  // saveNewBakimKarti ile TUTARLI olacak şekilde yeni kart doğrudan açılır.
  activeBakimKartId = yeni.id;
  save(); renderMain();
}
function bakimKartiTarihleriOtomaticDoldur(id) {
  const kart = bakimKartiById(id);
  if (!kart) return;
  const tanim = BAKIM_FORMU_TURLERI[kart.tur];
  if (!tanim || tanim.kolonlar.length !== 5) { alert("Tarihlerin otomatik doldurulması sadece 5 haftalık dönüşümlü (Günlük/Haftalık) formlar için uygundur."); return; }
  const t = S.akademikTakvim;
  if (!t || !Array.isArray(t.haftalar) || !t.haftalar.length) { alert("Önce Ayarlar > Akademik Takvim'de haftalık takvimi oluşturun."); return; }
  if (!kart.ay.trim()) { alert('Önce "Ay" alanını "Kasım 2026" gibi doldurun — tarihler o aya denk gelen haftalardan alınır.'); return; }
  const parcalar = kart.ay.trim().split(" ");
  const yil = Number(parcalar.pop());
  const ay = parcalar.join(" ");
  if (!ay || !yil || !TR_AYLAR.includes(ay)) { alert('"Ay" alanını "Kasım 2026" formatında girin.'); return; }
  const gunSaat = alanSefiGunlukSaatler();
  const gunGruplari = seflikGunGruplariOlustur(gunSaat);
  if (!gunGruplari.length) { alert('Haftalık şeflik gününüz bulunamadı. Ders Programı\'ndan "Planlama Bakım Onarım (Alan Şefi)" dersine gün atayın ya da Şeflik Aylık Raporu\'ndaki "Haftalık Saat Ayarı" kartından elle girin.'); return; }
  const sonGunIndex = gunGruplari[gunGruplari.length - 1].gunIndexleri.slice(-1)[0];
  const ilgiliHaftalar = t.haftalar.filter(h => {
    if (!h.pazartesi || h.tatilMi) return false;
    const d = parseTrTarih(h.pazartesi);
    return d && TR_AYLAR[d.getMonth()] === ay && d.getFullYear() === yil;
  });
  if (!ilgiliHaftalar.length) { alert(`Akademik Takvim'de "${ay} ${yil}" ayına denk gelen (tatil olmayan) bir hafta bulunamadı.`); return; }
  let dolan = 0;
  tanim.kolonlar.forEach((_, ki) => {
    const h = ilgiliHaftalar[ki];
    if (!h) return;
    const pzt = parseTrTarih(h.pazartesi);
    const d = new Date(pzt);
    d.setDate(d.getDate() + sonGunIndex);
    kart.tarihler[ki] = formatTrTarih(d);
    dolan++;
  });
  save(); renderMain();
  alert(`${dolan} hafta için tarih, Ders Programı'ndaki şeflik gününüze göre dolduruldu.${ilgiliHaftalar.length < tanim.kolonlar.length ? " Not: bu ay için takvimde sadece " + ilgiliHaftalar.length + " hafta bulundu, kalan kolonları elle doldurabilirsiniz." : ""}`);
}
function bakimKartiDurumIlerlet(kartId, maddeIndex, kolonIndex) {
  const kart = bakimKartiById(kartId);
  if (!kart) return;
  const tanim = BAKIM_FORMU_TURLERI[kart.tur];
  if (!tanim) return;
  const sira = ["", ...tanim.durumSecenekleri.map(d => d.kod)];
  const key = maddeIndex + "_" + kolonIndex;
  const mevcut = kart.durumlar[key] || "";
  const yeni = sira[(sira.indexOf(mevcut) + 1) % sira.length];
  if (yeni === "") delete kart.durumlar[key];
  else kart.durumlar[key] = yeni;
  save(); renderMain();
}
function updateBakimKartiTarih(kartId, kolonIndex, value) {
  const kart = bakimKartiById(kartId);
  if (!kart) return;
  kart.tarihler[kolonIndex] = value;
  save();
}
function updateBakimKartiAciklama(kartId, value) {
  const kart = bakimKartiById(kartId);
  if (kart) kart.aciklama = value;
  save();
}
function updateBakimKartiImza(kartId, value) {
  const kart = bakimKartiById(kartId);
  if (kart) kart.imzaOgretmeni = value;
  save(); renderMain();
}
function updateBakimKartiAy(kartId, value) {
  const kart = bakimKartiById(kartId);
  if (kart) kart.ay = value.trim();
  save();
}
function renderBakimKartiDetay(kart) {
  const tanim = BAKIM_FORMU_TURLERI[kart.tur];
  if (!tanim) return `<p class="small">Geçersiz bakım türü.</p>`;
  const makine = makineById(kart.makineId);
  const basliklar = `<tr><th>${escHtml(tanim.kolonBasligi)}</th>${tanim.kolonlar.map(k => `<th>${escHtml(k)}</th>`).join("")}</tr>`;
  const maddeSatirlari = tanim.maddeler.map((madde, mi) => {
    const hucreler = tanim.kolonlar.map((_, ki) => {
      const key = mi + "_" + ki;
      const kod = kart.durumlar[key] || "";
      const secenek = tanim.durumSecenekleri.find(d => d.kod === kod);
      return `<td class="small" style="text-align:center;cursor:pointer;" title="${secenek ? escHtml(secenek.etiket) : "İşaretlenmedi"} — tıklayınca değişir" onclick="bakimKartiDurumIlerlet('${kart.id}',${mi},${ki})">${secenek ? secenek.sembol : "<span style='opacity:.3'>·</span>"}</td>`;
    }).join("");
    return `<tr><td>${escHtml(madde)}</td>${hucreler}</tr>`;
  }).join("");
  const tarihSatiri = `<tr class="no-print"><td class="small" style="font-weight:600;">Tarih</td>${tanim.kolonlar.map((_, ki) => `<td><input type="text" style="width:100%;text-align:center;" placeholder="gg.aa.yyyy" value="${escHtml(kart.tarihler[ki] || '')}" onchange="updateBakimKartiTarih('${kart.id}',${ki},this.value)"></td>`).join("")}</tr>`;
  const tarihSatiriPrint = `<tr class="print-only-row"><td class="small" style="font-weight:600;">Tarih</td>${tanim.kolonlar.map((_, ki) => `<td class="small" style="text-align:center;">${escHtml(kart.tarihler[ki] || '')}</td>`).join("")}</tr>`;
  const legend = tanim.durumSecenekleri.map(d => `<b>${d.sembol}</b>: ${escHtml(d.etiket)}`).join("  ·  ");
  return `
  <div style="margin-bottom:10px;">
    <h2 style="margin:0 0 2px 0;text-align:center;">${escHtml(tanim.baslik)}</h2>
    <p class="small" style="margin:0;text-align:center;">MAKİNE: <b>${escHtml(makine ? makine.ad : "?")}</b>${makine && makine.lab ? " · " + escHtml(makine.lab) : ""}</p>
    <p class="small" style="margin:0;text-align:center;">${escHtml(tanim.not)}</p>
    <p class="small" style="margin:2px 0 0 0;text-align:center;">Kartın Oluşturulma Tarihi: <b>${escHtml(kart.olusturmaTarihi || "—")}</b></p>
    <div class="row no-print" style="margin-top:6px;max-width:420px;align-items:center;">
      <label class="small" style="white-space:nowrap;">Ay:</label>
      <input type="text" style="width:140px;flex:none;" placeholder="Kasım 2026" value="${escHtml(kart.ay)}" onchange="updateBakimKartiAy('${kart.id}',this.value)">
      ${tanim.kolonlar.length === 5 ? `<button class="btn" style="padding:4px 8px;font-size:10.5px;" onclick="bakimKartiTarihleriOtomaticDoldur('${kart.id}')" title="Akademik Takvim + Ders Programı'ndaki şeflik gününüze göre Hafta 1-5 tarihlerini otomatik doldurur">Tarihleri Ders Programından Doldur</button>` : ""}
    </div>
    <p class="small print-only-cell" style="margin:4px 0 0 0;">AY: ${escHtml(kart.ay || '—')}</p>
  </div>
  <table><thead>${basliklar}</thead><tbody>${maddeSatirlari}${tarihSatiri}${tarihSatiriPrint}</tbody></table>
  <p class="small" style="margin-top:8px;">${legend}</p>
  <div style="margin-top:14px;">
    <label class="small" style="font-weight:600;">${escHtml(tanim.aciklamaBasligi)}</label>
    <textarea rows="3" style="width:100%" class="no-print" placeholder="${escHtml(tanim.aciklamaYerTutucu)}" onchange="updateBakimKartiAciklama('${kart.id}',this.value)">${escHtml(kart.aciklama)}</textarea>
    <p class="small print-only-cell" style="white-space:pre-wrap;border:1px solid var(--line);border-radius:6px;padding:8px;min-height:40px;">${escHtml(kart.aciklama || '—')}</p>
  </div>
  <div class="row no-print" style="margin-top:14px;max-width:320px;">
    <label class="small" style="white-space:nowrap;">İmza Atacak Öğretmen:</label>
    <select style="width:100%" onchange="updateBakimKartiImza('${kart.id}',this.value)">${ogretmenSecenekleriHtml(kart.imzaOgretmeni)}</select>
  </div>
  <div class="print-no-break" style="margin-top:18px;text-align:right;">
    <div style="display:inline-block;text-align:center;">
      <div>.../.../20....</div>
      <div style="margin-top:28px;font-weight:600;">${escHtml(kart.imzaOgretmeni || "…………………")}</div>
      <div class="small">İmza</div>
    </div>
  </div>`;
}
function bakimKartiTarihMs(kart) {
  const d = parseTrTarih(kart.olusturmaTarihi);
  return d ? d.getTime() : null;
}
function viewBakimFormuBolumu() {
  const entries = S.bakimKartlari.slice().sort((a, b) => {
    const ta = bakimKartiTarihMs(a), tb = bakimKartiTarihMs(b);
    if (ta !== null && tb !== null) return tb - ta; // en yeni oluşturulan önce
    if (ta !== null) return -1;
    if (tb !== null) return 1;
    return (a.ay || "").localeCompare(b.ay || "", "tr");
  });
  // Sekme her açıldığında/kart silindiğinde otomatik olarak bir kart AÇIK
  // gösterilmez — kapalı/liste hâli varsayılandır, bir kart ancak açıkça
  // "Aç" denince görüntülenir (bkz. Makine Envanteri'ndeki "Detay" deseni).
  if (activeBakimKartId && !entries.some(e => e.id === activeBakimKartId)) activeBakimKartId = null;
  const active = activeBakimKartId ? bakimKartiById(activeBakimKartId) : null;
  const etiketFor = k => {
    const m = makineById(k.makineId);
    const tanim = BAKIM_FORMU_TURLERI[k.tur];
    return (m ? m.ad : "?") + " · " + (tanim ? tanim.label : k.tur) + (k.ay ? " · " + k.ay : "");
  };
  const listSatirlari = entries.map(k => {
    const m = makineById(k.makineId);
    const tanim = BAKIM_FORMU_TURLERI[k.tur];
    const sorun = bakimKartiSorunSayisi(k);
    return `<tr>
      <td>${escHtml(m ? m.ad : "?")}</td>
      <td>${tanim ? escHtml(tanim.label) : escHtml(k.tur)}</td>
      <td>${escHtml(k.ay || "—")}</td>
      <td>${escHtml(k.olusturmaTarihi || "—")}</td>
      <td style="text-align:center;">${sorun ? `<span class="pill warn">${sorun}</span>` : "0"}</td>
      <td><button class="btn" onclick="selectBakimKarti('${k.id}')">Aç</button></td>
    </tr>`;
  }).join("");
  const listHtml = `
    <div class="card no-print">
      <h2>Bakım Kartları</h2>
      ${entries.length ? `<div style="overflow-x:auto;"><table><thead><tr><th>Makine</th><th>Tür</th><th>Ay</th><th>Oluşturulma Tarihi</th><th>Sorunlu Madde</th><th></th></tr></thead><tbody>${listSatirlari}</tbody></table></div>`
        : `<p class="small">Henüz bir bakım kartı oluşturulmadı. "Yeni Bakım Kartı Oluştur" ile başlayın: önce makineyi, sonra bakım türünü (Günlük/Haftalık/6 Aylık) seçin.</p>`}
    </div>`;
  const dosyaAdi = active ? "Bakım Formu - " + etiketFor(active) : "Atölye Bakım Formu";
  return `
  <div class="card no-print">
    <h2>Atölye Bakım Formu</h2>
    <p class="small">Bir makine ve bakım türü seçip yeni bir kart oluşturun; açılan formdaki her maddeyi tıklayarak işaretleyin (sırayla: boş → ${Object.values(BAKIM_FORMU_TURLERI).map(t => t.durumSecenekleri.map(d => d.sembol).join("→")).join(" / ")} → boş), gerekirse açıklama yazın, imza atacak öğretmeni seçin, sonra yazdırın/indirin. İşiniz bitince "Kapat, Listeye Dön" ile kartı kapatıp temiz listeye geri dönebilirsiniz.</p>
    <div class="row" style="margin-top:8px;">
      <button class="btn primary" onclick="addBakimKartiModal()">Yeni Bakım Kartı Oluştur</button>
      ${active ? `<button class="btn" onclick="closeBakimKarti()">◀ Kapat, Listeye Dön</button>` : ""}
      ${active ? `<button class="btn" onclick="bakimKartiYeniDonemBaslat('${active.id}')" title="Bu kart arşivde kalır (Bakım Yapılan Tezgahlar'dan erişilebilir), aynı makine/tür için temiz yeni bir kart açılır">Dönemi Tamamla, Yeni Sayfa Aç</button>` : ""}
      ${active ? `<button class="btn danger" onclick="deleteBakimKarti('${active.id}')">Bu Kartı Sil</button>` : ""}
    </div>
    ${active ? belgeAracCubugu(dosyaAdi) : ""}
  </div>
  ${active ? "" : listHtml}
  ${active ? `<div class="print-area">${belgeYazdirmaBasligi(dosyaAdi)}${renderBakimKartiDetay(active)}</div>` : ""}`;
}

/* ---- Bakım Yapılan Tezgahlar: makine bazlı bakım kartı geçmişi ---- */
let activeBakimGecmisiMakineId = "__ALL__";
function setBakimGecmisiMakine(id) { activeBakimGecmisiMakineId = id; renderMain(); }
function acBakimKartindan(kartId) {
  activeEnvanterTab = "bakim-formu";
  activeBakimKartId = kartId;
  renderMain();
}
function bakimKartiSorunSayisi(kart) {
  return Object.values(kart.durumlar).filter(kod => kod && kod !== "ok").length;
}
function viewBakimGecmisiBolumu() {
  const makineler = S.envanter.makineler.slice().sort((a, b) => (a.lab || "").localeCompare(b.lab || "", "tr") || (a.ad || "").localeCompare(b.ad || "", "tr"));
  if (activeBakimGecmisiMakineId !== "__ALL__" && !makineler.some(m => m.id === activeBakimGecmisiMakineId)) activeBakimGecmisiMakineId = "__ALL__";
  const kartlarByMakine = id => S.bakimKartlari.filter(k => k.makineId === id);

  if (activeBakimGecmisiMakineId === "__ALL__") {
    const rows = makineler.map(m => {
      const kartlar = kartlarByMakine(m.id);
      const sonKart = kartlar.filter(k => bakimKartiTarihMs(k) !== null).sort((a, b) => bakimKartiTarihMs(b) - bakimKartiTarihMs(a))[0];
      const sonTarih = sonKart ? sonKart.olusturmaTarihi : null;
      const sorunluKartSayisi = kartlar.filter(k => bakimKartiSorunSayisi(k) > 0).length;
      return `<tr>
        <td>${escHtml(m.ad)}</td>
        <td>${escHtml(m.lab || "—")}</td>
        <td style="text-align:center;">${kartlar.length}</td>
        <td style="text-align:center;">${sonTarih || "—"}</td>
        <td style="text-align:center;">${sorunluKartSayisi ? `<span class="pill warn">${sorunluKartSayisi}</span>` : "0"}</td>
        <td class="no-print"><button class="btn" onclick="setBakimGecmisiMakine('${m.id}')">Bakım Kayıtlarını Gör</button></td>
      </tr>`;
    }).join("");
    const dosyaAdi = "Bakım Yapılan Tezgahlar";
    return `
    <div class="card no-print">
      <h2>Bakım Yapılan Tezgahlar</h2>
      <p class="small">Her makine için oluşturulmuş bakım kartlarının sayısını, son bakım tarihini ve sorun tespit edilen kart sayısını buradan görebilirsiniz. Detay için bir makineye tıklayın.</p>
      ${belgeAracCubugu(dosyaAdi)}
    </div>
    <div class="print-area">
      ${belgeYazdirmaBasligi(dosyaAdi)}
      <div class="card">
        <div style="overflow-x:auto;">
        <table><thead><tr><th>Makine</th><th>Laboratuvar/Atölye</th><th>Bakım Kartı Sayısı</th><th>Son Bakım Tarihi</th><th>Sorunlu Kart</th><th class="no-print"></th></tr></thead>
        <tbody>${rows || `<tr><td colspan="6" class="small">Henüz makine eklenmedi.</td></tr>`}</tbody></table>
        </div>
      </div>
    </div>`;
  }

  const m = makineById(activeBakimGecmisiMakineId);
  const kartlar = kartlarByMakine(m.id).slice().sort((a, b) => (bakimKartiTarihMs(a) || 0) - (bakimKartiTarihMs(b) || 0));
  const rows = kartlar.map(k => {
    const tanim = BAKIM_FORMU_TURLERI[k.tur];
    const sorun = bakimKartiSorunSayisi(k);
    return `<tr>
      <td>${tanim ? escHtml(tanim.label) : escHtml(k.tur)}</td>
      <td>${escHtml(k.ay || "—")}</td>
      <td>${escHtml(k.olusturmaTarihi || "—")}</td>
      <td>${escHtml(k.imzaOgretmeni || "—")}</td>
      <td style="text-align:center;">${sorun ? `<span class="pill warn">${sorun}</span>` : "0"}</td>
      <td class="no-print"><button class="btn" onclick="acBakimKartindan('${k.id}')">Kartı Aç</button></td>
    </tr>`;
  }).join("");
  const dosyaAdi = "Bakım Yapılan Tezgahlar - " + m.ad;
  return `
  <div class="card no-print">
    <div class="row" style="justify-content:space-between;align-items:center;">
      <h2 style="margin:0;">Bakım Yapılan Tezgahlar — ${escHtml(m.ad)}</h2>
      <button class="btn" onclick="setBakimGecmisiMakine('__ALL__')">◀ Tezgah Listesine Dön</button>
    </div>
    <p class="small">${escHtml(m.lab || "")}</p>
    ${belgeAracCubugu(dosyaAdi)}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    <div class="card">
      <p class="small print-only" style="margin-top:0;">${escHtml(m.lab || "")}</p>
      <div style="overflow-x:auto;">
      <table><thead><tr><th>Bakım Türü</th><th>Ay</th><th>Oluşturulma Tarihi</th><th>İmza Atacak Öğretmen</th><th>Sorunlu Madde</th><th class="no-print"></th></tr></thead>
      <tbody>${rows || `<tr><td colspan="6" class="small">Bu makine için henüz bakım kartı oluşturulmadı.</td></tr>`}</tbody></table>
      </div>
    </div>
  </div>`;
}

function makineById(id) { return S.envanter.makineler.find(x => x.id === id); }
function durumTespitById(id) { return S.durumTespitFormlari.find(x => x.id === id); }

function readMakineForm() {
  return {
    lab: document.getElementById("mk-lab").value.trim(),
    ad: document.getElementById("mk-ad").value.trim(),
    marka: document.getElementById("mk-marka").value.trim(),
    model: document.getElementById("mk-model").value.trim(),
    seriNo: document.getElementById("mk-serino").value.trim(),
    durum: document.getElementById("mk-durum").value.trim(),
    satinAlmaTarihi: document.getElementById("mk-satinalma").value.trim(),
    tedarikci: document.getElementById("mk-tedarikci").value.trim(),
    garantiSuresi: document.getElementById("mk-garanti").value.trim(),
    motorGucu: document.getElementById("mk-motorgucu").value.trim(),
    calismaGerilimi: document.getElementById("mk-gerilim").value.trim(),
    agirlik: document.getElementById("mk-agirlik").value.trim(),
    sorumluPersonel: document.getElementById("mk-sorumlu").value.trim(),
    notlar: document.getElementById("mk-notlar").value.trim()
  };
}
function odaSecenekleriHtml(seciliAd) {
  const adlar = S.rooms.map(r => r.name).filter(Boolean);
  const liste = (seciliAd && !adlar.includes(seciliAd)) ? [seciliAd, ...adlar] : adlar;
  return `<option value="">— seçin —</option>${liste.map(ad => `<option value="${escHtml(ad)}" ${seciliAd === ad ? "selected" : ""}>${escHtml(ad)}</option>`).join("")}`;
}
function ogretmenSecenekleriHtml(seciliAd) {
  const adlar = S.teachers.map(t => t.name).filter(Boolean);
  const liste = (seciliAd && !adlar.includes(seciliAd)) ? [seciliAd, ...adlar] : adlar;
  return `<option value="">— seçin —</option>${liste.map(ad => `<option value="${escHtml(ad)}" ${seciliAd === ad ? "selected" : ""}>${escHtml(ad)}</option>`).join("")}`;
}
function makineFormAlanlari(m) {
  const v = f => escHtml(m ? m[f] || "" : "");
  return `
    <label class="small">Laboratuvar / Atölye</label><select id="mk-lab" style="width:100%">${odaSecenekleriHtml(m ? m.lab : "")}</select>
    <label class="small">Makine Adı</label><input type="text" id="mk-ad" value="${v('ad')}" style="width:100%">
    <label class="small">Marka</label><input type="text" id="mk-marka" value="${v('marka')}" style="width:100%">
    <label class="small">Model</label><input type="text" id="mk-model" value="${v('model')}" style="width:100%">
    <label class="small">Seri No</label><input type="text" id="mk-serino" value="${v('seriNo')}" style="width:100%">
    <label class="small">Durum</label><input type="text" id="mk-durum" value="${v('durum')}" placeholder="Çalışıyor / Arızalı" style="width:100%">
    <label class="small">Satın Alma Tarihi</label><input type="text" id="mk-satinalma" value="${v('satinAlmaTarihi')}" style="width:100%">
    <label class="small">Tedarikçi Firma</label><input type="text" id="mk-tedarikci" value="${v('tedarikci')}" style="width:100%">
    <label class="small">Garanti Süresi</label><input type="text" id="mk-garanti" value="${v('garantiSuresi')}" style="width:100%">
    <label class="small">Motor Gücü</label><input type="text" id="mk-motorgucu" value="${v('motorGucu')}" style="width:100%">
    <label class="small">Çalışma Gerilimi</label><input type="text" id="mk-gerilim" value="${v('calismaGerilimi')}" style="width:100%">
    <label class="small">Ağırlık</label><input type="text" id="mk-agirlik" value="${v('agirlik')}" style="width:100%">
    <label class="small">Sorumlu Personel</label><select id="mk-sorumlu" style="width:100%">${ogretmenSecenekleriHtml(m ? m.sorumluPersonel : "")}</select>
    <label class="small">Özel Notlar</label><textarea id="mk-notlar" rows="3" style="width:100%">${v('notlar')}</textarea>`;
}
function addMakine() {
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:460px;">
        <h3>Yeni Makine Ekle</h3>
        ${makineFormAlanlari(null)}
        <div class="row">
          <button class="btn primary" onclick="saveNewMakine()">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewMakine() {
  const data = readMakineForm();
  if (!data.ad) { alert("Makine adı girin."); return; }
  const m = Object.assign({ id: uid("mk"), arizaKayitlari: [], onarimKayitlari: [], bakimKayitlari: [], yedekParcalar: [],
    talimat: { teknik: "", hazirlik: "", calistirma: "", guvenlik: "", bakim: "", sikSorular: "", acilDurum: "" } }, data);
  S.envanter.makineler.push(m);
  activeMakineId = m.id;
  save(); closeModal(); renderMain();
}
function editMakineGenel(id) {
  const m = makineById(id);
  if (!m) return;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:460px;">
        <h3>Makine Bilgilerini Düzenle</h3>
        ${makineFormAlanlari(m)}
        <div class="row">
          <button class="btn primary" onclick="saveMakineGenel('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveMakineGenel(id) {
  const m = makineById(id);
  if (!m) return;
  const data = readMakineForm();
  if (!data.ad) { alert("Makine adı girin."); return; }
  Object.assign(m, data);
  save(); closeModal(); renderMain();
}
function deleteMakine(id) {
  if (!confirm("Bu makine ve tüm arıza/bakım/talimat kayıtları silinsin mi? Bu işlem geri alınamaz.")) return;
  S.envanter.makineler = S.envanter.makineler.filter(x => x.id !== id);
  const silinenKartIdler = new Set(S.bakimKartlari.filter(k => k.makineId === id).map(k => k.id));
  S.bakimKartlari = S.bakimKartlari.filter(k => k.makineId !== id);
  if (silinenKartIdler.has(activeBakimKartId)) activeBakimKartId = null;
  if (activeMakineId === id) activeMakineId = "__ALL__";
  save(); renderMain();
}
function selectMakine(id) { activeMakineId = id; renderMain(); }
function setEnvanterTab(id) { activeEnvanterTab = id; renderMain(); }
function updateMakineField(id, field, value) {
  const m = makineById(id);
  if (m) m[field] = value;
  save();
}
function updateMakineTalimat(makineId, field, value) {
  const m = makineById(makineId);
  if (m) m.talimat[field] = value;
  save();
}
function makineLogAdd(makineId, listName, blank) {
  const m = makineById(makineId);
  if (!m) return;
  m[listName].push(Object.assign({ id: uid("log") }, blank));
  save(); renderMain();
}
function makineLogUpdate(makineId, listName, id, field, value) {
  const m = makineById(makineId);
  const row = m && m[listName].find(x => x.id === id);
  if (row) row[field] = value;
  save();
}
function makineLogRemove(makineId, listName, id) {
  if (!confirm("Bu kayıt silinsin mi?")) return;
  const m = makineById(makineId);
  if (!m) return;
  m[listName] = m[listName].filter(x => x.id !== id);
  save(); renderMain();
}
function addAriza(makineId) { makineLogAdd(makineId, "arizaKayitlari", { tarih: "", tanim: "", tespitEden: "", aciliyet: "", durum: "" }); }
function addOnarim(makineId) { makineLogAdd(makineId, "onarimKayitlari", { tarih: "", islem: "", degisenParca: "", ucret: "", yapan: "" }); }
function addBakim(makineId) { makineLogAdd(makineId, "bakimKayitlari", { tarih: "", tip: "", islemler: "", sonuc: "", yapan: "" }); }
function addParca(makineId) { makineLogAdd(makineId, "yedekParcalar", { parcaAdi: "", parcaKodu: "", miktar: "", minStok: "", tedarikci: "" }); }
function renderMakineLogTablosu(makineId, listName, columns, rows, title, ekleFn) {
  const body = rows.map(r => `
    <tr>
      ${columns.map(c => `
      <td class="no-print">${c.type === "textarea"
        ? `<textarea rows="2" style="width:100%;" onchange="makineLogUpdate('${makineId}','${listName}','${r.id}','${c.key}',this.value)">${escHtml(r[c.key])}</textarea>`
        : `<input type="text" value="${escHtml(r[c.key])}" style="width:100%" onchange="makineLogUpdate('${makineId}','${listName}','${r.id}','${c.key}',this.value)">`}</td>
      <td class="print-only-cell">${escHtml(r[c.key])}</td>`).join("")}
      <td class="no-print"><button class="btn danger" onclick="makineLogRemove('${makineId}','${listName}','${r.id}')">Sil</button></td>
    </tr>`).join("");
  return `
  <div class="card">
    <h2>${escHtml(title)}</h2>
    <div style="overflow-x:auto;">
    <table><thead><tr>${columns.map(c => `<th>${escHtml(c.label)}</th>`).join("")}<th class="no-print"></th></tr></thead>
    <tbody>${body || `<tr><td colspan="${columns.length + 1}" class="small">Henüz kayıt eklenmedi.</td></tr>`}</tbody></table>
    </div>
    <div class="row no-print"><button class="btn" onclick="${ekleFn}('${makineId}')">Kayıt Ekle</button></div>
  </div>`;
}
function talimatBlok(m, field, label) {
  return `
  <div class="card" style="page-break-inside:avoid;">
    <div class="small no-print" style="font-weight:600;">${escHtml(label)}</div>
    <b class="print-only-inline">${escHtml(label)}</b>
    <textarea class="no-print" rows="5" style="width:100%;margin-top:4px;border:1px solid var(--line);border-radius:4px;padding:6px;resize:vertical;font-family:inherit;font-size:11.5px;" oninput="updateMakineTalimat('${m.id}','${field}',this.value)" onblur="save()">${escHtml(m.talimat[field])}</textarea>
    <div class="print-only" style="margin-top:4px;">${nlToBr(m.talimat[field]) || '<span class="small">—</span>'}</div>
  </div>`;
}
function renderMakineDetay(m) {
  const genel = `
  <div class="card print-no-break">
    <div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:wrap;">
      <table style="flex:1;min-width:260px;">
        <tbody>
          <tr><th style="width:180px;text-align:left;">Laboratuvar/Atölye</th><td>${escHtml(m.lab) || "-"}</td></tr>
          <tr><th style="text-align:left;">Marka</th><td>${escHtml(m.marka) || "-"}</td></tr>
          <tr><th style="text-align:left;">Model</th><td>${escHtml(m.model) || "-"}</td></tr>
          <tr><th style="text-align:left;">Seri No</th><td>${escHtml(m.seriNo) || "-"}</td></tr>
          <tr><th style="text-align:left;">Durum</th><td>${escHtml(m.durum) || "-"}</td></tr>
          <tr><th style="text-align:left;">Satın Alma Tarihi</th><td>${escHtml(m.satinAlmaTarihi) || "-"}</td></tr>
          <tr><th style="text-align:left;">Tedarikçi Firma</th><td>${escHtml(m.tedarikci) || "-"}</td></tr>
          <tr><th style="text-align:left;">Garanti Süresi</th><td>${escHtml(m.garantiSuresi) || "-"}</td></tr>
          <tr><th style="text-align:left;">Motor Gücü</th><td>${escHtml(m.motorGucu) || "-"}</td></tr>
          <tr><th style="text-align:left;">Çalışma Gerilimi</th><td>${escHtml(m.calismaGerilimi) || "-"}</td></tr>
          <tr><th style="text-align:left;">Ağırlık</th><td>${escHtml(m.agirlik) || "-"}</td></tr>
          <tr><th style="text-align:left;">Sorumlu Personel</th><td>${escHtml(m.sorumluPersonel) || "-"}</td></tr>
        </tbody>
      </table>
      <button class="btn no-print" onclick="editMakineGenel('${m.id}')">Bilgileri Düzenle</button>
    </div>
    <div style="margin-top:10px;"><b>Özel Notlar:</b><div>${nlToBr(m.notlar) || '<span class="small">—</span>'}</div></div>
  </div>`;

  const arizaTablo = renderMakineLogTablosu(m.id, "arizaKayitlari",
    [{ key: "tarih", label: "Tarih" }, { key: "tanim", label: "Arıza Tanımı", type: "textarea" }, { key: "tespitEden", label: "Tespit Eden" }, { key: "aciliyet", label: "Aciliyet" }, { key: "durum", label: "Durum" }],
    m.arizaKayitlari, "Arıza Kayıtları", "addAriza");
  const onarimTablo = renderMakineLogTablosu(m.id, "onarimKayitlari",
    [{ key: "tarih", label: "Tarih" }, { key: "islem", label: "Yapılan İşlem", type: "textarea" }, { key: "degisenParca", label: "Değişen Parça" }, { key: "ucret", label: "Ücret" }, { key: "yapan", label: "Yapan" }],
    m.onarimKayitlari, "Onarım ve Değişim Kayıtları", "addOnarim");
  const bakimTablo = renderMakineLogTablosu(m.id, "bakimKayitlari",
    [{ key: "tarih", label: "Tarih" }, { key: "tip", label: "Bakım Tipi" }, { key: "islemler", label: "Yapılan İşlemler", type: "textarea" }, { key: "sonuc", label: "Sonuç" }, { key: "yapan", label: "Yapan" }],
    m.bakimKayitlari, "Periyodik Bakım Kayıtları", "addBakim");
  const bakimFormuNotu = `<p class="small no-print" style="margin:-4px 0 10px 0;">Not: Yukarıdaki serbest "Periyodik Bakım Kayıtları" tablosu ile <b>Atölye Envanter → Bakım Formu</b> sekmesindeki Günlük/Haftalık/6 Aylık bakım kartları birbirinden tamamen bağımsızdır — biri diğerine otomatik kaydolmaz. Bakım kartlarının bu makineye ait geçmişini görmek için <b>Bakım Yapılan Tezgahlar</b> sekmesini kullanın.</p>`;
  const parcaTablo = renderMakineLogTablosu(m.id, "yedekParcalar",
    [{ key: "parcaAdi", label: "Parça Adı" }, { key: "parcaKodu", label: "Parça Kodu" }, { key: "miktar", label: "Miktar" }, { key: "minStok", label: "Min. Stok" }, { key: "tedarikci", label: "Tedarikçi" }],
    m.yedekParcalar, "Yedek Parça Listesi", "addParca");

  const talimatBaslik = `<div class="card no-print" style="text-align:center;"><h2 style="margin:0;">Kullanım Talimatı</h2></div>`;
  const talimatIcerik = [
    ["teknik", "Teknik Bilgiler"], ["hazirlik", "Hazırlık Adımları"], ["calistirma", "Çalıştırma Adımları"],
    ["guvenlik", "Güvenlik Uyarıları"], ["bakim", "Bakım ve Temizlik"], ["sikSorular", "Sıkça Karşılaşılan Sorunlar"],
    ["acilDurum", "Acil Durum İletişim Bilgileri"]
  ].map(([field, label]) => talimatBlok(m, field, label)).join("");

  return genel + arizaTablo + onarimTablo + bakimTablo + bakimFormuNotu + parcaTablo + talimatBaslik + talimatIcerik;
}
function renderMakineOzetTablosu(list) {
  const rows = list.map((m, i) => `
    <tr>
      <td>${i + 1}</td>
      <td class="no-print"><select style="width:100%" onchange="updateMakineField('${m.id}','lab',this.value)">${odaSecenekleriHtml(m.lab)}</select></td>
      <td class="print-only-cell">${escHtml(m.lab)}</td>
      <td class="no-print"><input type="text" value="${escHtml(m.ad)}" style="width:100%" onchange="updateMakineField('${m.id}','ad',this.value)"></td>
      <td class="print-only-cell">${escHtml(m.ad)}</td>
      <td class="no-print"><input type="text" value="${escHtml(m.marka)}" style="width:100%" onchange="updateMakineField('${m.id}','marka',this.value)"></td>
      <td class="print-only-cell">${escHtml(m.marka)}</td>
      <td class="no-print"><input type="text" value="${escHtml(m.model)}" style="width:100%" onchange="updateMakineField('${m.id}','model',this.value)"></td>
      <td class="print-only-cell">${escHtml(m.model)}</td>
      <td class="no-print"><input type="text" value="${escHtml(m.seriNo)}" style="width:100%" onchange="updateMakineField('${m.id}','seriNo',this.value)"></td>
      <td class="print-only-cell">${escHtml(m.seriNo)}</td>
      <td class="no-print"><input type="text" value="${escHtml(m.durum)}" style="width:100%" onchange="updateMakineField('${m.id}','durum',this.value)"></td>
      <td class="print-only-cell">${escHtml(m.durum)}</td>
      <td class="no-print"><input type="text" value="${escHtml(m.notlar)}" style="width:100%" onchange="updateMakineField('${m.id}','notlar',this.value)"></td>
      <td class="print-only-cell">${escHtml(m.notlar)}</td>
      <td class="no-print"><button class="btn" onclick="selectMakine('${m.id}')">Detay</button> <button class="btn danger" onclick="deleteMakine('${m.id}')">Sil</button></td>
    </tr>`).join("");
  const arizali = list.filter(m => /ar[ıi]z/i.test(m.durum || "")).length;
  return `
  <div class="card">
    <h2>Tüm Makine Listesi</h2>
    <div style="overflow-x:auto;">
    <table><thead><tr><th>S.N</th><th>Laboratuvar/Atölye</th><th>Makine Adı</th><th>Marka</th><th>Model</th><th>Seri No</th><th>Durum</th><th>Notlar</th><th class="no-print"></th></tr></thead>
    <tbody>${rows || `<tr><td colspan="9" class="small">Henüz makine eklenmedi.</td></tr>`}</tbody></table>
    </div>
    <div style="margin-top:12px;">
      <div style="font-weight:700;">ÖZET</div>
      <div>Toplam Makine: ${list.length}</div>
      <div>Çalışan: ${list.length - arizali}</div>
      <div>Arızalı: ${arizali}</div>
    </div>
  </div>`;
}
function importEnvanterFromExcel() {
  const belge = belgeAraci();
  if (!belge) { alert("Excel yükleme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  belge.openXlsxDialog().then(filePath => {
    if (!filePath) return;
    belge.importEnvanterXlsx(filePath).then(result => {
      const makineler = result.makineler || [];
      if (!makineler.length) { alert("Bu dosyada tanıdığım bir makine envanteri tablosu bulunamadı."); return; }
      let eklenen = 0, guncellenen = 0;
      makineler.forEach(data => {
        const existing = S.envanter.makineler.find(x => x.ad.toLowerCase() === data.ad.toLowerCase() && (x.lab || "").toLowerCase() === (data.lab || "").toLowerCase());
        if (existing) { Object.assign(existing, data); guncellenen++; }
        else {
          S.envanter.makineler.push(Object.assign({ id: uid("mk"), arizaKayitlari: [], onarimKayitlari: [], bakimKayitlari: [], yedekParcalar: [],
            talimat: { teknik: "", hazirlik: "", calistirma: "", guvenlik: "", bakim: "", sikSorular: "", acilDurum: "" } }, data));
          eklenen++;
        }
      });
      save(); renderMain();
      alert("Yüklendi: " + eklenen + " yeni makine, " + guncellenen + " güncellenen makine.");
    }).catch(e => alert("Yükleme hatası: " + e.message));
  });
}
function viewMakinelerBolumu() {
  const list = S.envanter.makineler.slice().sort((a, b) => (a.lab || "").localeCompare(b.lab || "", "tr") || (a.ad || "").localeCompare(b.ad || "", "tr"));
  if (activeMakineId !== "__ALL__" && list.length && !list.some(m => m.id === activeMakineId)) activeMakineId = "__ALL__";
  if (!list.length) activeMakineId = "__ALL__";
  const active = activeMakineId === "__ALL__" ? null : makineById(activeMakineId);

  const makineSecenekleri = [{ value: "__ALL__", label: "📋 Tüm Liste" }].concat(list.map(m => ({ value: m.id, label: m.ad })));
  const listHtml = list.length === 0 ? "" : `
    <div class="card no-print">
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("makine", makineSecenekleri, activeMakineId, "selectMakine('{v}')")}
      </div>
    </div>`;

  const dosyaAdi = active ? active.ad : "Makine Envanteri";
  const content = active ? renderMakineDetay(active) : renderMakineOzetTablosu(list);

  return `
  <div class="card no-print">
    <h2>Makine Envanteri</h2>
    <p class="small">Atölye/laboratuvar makinelerinizi burada tutun — genel bilgiler, arıza/onarım/bakım kayıtları, yedek parça listesi ve kullanım talimatı. Elle ekleyebilir ya da mevcut Excel envanter listenizi yükleyebilirsiniz.</p>
    <div class="row">
      <button class="btn primary" onclick="addMakine()">Makine Ekle</button>
      <button class="btn" onclick="importEnvanterFromExcel()">Excel Yükle</button>
      ${active ? `<button class="btn" onclick="selectMakine('__ALL__')">◀ Listeye Dön</button>` : ""}
      ${active ? `<button class="btn danger" onclick="deleteMakine('${active.id}')">Bu Makineyi Sil</button>` : ""}
    </div>
    ${belgeAracCubugu(dosyaAdi)}
  </div>
  ${listHtml}
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    ${content}
  </div>`;
}

const DURUM_TESPIT_KONTROL_ALANLARI = [
  ["talimat", "Kullanma Talimatı Mevcut mu?"], ["stop", "Acil STOP Butonu Çalışıyor mu?"],
  ["siperlik", "Koruyucu Siperlikleri Takılı mı?"], ["topraklama", "Topraklama Bağlantısı Var mı?"],
  ["kablo", "Elektrik Kabloları Sağlam mı?"], ["temizlik", "Makine Temizliği Uygun mu?"], ["bakim", "Genel Bakım Yapıldı mı?"]
];
function addDurumTespit() {
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>Yeni Durum Tespit Formu</h3>
        <label class="small">Atölye / Laboratuvar</label><select id="dt-atolye" style="width:100%">${odaSecenekleriHtml("")}</select>
        <label class="small">Tarih</label><input type="text" id="dt-tarih" style="width:100%">
        <label class="small">Atölye/Lab. Şefi</label><input type="text" id="dt-atolyesefi" style="width:100%">
        <label class="small">Okul Müdürü</label><input type="text" id="dt-okulmuduru" style="width:100%">
        <label class="small">Alan Şefi</label><input type="text" id="dt-alansefi" value="${escHtml(S.kurumBilgileri.alanSefiAdi)}" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="saveNewDurumTespit()">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewDurumTespit() {
  const atolye = document.getElementById("dt-atolye").value.trim();
  if (!atolye) { alert("Atölye/Laboratuvar adı girin."); return; }
  const f = {
    id: uid("dtf"), atolye,
    tarih: document.getElementById("dt-tarih").value.trim(),
    atolyeSefi: document.getElementById("dt-atolyesefi").value.trim(),
    okulMuduru: document.getElementById("dt-okulmuduru").value.trim(),
    alanSefi: document.getElementById("dt-alansefi").value.trim(),
    satirlar: [], aciklamaGorus: ""
  };
  S.durumTespitFormlari.push(f);
  activeDurumTespitId = f.id;
  save(); closeModal(); renderMain();
}
function editDurumTespitMeta(id) {
  const f = durumTespitById(id);
  if (!f) return;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>Form Bilgilerini Düzenle</h3>
        <label class="small">Atölye / Laboratuvar</label><select id="dt-atolye" style="width:100%">${odaSecenekleriHtml(f.atolye)}</select>
        <label class="small">Tarih</label><input type="text" id="dt-tarih" value="${escHtml(f.tarih)}" style="width:100%">
        <label class="small">Atölye/Lab. Şefi</label><input type="text" id="dt-atolyesefi" value="${escHtml(f.atolyeSefi)}" style="width:100%">
        <label class="small">Okul Müdürü</label><input type="text" id="dt-okulmuduru" value="${escHtml(f.okulMuduru)}" style="width:100%">
        <label class="small">Alan Şefi</label><input type="text" id="dt-alansefi" value="${escHtml(f.alanSefi)}" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="saveDurumTespitMeta('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveDurumTespitMeta(id) {
  const f = durumTespitById(id);
  if (!f) return;
  const atolye = document.getElementById("dt-atolye").value.trim();
  if (!atolye) { alert("Atölye/Laboratuvar adı girin."); return; }
  f.atolye = atolye;
  f.tarih = document.getElementById("dt-tarih").value.trim();
  f.atolyeSefi = document.getElementById("dt-atolyesefi").value.trim();
  f.okulMuduru = document.getElementById("dt-okulmuduru").value.trim();
  f.alanSefi = document.getElementById("dt-alansefi").value.trim();
  save(); closeModal(); renderMain();
}
function deleteDurumTespit(id) {
  if (!confirm("Bu durum tespit formu silinsin mi? Bu işlem geri alınamaz.")) return;
  S.durumTespitFormlari = S.durumTespitFormlari.filter(x => x.id !== id);
  if (activeDurumTespitId === id) activeDurumTespitId = null;
  save(); renderMain();
}
function selectDurumTespit(id) { activeDurumTespitId = id; renderMain(); }
function addDurumSatir(formId, makineId) {
  const f = durumTespitById(formId);
  if (!f) return;
  const m = makineId ? makineById(makineId) : null;
  f.satirlar.push({
    id: uid("dtr"),
    makineAdi: m ? m.ad : "", marka: m ? m.marka : "", model: m ? m.model : "", seriNo: m ? m.seriNo : "",
    talimat: "", stop: "", siperlik: "", topraklama: "", kablo: "", temizlik: "", bakim: "",
    genelDurum: "", notlar: ""
  });
  save(); renderMain();
}
function updateDurumSatir(formId, id, field, value) {
  const f = durumTespitById(formId);
  const r = f && f.satirlar.find(x => x.id === id);
  if (r) r[field] = value;
  save();
}
function removeDurumSatir(formId, id) {
  if (!confirm("Bu satır silinsin mi?")) return;
  const f = durumTespitById(formId);
  if (!f) return;
  f.satirlar = f.satirlar.filter(x => x.id !== id);
  save(); renderMain();
}
function updateDurumTespitAciklama(formId, value) {
  const f = durumTespitById(formId);
  if (f) f.aciklamaGorus = value;
  save();
}
function renderDurumTespitDetay(f) {
  const kontrolAlanlari = DURUM_TESPIT_KONTROL_ALANLARI;
  const rows = f.satirlar.map((r, i) => `
    <tr>
      <td>${i + 1}</td>
      <td class="no-print"><input type="text" value="${escHtml(r.makineAdi)}" style="width:120px" onchange="updateDurumSatir('${f.id}','${r.id}','makineAdi',this.value)"></td>
      <td class="print-only-cell">${escHtml(r.makineAdi)}</td>
      <td class="no-print"><input type="text" value="${escHtml(r.marka)}" style="width:90px" onchange="updateDurumSatir('${f.id}','${r.id}','marka',this.value)"></td>
      <td class="print-only-cell">${escHtml(r.marka)}</td>
      <td class="no-print"><input type="text" value="${escHtml(r.model)}" style="width:80px" onchange="updateDurumSatir('${f.id}','${r.id}','model',this.value)"></td>
      <td class="print-only-cell">${escHtml(r.model)}</td>
      <td class="no-print"><input type="text" value="${escHtml(r.seriNo)}" style="width:80px" onchange="updateDurumSatir('${f.id}','${r.id}','seriNo',this.value)"></td>
      <td class="print-only-cell">${escHtml(r.seriNo)}</td>
      ${kontrolAlanlari.map(([key]) => `
      <td class="no-print"><input type="text" value="${escHtml(r[key])}" placeholder="Evet/Hayır" style="width:70px" onchange="updateDurumSatir('${f.id}','${r.id}','${key}',this.value)"></td>
      <td class="print-only-cell">${escHtml(r[key])}</td>`).join("")}
      <td class="no-print"><input type="text" value="${escHtml(r.genelDurum)}" placeholder="İyi/Orta/Kötü" style="width:70px" onchange="updateDurumSatir('${f.id}','${r.id}','genelDurum',this.value)"></td>
      <td class="print-only-cell">${escHtml(r.genelDurum)}</td>
      <td class="no-print"><input type="text" value="${escHtml(r.notlar)}" style="width:120px" onchange="updateDurumSatir('${f.id}','${r.id}','notlar',this.value)"></td>
      <td class="print-only-cell">${escHtml(r.notlar)}</td>
      <td class="no-print"><button class="btn danger" onclick="removeDurumSatir('${f.id}','${r.id}')">Sil</button></td>
    </tr>`).join("");

  const toplam = f.satirlar.length;
  const eksik = f.satirlar.filter(r => /ariz|eksik|k[öo]t[üu]|hay[iı]r|yok/i.test(r.genelDurum || "")).length;
  const makineOptions = S.envanter.makineler.map(m => `<option value="${m.id}">${escHtml(m.ad)}</option>`).join("");

  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Atölye/Lab:</b> ${escHtml(f.atolye)}</span>
      <span><b>Tarih:</b> ${escHtml(f.tarih || '-')}</span>
      <span><b>Atölye/Lab. Şefi:</b> ${escHtml(f.atolyeSefi || '-')}</span>
      <span><b>Okul Müdürü:</b> ${escHtml(f.okulMuduru || '-')}</span>
      <span><b>Alan Şefi:</b> ${escHtml(f.alanSefi || '-')}</span>
      <button class="btn" onclick="editDurumTespitMeta('${f.id}')">Bilgileri Düzenle</button>
    </div>
  </div>
  <div class="print-only" style="margin-bottom:10px;">
    <b>${escHtml(f.atolye)}</b> · Tarih: ${escHtml(f.tarih || '-')} · Atölye/Lab. Şefi: ${escHtml(f.atolyeSefi || '-')} ·
    Okul Müdürü: ${escHtml(f.okulMuduru || '-')} · Alan Şefi: ${escHtml(f.alanSefi || '-')}
  </div>
  <div class="card">
    <p class="small">VAR / YOK — EVET / HAYIR — TAMAM / EKSİK şeklinde doldurunuz. Eksiklik veya arıza varsa NOTLAR sütununa açıklama yazınız.</p>
    <div style="overflow-x:auto;">
    <table class="durum-tespit-tablo">
    <colgroup>
      <col style="width:3%"><col style="width:11%"><col style="width:8%"><col style="width:8%"><col style="width:8%">
      ${kontrolAlanlari.map(() => `<col style="width:6%">`).join("")}
      <col style="width:7%"><col style="width:13%">
    </colgroup>
    <thead><tr>
      <th>S.N</th><th>Makine Adı</th><th>Marka</th><th>Model</th><th>Seri No</th>
      ${kontrolAlanlari.map(([, label]) => `<th>${escHtml(label)}</th>`).join("")}
      <th>Genel Durum</th><th>Notlar/Açıklama</th><th class="no-print"></th>
    </tr></thead>
    <tbody>${rows || `<tr><td colspan="15" class="small">Henüz satır eklenmedi.</td></tr>`}</tbody></table>
    </div>
    <div class="row no-print" style="align-items:center;">
      <select onchange="if(this.value){addDurumSatir('${f.id}', this.value); this.value='';}">
        <option value="">Makineden Satır Ekle...</option>
        ${makineOptions}
      </select>
      <button class="btn" onclick="addDurumSatir('${f.id}')">Boş Satır Ekle</button>
    </div>
    <div class="small" style="margin-top:8px;">Toplam Makine Sayısı: ${toplam} &nbsp;·&nbsp; Eksiklik/Arıza Tespit Edilen Makine Sayısı: ${eksik}</div>
  </div>
  <div class="card print-no-break">
    <h2 class="no-print">Açıklama ve Görüş</h2>
    <b class="print-only-inline">Açıklama ve Görüş</b>
    <textarea class="no-print" rows="4" style="width:100%;margin-top:6px;border:1px solid var(--line);border-radius:4px;padding:6px;resize:vertical;font-family:inherit;font-size:11.5px;" oninput="updateDurumTespitAciklama('${f.id}',this.value)" onblur="save()">${escHtml(f.aciklamaGorus)}</textarea>
    <div class="print-only" style="margin-top:4px;">${nlToBr(f.aciklamaGorus) || '<span class="small">—</span>'}</div>
  </div>
  <div class="card print-no-break" style="text-align:right;">
    <div style="font-weight:600;">${escHtml(f.atolyeSefi || '')}</div>
    <div>Laboratuvar Şefi</div>
  </div>`;
}
function viewDurumTespitBolumu() {
  const entries = S.durumTespitFormlari.slice().sort((a, b) => (a.atolye || "").localeCompare(b.atolye || "", "tr"));
  if (entries.length && !entries.some(e => e.id === activeDurumTespitId)) activeDurumTespitId = entries[0].id;
  if (!entries.length) activeDurumTespitId = null;
  const active = durumTespitById(activeDurumTespitId);

  const listHtml = entries.length === 0 ? "" : `
    <div class="card no-print">
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("durum-tespit", entries.map(e => ({ value: e.id, label: e.atolye + (e.tarih ? " · " + e.tarih : "") })), activeDurumTespitId, "selectDurumTespit('{v}')")}
      </div>
    </div>`;

  const dosyaAdi = active ? "Durum Tespit Formu - " + active.atolye : "Makine Durum Tespit Formu";
  const content = active ? renderDurumTespitDetay(active) : `<div class="card small" style="text-align:center;padding:30px 20px;">Henüz bir durum tespit formu eklenmedi. "Yeni Form Ekle" ile atölye/laboratuvar bazında makine durum tespit ve eksiklik belirleme formu oluşturabilirsiniz.</div>`;

  return `
  <div class="card no-print">
    <h2>Makine Durum Tespit ve Eksiklik Belirleme Formu</h2>
    <p class="small">Atölye/laboratuvar bazında periyodik makine durum tespit formlarınızı burada tutun.</p>
    <div class="row">
      <button class="btn primary" onclick="addDurumTespit()">Yeni Form Ekle</button>
      ${active ? `<button class="btn danger" onclick="deleteDurumTespit('${active.id}')">Bu Formu Sil</button>` : ""}
    </div>
    ${belgeAracCubugu(dosyaAdi, true)}
  </div>
  ${listHtml}
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    ${content}
  </div>`;
}
function viewAtolyeEnvanter() {
  const tabs = [
    { id: "makineler", label: "Makine Envanteri" },
    { id: "bakim-formu", label: "Bakım Formu" },
    { id: "bakim-gecmisi", label: "Bakım Yapılan Tezgahlar" },
    { id: "durum-tespit", label: "Durum Tespit Formları" }
  ];
  const tabBar = `<div class="row no-print" style="flex-wrap:wrap;">${tabs.map(t => `<button class="btn ${t.id === activeEnvanterTab ? 'primary' : ''}" onclick="setEnvanterTab('${t.id}')">${escHtml(t.label)}</button>`).join("")}</div>`;
  const body = activeEnvanterTab === "durum-tespit" ? viewDurumTespitBolumu()
    : activeEnvanterTab === "bakim-formu" ? viewBakimFormuBolumu()
    : activeEnvanterTab === "bakim-gecmisi" ? viewBakimGecmisiBolumu()
    : viewMakinelerBolumu();
  return tabBar + body;
}

/* ---- Performans Kriterleri ---- */
const DERSICI_ETIKETLERI = [
  "Derse gerekli hazırlıkları yaparak gelme",
  "Ders araç ve gereçlerini yanında bulundurma",
  "Ders içi etkinliklere katılım",
  "Sorumluluk almada istekli olma",
  "Verilen görevleri zamanında yapma",
  "Öğretmenlerine karşı davranış ve tutumları",
  "Arkadaşlarına karşı davranış ve tutumlar",
  "Ders giriş çıkış saatlerine özen gösterme"
];
const ODEV_ETIKETLERI = [
  "Ödeve uygun çalışma planı",
  "Farklı kaynaklardan bilgi toplama",
  "Ödevdeki bilgilerin doğruluğu ve özgünlüğü",
  "Ödevi anlaşılır biçimde yazma, yazım ve dilbilgisi kurallarına uyma",
  "Ödevi yeterince materyalle (grafik, fotoğraf, karikatür, sunum) destekleme",
  "Performans çalışmasını sınıfta anlatma",
  "Ödevi zamanında teslim etme",
  "Ders öğretmeni ile işbirliği"
];
let activePerformansTab = "dersici";
let activePerformansId = { dersici: null, odev: null };
let activePerformansSinif = null;
let activePerformansDonem = null;

function jsq(s) { return String(s === null || s === undefined ? "" : s).replace(/\\/g, "\\\\").replace(/'/g, "\\'"); }
function performansEtiketleri(tur) { return tur === "odev" ? ODEV_ETIKETLERI : DERSICI_ETIKETLERI; }
function performansKriterleri(tur) {
  const etiketler = performansEtiketleri(tur);
  const agirliklar = S.performansAgirliklari[tur];
  return etiketler.map((label, i) => [label, agirliklar[i]]);
}
function performansSinifListesi(tur) {
  const gercekSiniflar = S.classes.filter(c => c.grade > 0).map(c => c.name);
  const kayitSiniflari = S.performansKayitlari.filter(x => x.tur === tur).map(x => x.sinif);
  let list = Array.from(new Set(gercekSiniflar.concat(kayitSiniflari))).sort((a, b) => a.localeCompare(b, "tr", { numeric: true }));
  if (dalFiltresi !== "ALL") {
    list = list.filter(s => {
      const dal = dalTanimiForSinifAdi(s);
      return !dal || dal.id === dalFiltresi; // tanımsız/dal-bağımsız: her zaman göster
    });
  }
  return list;
}
function donemEtiketi(d) {
  const s = String(d || "");
  if (/2/.test(s)) return "2. Dönem";
  if (/1/.test(s)) return "1. Dönem";
  return "";
}
function selectPerformansSinif(sinif) {
  activePerformansSinif = sinif;
  activePerformansDonem = null;
  activePerformansId[activePerformansTab] = null;
  renderMain();
}
function selectPerformansDonem(donem) {
  activePerformansDonem = donem;
  activePerformansId[activePerformansTab] = null;
  renderMain();
}
function editPerformansAgirliklari(tur) {
  const etiketler = performansEtiketleri(tur);
  const agirliklar = S.performansAgirliklari[tur];
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:480px;">
        <h3>Kriter Ağırlıklarını Düzenle</h3>
        <p class="small">Her kriterin maksimum puanı burada belirlenir — çizelgede her öğrenciye bu kriterlerin her biri için ayrı ayrı puan girilir, toplam puan bunların toplamıdır (MEB çizelgesindeki gibi). Toplam mutlaka 100 olmalı.</p>
        ${etiketler.map((label, i) => `
          <div class="row" style="align-items:center;gap:8px;margin-top:4px;">
            <label class="small" style="flex:1;">${escHtml(label)}</label>
            <input type="number" min="0" max="100" id="pa-w${i}" value="${agirliklar[i]}" style="width:70px" oninput="performansAgirlikToplamGuncelle()">
          </div>`).join("")}
        <div class="small" id="pa-toplam" style="margin-top:8px;font-weight:600;">Toplam: ${agirliklar.reduce((a, b) => a + b, 0)} / 100</div>
        <div class="row">
          <button class="btn primary" onclick="savePerformansAgirliklari('${tur}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function performansAgirlikToplamGuncelle() {
  let toplam = 0;
  for (let i = 0; i < 8; i++) toplam += Number(document.getElementById("pa-w" + i).value) || 0;
  const el = document.getElementById("pa-toplam");
  el.textContent = "Toplam: " + toplam + " / 100";
  el.style.color = toplam === 100 ? "" : "#B23A3A";
}
function savePerformansAgirliklari(tur) {
  const vals = [];
  let toplam = 0;
  for (let i = 0; i < 8; i++) {
    const v = Math.max(0, Math.round(Number(document.getElementById("pa-w" + i).value) || 0));
    vals.push(v); toplam += v;
  }
  if (toplam !== 100) { alert("Ağırlıkların toplamı 100 olmalı (şu an " + toplam + "). Lütfen düzeltin."); return; }
  S.performansAgirliklari[tur] = vals;
  S.performansKayitlari.filter(k => k.tur === tur).forEach(k => {
    k.ogrenciler.forEach(o => { o.puanlar = o.puanlar.map((v, i) => Math.min(v, vals[i])); });
  });
  save(); closeModal(); renderMain();
}
function kayitById(id) { return S.performansKayitlari.find(x => x.id === id); }
function addPerformansKayit(tur) {
  if (!activePerformansSinif || !activePerformansDonem) { alert("Önce sınıf ve dönem seçin."); return; }
  const cls = S.classes.find(c => c.name === activePerformansSinif);
  const dersler = cls ? assignedCoursesForClass(cls) : [];
  // Bu sınıfa Ders Programı'ndan atanmış ders varsa oradan seçtiriyoruz —
  // yoksa (ör. henüz atama yapılmamış bir sınıf) elle yazmaya düşüyor.
  const dersAlani = dersler.length
    ? `<select id="pf-ders" style="width:100%"><option value="">— seçin —</option>${dersler.map(d => `<option value="${escHtml(d.name)}">${escHtml(d.name)}</option>`).join("")}</select>`
    : `<input type="text" id="pf-ders" placeholder="örn. Temel İmalat İşlemleri" style="width:100%">`;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:380px;">
        <h3>${tur === 'odev' ? 'Yeni Performans Ödevi Dersi' : 'Yeni Ders İçi Performans Dersi'}</h3>
        <p class="small">${escHtml(activePerformansSinif)} · ${escHtml(activePerformansDonem)}</p>
        <input type="hidden" id="pf-tur" value="${tur}">
        <label class="small">Ders</label>${dersAlani}
        <div class="row">
          <button class="btn primary" onclick="saveNewPerformansKayit()">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewPerformansKayit() {
  const ders = document.getElementById("pf-ders").value.trim();
  if (!ders) { alert("Ders adı girin."); return; }
  const tur = document.getElementById("pf-tur").value;
  // Öğrenci Listesi modülünde bu sınıf kayıtlıysa öğrenciler otomatik
  // gelir (bkz. sinavNotlariOlusturVeyaGetir ile aynı desen) — elle tek
  // tek "Öğrenci Ekle" yapmaya gerek kalmaz.
  const ogrenciler = ogrencilerForSinif(activePerformansSinif).map(o => ({
    id: uid("og"), sira: "", okulNo: o.okulNo, ad: (o.ad + " " + o.soyad).trim(), puanlar: new Array(8).fill(0)
  }));
  const k = {
    id: uid("pf"), tur, ders, sinif: activePerformansSinif, donem: activePerformansDonem,
    ogretimYili: S.akademikTakvim ? S.akademikTakvim.ogretimYili : "",
    ogrenciler
  };
  S.performansKayitlari.push(k);
  activePerformansId[tur] = k.id;
  save(); closeModal(); renderMain();
}
function performansSenkronizeEt(kayitId) {
  const k = kayitById(kayitId);
  if (!k) return;
  const mevcut = new Set(k.ogrenciler.filter(o => o.okulNo).map(o => o.okulNo));
  let eklenen = 0;
  ogrencilerForSinif(k.sinif).forEach(o => {
    if (o.okulNo && mevcut.has(o.okulNo)) return;
    k.ogrenciler.push({ id: uid("og"), sira: "", okulNo: o.okulNo, ad: (o.ad + " " + o.soyad).trim(), puanlar: new Array(8).fill(0) });
    if (o.okulNo) mevcut.add(o.okulNo);
    eklenen++;
  });
  save(); renderMain();
  alert(eklenen ? eklenen + " öğrenci Öğrenci Listesi'nden eklendi." : "Eklenecek yeni öğrenci yok — liste zaten güncel.");
}
function dagitPerformansPuan(kayitId, ogrenciId, deger) {
  const k = kayitById(kayitId);
  const o = k && k.ogrenciler.find(x => x.id === ogrenciId);
  if (!o) return;
  const toplam = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));
  const agirliklar = S.performansAgirliklari[k.tur];
  const oranlar = agirliklar.map(w => toplam * w / 100);
  const tabanlar = oranlar.map(v => Math.floor(v));
  let kalan = toplam - tabanlar.reduce((a, b) => a + b, 0);
  const kusuratSirasi = oranlar.map((v, i) => [i, v - Math.floor(v)]).sort((a, b) => b[1] - a[1]);
  const sonuc = tabanlar.slice();
  for (let i = 0; i < kalan; i++) sonuc[kusuratSirasi[i][0]]++;
  o.puanlar = sonuc.map((v, i) => Math.min(v, agirliklar[i]));
  save(); renderMain();
}
function editPerformansKayitMeta(id) {
  const k = kayitById(id);
  if (!k) return;
  const sinifSecenekleri = ogrenciListesiSiniflari();
  const sinifListesiNihai = sinifSecenekleri.includes(k.sinif) ? sinifSecenekleri : [k.sinif].concat(sinifSecenekleri).filter(Boolean);
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>Kayıt Bilgilerini Düzenle</h3>
        <p class="small">Sınıf/dönem yanlış geldiyse (örn. Excel'de yazım hatası varsa) burada düzeltebilirsiniz.</p>
        <label class="small">Ders</label><input type="text" id="pf-ders" value="${escHtml(k.ders)}" style="width:100%">
        <label class="small">Sınıf / Şube</label>
        <select id="pf-sinif" style="width:100%">
          ${sinifListesiNihai.map(s => `<option value="${escHtml(s)}" ${k.sinif === s ? "selected" : ""}>${escHtml(s)}</option>`).join("")}
        </select>
        <label class="small">Dönem</label>
        <select id="pf-donem" style="width:100%">
          <option value="1. Dönem" ${k.donem === '1. Dönem' ? 'selected' : ''}>1. Dönem</option>
          <option value="2. Dönem" ${k.donem === '2. Dönem' ? 'selected' : ''}>2. Dönem</option>
        </select>
        <label class="small">Öğretim Yılı</label><input type="text" id="pf-yil" value="${escHtml(k.ogretimYili || '')}" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="savePerformansKayitMeta('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function savePerformansKayitMeta(id) {
  const k = kayitById(id);
  if (!k) return;
  const ders = document.getElementById("pf-ders").value.trim();
  const sinif = document.getElementById("pf-sinif").value.trim();
  if (!ders || !sinif) { alert("Ders ve sınıf/şube girin."); return; }
  k.ders = ders; k.sinif = sinif;
  k.donem = document.getElementById("pf-donem").value;
  k.ogretimYili = document.getElementById("pf-yil").value.trim();
  if (activePerformansSinif !== sinif || activePerformansDonem !== k.donem) {
    activePerformansSinif = sinif;
    activePerformansDonem = k.donem;
  }
  save(); closeModal(); renderMain();
}
function deletePerformansKayit(id) {
  if (!confirm("Bu performans kaydı ve tüm öğrenci puanları silinsin mi? Bu işlem geri alınamaz.")) return;
  const k = kayitById(id);
  const tur = k ? k.tur : null;
  S.performansKayitlari = S.performansKayitlari.filter(x => x.id !== id);
  if (tur && activePerformansId[tur] === id) activePerformansId[tur] = null;
  save(); renderMain();
}
function selectPerformansKayit(tur, id) { activePerformansId[tur] = id; renderMain(); }
function addOgrenci(kayitId) {
  const k = kayitById(kayitId);
  if (!k) return;
  k.ogrenciler.push({ id: uid("og"), sira: String(k.ogrenciler.length + 1), okulNo: "", ad: "", puanlar: new Array(8).fill(0) });
  save(); renderMain();
}
function updateOgrenci(kayitId, id, field, value) {
  const k = kayitById(kayitId);
  const o = k && k.ogrenciler.find(x => x.id === id);
  if (o) o[field] = value;
  save();
}
function updateOgrenciPuan(kayitId, id, kriterIndex, value) {
  const k = kayitById(kayitId);
  const o = k && k.ogrenciler.find(x => x.id === id);
  if (!o) return;
  const maxV = performansKriterleri(k.tur)[kriterIndex][1];
  o.puanlar[kriterIndex] = Math.max(0, Math.min(maxV, Math.round(Number(value) || 0)));
  save(); renderMain();
}
function removeOgrenci(kayitId, id) {
  if (!confirm("Bu öğrenci satırı silinsin mi?")) return;
  const k = kayitById(kayitId);
  if (!k) return;
  k.ogrenciler = k.ogrenciler.filter(x => x.id !== id);
  save(); renderMain();
}
function importPerformansFromExcel() {
  const belge = belgeAraci();
  if (!belge) { alert("Excel yükleme için bu özellik yüklenemedi — internet bağlantını kontrol et."); return; }
  belge.openXlsxDialog().then(filePath => {
    if (!filePath) return;
    belge.importPerformansXlsx(filePath).then(result => {
      const kayitlar = result.kayitlar || [];
      if (!kayitlar.length) { alert("Bu dosyada tanıdığım bir performans değerlendirme tablosu bulunamadı."); return; }
      let eklenen = 0, guncellenen = 0;
      kayitlar.forEach(data => {
        const donem = donemEtiketi(data.donem) || data.donem;
        const existing = S.performansKayitlari.find(x => x.tur === data.tur && x.ders.toLowerCase() === data.ders.toLowerCase() && x.sinif.toLowerCase() === data.sinif.toLowerCase());
        const ogrenciler = data.ogrenciler.map(o => Object.assign({ id: uid("og") }, o));
        if (existing) {
          existing.donem = donem || existing.donem;
          existing.ogrenciler = ogrenciler;
          guncellenen++;
        } else {
          S.performansKayitlari.push({ id: uid("pf"), tur: data.tur, ders: data.ders, sinif: data.sinif, donem, ogretimYili: S.akademikTakvim ? S.akademikTakvim.ogretimYili : "", ogrenciler });
          eklenen++;
        }
      });
      save(); renderMain();
      alert("Yüklendi: " + eklenen + " yeni kayıt, " + guncellenen + " güncellenen kayıt.\n\nNot: yüklenen sınıf/şube adlarını kontrol edin — kaynak Excel dosyasında bazen elle yazım hatası olabiliyor (örn. \"123/A\" gibi), \"Bilgileri Düzenle\" ile düzeltebilirsiniz.");
    }).catch(e => alert("Yükleme hatası: " + e.message));
  });
}
function renderPerformansKayitDetay(k) {
  const kriterler = performansKriterleri(k.tur);
  // Bir öğrenci başka sınıfa taşındığında (ogrenciSinifiDegistir) bu
  // kayıttaki satırı otomatik silinmiyor/taşınmıyor (not kaybolmasın) —
  // ama departman şefi fark etmeden "eski/yanlış sınıfta" not girmiş gibi
  // durabiliyordu. Artık o öğrenci artık bu sınıfın güncel listesinde
  // yoksa görünür bir uyarı rozeti gösteriliyor.
  const guncelOkulNolari = new Set(ogrencilerForSinif(k.sinif).map(o => o.okulNo).filter(Boolean));
  const rows = k.ogrenciler.map((o, i) => {
    const toplam = o.puanlar.reduce((a, b) => a + b, 0);
    const sinifindanAyrilmis = o.okulNo && !guncelOkulNolari.has(o.okulNo);
    const ayrilmaRozeti = sinifindanAyrilmis ? ` <span class="pill warn no-print" title="Bu öğrenci artık ${escHtml(k.sinif)} güncel listesinde görünmüyor — başka sınıfa taşınmış olabilir">⚠ sınıftan ayrıldı</span>` : "";
    return `
    <tr>
      <td>${i + 1}</td>
      <td class="no-print"><input type="text" value="${escHtml(o.okulNo)}" style="width:70px" onchange="updateOgrenci('${k.id}','${o.id}','okulNo',this.value)"></td>
      <td class="print-only-cell">${escHtml(o.okulNo)}</td>
      <td class="no-print"><input type="text" value="${escHtml(o.ad)}" style="width:160px" onchange="updateOgrenci('${k.id}','${o.id}','ad',this.value)">${ayrilmaRozeti}</td>
      <td class="print-only-cell">${escHtml(o.ad)}</td>
      <td class="no-print"><input type="number" min="0" max="100" placeholder="Toplam gir" style="width:70px;text-align:center;" title="Toplam puanı buraya girin — aşağıdaki kriterlere ağırlıklarına göre otomatik dağıtılır; dağıtımdan sonra istediğiniz kriteri yine de elle değiştirebilirsiniz." onchange="dagitPerformansPuan('${k.id}','${o.id}',this.value); this.value='';"></td>
      ${kriterler.map(([, w], ki) => `<td><input class="no-print" type="number" min="0" max="${w}" value="${o.puanlar[ki]}" style="width:44px;text-align:center;" onchange="updateOgrenciPuan('${k.id}','${o.id}',${ki},this.value)"><span class="print-only-inline">${o.puanlar[ki]}</span></td>`).join("")}
      <td style="font-weight:600;">${toplam}</td>
      <td class="no-print"><button class="btn danger" onclick="removeOgrenci('${k.id}','${o.id}')">Sil</button></td>
    </tr>`;
  }).join("");

  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Ders:</b> ${escHtml(k.ders)}</span>
      <span><b>Sınıf/Şube:</b> ${escHtml(k.sinif)}</span>
      <span><b>Dönem:</b> ${escHtml(k.donem || '-')}</span>
      <span><b>Öğretim Yılı:</b> ${escHtml(k.ogretimYili || '-')}</span>
      <button class="btn" onclick="editPerformansKayitMeta('${k.id}')">Bilgileri Düzenle</button>
    </div>
  </div>
  <div class="print-only" style="margin-bottom:10px;">
    <b>Ders:</b> ${escHtml(k.ders)} · <b>Sınıf/Şube:</b> ${escHtml(k.sinif)} · <b>Dönem:</b> ${escHtml(k.donem || '-')} · <b>Öğretim Yılı:</b> ${escHtml(k.ogretimYili || '-')}
  </div>
  <div class="card">
    <p class="small">Her öğrenci için her kriteri ayrı ayrı puanlayın (her kriterin yanındaki azami puana kadar) — Toplam Puan bunların toplamıdır.</p>
    <div style="overflow-x:auto;">
    <table class="performans-kriter-tablosu"><colgroup>
      <col style="width:4%">
      <col class="no-print"><col class="print-only-cell" style="width:7%">
      <col class="no-print"><col class="print-only-cell" style="width:13%">
      <col class="no-print">
      ${kriterler.map(() => `<col style="width:${(67 / kriterler.length).toFixed(2)}%">`).join("")}
      <col style="width:9%">
      <col class="no-print">
    </colgroup><thead><tr>
      <th>S.N</th><th>Okul No</th><th>Adı ve Soyadı</th>
      <th class="no-print">Toplamdan<br>Dağıt</th>
      ${kriterler.map(([label, w]) => `<th>${escHtml(label)}<br><span class="small">(Max: ${w})</span></th>`).join("")}
      <th>Toplam Puan<br><span class="small">(100)</span></th><th class="no-print"></th>
    </tr></thead>
    <tbody>${rows || `<tr><td colspan="${6 + kriterler.length}" class="small">Bu sınıfta Öğrenci Listesi'nde kayıtlı öğrenci bulunamadı. Önce Öğrenci Listesi modülünden bu sınıfın öğrencilerini ekleyin — sonra "Öğrenci Listesinden Senkronize Et"e basın, ya da "Öğrenci Ekle" ile burada elle de girebilirsiniz.</td></tr>`}</tbody></table>
    </div>
    <div class="row no-print">
      <button class="btn" onclick="performansSenkronizeEt('${k.id}')" title="Öğrenci Listesi'ndeki güncel sınıf listesiyle eşitle">Öğrenci Listesinden Senkronize Et</button>
      <button class="btn" onclick="addOgrenci('${k.id}')">Öğrenci Ekle</button>
    </div>
  </div>
  ${renderGunlukImzaBlogu(S.kurumBilgileri.alanSefiAdi)}`;
}
function viewPerformansBolum(tur) {
  const baslik = tur === "odev" ? "Performans Ödevi Değerlendirme Ölçeği" : "Ders İçi Performans Değerlendirme Ölçeği";
  const siniflar = performansSinifListesi(tur);
  if (activePerformansSinif && !siniflar.includes(activePerformansSinif)) { activePerformansSinif = null; activePerformansDonem = null; }

  const ustBar = `
  <div class="card no-print">
    <h2>${escHtml(baslik)}</h2>
    <p class="small">Önce sınıf, sonra dönem, sonra ders seçin — her ders için öğrenci listesi ve puan çizelgesi açılır.</p>
    <div class="row">
      <button class="btn" onclick="editPerformansAgirliklari('${tur}')">Kriter Ağırlıklarını Düzenle</button>
      <button class="btn" onclick="importPerformansFromExcel()">Excel Yükle</button>
    </div>
  </div>`;

  const sinifBar = `
  <div class="card no-print">
    <div class="small" style="margin-bottom:6px;font-weight:600;">1) Sınıf</div>
    <div class="row" style="flex-wrap:wrap;">
      ${siniflar.length ? sekmeDropdown("perf-sinif", siniflar.map(s => ({ value: s, label: s })), activePerformansSinif, "selectPerformansSinif('{v}')")
        : '<span class="small">Henüz tanımlı sınıf yok — Ders Programı &gt; Sınıflar bölümünden sınıf ekleyebilirsiniz.</span>'}
    </div>
  </div>`;

  if (!activePerformansSinif) return ustBar + sinifBar;

  const donemBar = `
  <div class="card no-print">
    <div class="small" style="margin-bottom:6px;font-weight:600;">2) Dönem — ${escHtml(activePerformansSinif)}</div>
    <div class="row">
      <button class="btn ${activePerformansDonem === '1. Dönem' ? 'primary' : ''}" onclick="selectPerformansDonem('1. Dönem')">1. Dönem</button>
      <button class="btn ${activePerformansDonem === '2. Dönem' ? 'primary' : ''}" onclick="selectPerformansDonem('2. Dönem')">2. Dönem</button>
    </div>
  </div>`;

  if (!activePerformansDonem) return ustBar + sinifBar + donemBar;

  const dersEntries = S.performansKayitlari.filter(x => x.tur === tur && x.sinif === activePerformansSinif && x.donem === activePerformansDonem)
    .slice().sort((a, b) => (a.ders || "").localeCompare(b.ders || "", "tr"));
  if (dersEntries.length && !dersEntries.some(e => e.id === activePerformansId[tur])) activePerformansId[tur] = dersEntries[0].id;
  if (!dersEntries.length) activePerformansId[tur] = null;
  const active = kayitById(activePerformansId[tur]);

  const dersBar = `
  <div class="card no-print">
    <div class="small" style="margin-bottom:6px;font-weight:600;">3) Ders — ${escHtml(activePerformansSinif)} · ${escHtml(activePerformansDonem)}</div>
    <div class="row" style="flex-wrap:wrap;align-items:center;">
      ${dersEntries.length ? sekmeDropdown("perf-ders", dersEntries.map(e => ({ value: e.id, label: e.ders })), activePerformansId[tur], `selectPerformansKayit('${jsq(tur)}','{v}')`) : ""}
      <button class="btn" onclick="addPerformansKayit('${tur}')">+ Ders Ekle</button>
      ${active ? `<button class="btn danger" onclick="deletePerformansKayit('${active.id}')">Bu Dersi Sil</button>` : ""}
    </div>
  </div>`;

  if (!active) {
    return ustBar + sinifBar + donemBar + dersBar + `<div class="card small" style="text-align:center;padding:30px 20px;">Bu sınıf ve dönem için henüz ders eklenmedi. "+ Ders Ekle" ile elle oluşturabilir ya da yukarıdan Excel dosyanızı yükleyebilirsiniz.</div>`;
  }

  const dosyaAdi = baslik + " - " + active.sinif + " " + active.donem + " " + active.ders;
  return ustBar + sinifBar + donemBar + dersBar + `
  <div class="card no-print">${belgeAracCubugu(dosyaAdi, false)}</div>
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    ${renderPerformansKayitDetay(active)}
  </div>`;
}
function setPerformansTab(id) { activePerformansTab = id; renderMain(); }
function viewPerformans() {
  const tabs = [
    { id: "dersici", label: "Ders İçi Performans" },
    { id: "odev", label: "Performans Ödevi" }
  ];
  const tabBar = `<div class="row no-print" style="flex-wrap:wrap;">${tabs.map(t => `<button class="btn ${t.id === activePerformansTab ? 'primary' : ''}" onclick="setPerformansTab('${t.id}')">${escHtml(t.label)}</button>`).join("")}</div>`;
  return tabBar + viewPerformansBolum(activePerformansTab);
}

/* ---- Sınav Notları / Performans Notları / Sonuç Karnesi ----
   Notlandırma üç ayrı, bağımsız dosyalanabilir modüle bölündü (grup
   ayrımı olmadan, düz liste): Sınav Notları ve Performans Notları
   modüllerine notlar buradan girilir; Sonuç Karnesi ise bu ikisinden
   okulNo eşleşmesiyle otomatik derlenen, salt-okunur bir özet — kendi
   başına düzenlenmez, kaynağı iki modül. Üçü de aynı Sınıf/Ders/Dönem
   seçimini paylaşır (birinde seçim yapınca diğerinde de hatırlanır).
   Öğrenci Listesi modülündeki merkezi listeden otomatik doldurulur. */
let activeNotSinifId = null;
let activeNotCourseId = null;
let activeNotDonem = "1";
function selectNotSinif(id) { activeNotSinifId = id; activeNotCourseId = null; renderMain(); }
function selectNotCourse(id) { activeNotCourseId = id; renderMain(); }
function setNotDonem(d) { activeNotDonem = d; renderMain(); }
function notSecimBarlari(baslik, aciklama) {
  const siniflar = sinavSiniflari();
  if (activeNotSinifId && !siniflar.some(c => c.id === activeNotSinifId)) { activeNotSinifId = null; activeNotCourseId = null; }
  const ustBar = `<div class="card no-print"><h2>${escHtml(baslik)}</h2><p class="small">${aciklama}</p></div>`;
  const sinifBar = `
  <div class="card no-print">
    <div class="small" style="margin-bottom:6px;font-weight:600;">1) Sınıf</div>
    <div class="row" style="flex-wrap:wrap;">
      ${siniflar.length ? sekmeDropdown("not-sinif", siniflar.map(c => ({ value: c.id, label: c.name })), activeNotSinifId, "selectNotSinif('{v}')")
        : '<span class="small">Henüz tanımlı sınıf yok — Ders Programı &gt; Sınıflar bölümünden sınıf ekleyebilirsiniz.</span>'}
    </div>
  </div>`;
  if (!activeNotSinifId) return { html: ustBar + sinifBar, cls: null, course: null, done: false };

  const cls = classById(activeNotSinifId);
  const dersler = cls ? assignedCoursesForClass(cls) : [];
  if (activeNotCourseId && !dersler.some(c => c.id === activeNotCourseId)) activeNotCourseId = null;
  const dersBar = `
  <div class="card no-print">
    <div class="small" style="margin-bottom:6px;font-weight:600;">2) Ders — ${escHtml(cls ? cls.name : '')}</div>
    <div class="row" style="flex-wrap:wrap;">
      ${dersler.length ? sekmeDropdown("not-ders", dersler.map(c => ({ value: c.id, label: c.name })), activeNotCourseId, "selectNotCourse('{v}')")
        : '<span class="small">Bu sınıf için tanımlı ders yok — Ders Programı &gt; Ders Havuzu bölümünden ders ekleyebilirsiniz.</span>'}
    </div>
  </div>`;
  if (!activeNotCourseId) return { html: ustBar + sinifBar + dersBar, cls, course: null, done: false };

  const donemBar = `
  <div class="row no-print" style="flex-wrap:wrap;">
    <button class="btn ${activeNotDonem === '1' ? 'primary' : ''}" onclick="setNotDonem('1')">1. Dönem</button>
    <button class="btn ${activeNotDonem === '2' ? 'primary' : ''}" onclick="setNotDonem('2')">2. Dönem</button>
  </div>`;
  return { html: ustBar + sinifBar + dersBar + donemBar, cls, course: courseById(activeNotCourseId), done: true };
}

/* -- Sınav Notları -- */
function sinavNotlariById(id) { return S.sinavNotlari.find(x => x.id === id); }
function sinavNotlariBul(sinif, ders, donem) { return S.sinavNotlari.find(n => n.sinif === sinif && n.ders === ders && n.donem === donem); }
function sinavNotlariOlusturVeyaGetir(sinif, ders, donem) {
  let n = sinavNotlariBul(sinif, ders, donem);
  if (!n) {
    const kayitlar = ogrencilerForSinif(sinif).map(o => ({ id: uid("snk"), okulNo: o.okulNo, ad: (o.ad + " " + o.soyad).trim(), sinav1: "", sinav2: "", uygulama: "", grup: "1" }));
    n = { id: uid("sn"), sinif, ders, donem, uygulamaSinaviVarMi: true, kayitlar };
    S.sinavNotlari.push(n);
    save();
  }
  return n;
}
function sinavNotlariSenkronizeEt(entryId) {
  const n = sinavNotlariById(entryId);
  if (!n) return;
  let eklenen = 0;
  ogrencilerForSinif(n.sinif).forEach(o => {
    const varMi = n.kayitlar.some(k => k.okulNo === o.okulNo && k.ad === (o.ad + " " + o.soyad).trim());
    if (varMi) return;
    n.kayitlar.push({ id: uid("snk"), okulNo: o.okulNo, ad: (o.ad + " " + o.soyad).trim(), sinav1: "", sinav2: "", uygulama: "", grup: "1" });
    eklenen++;
  });
  save(); renderMain();
  alert(eklenen ? eklenen + " öğrenci Öğrenci Listesi'nden eklendi." : "Eklenecek yeni öğrenci yok — liste zaten güncel.");
}
function updateSinavNotuAlan(entryId, kayitId, field, value) {
  const n = sinavNotlariById(entryId);
  const k = n && n.kayitlar.find(x => x.id === kayitId);
  if (!k) return;
  k[field] = value;
  save();
  if (field === "grup") renderMain();
}
function addSinavNotuKayitManuel(entryId) {
  const n = sinavNotlariById(entryId);
  if (!n) return;
  n.kayitlar.push({ id: uid("snk"), okulNo: "", ad: "", sinav1: "", sinav2: "", uygulama: "", grup: "1" });
  save(); renderMain();
}
function removeSinavNotuKayit(entryId, kayitId) {
  const n = sinavNotlariById(entryId);
  if (!n) return;
  n.kayitlar = n.kayitlar.filter(k => k.id !== kayitId);
  save(); renderMain();
}
function deleteSinavNotlari(entryId) {
  if (!confirm("Bu sınav notları çizelgesi silinsin mi? Bu işlem geri alınamaz.")) return;
  S.sinavNotlari = S.sinavNotlari.filter(n => n.id !== entryId);
  save(); renderMain();
}
function setSinavNotlariUygulama(entryId, value) {
  const n = sinavNotlariById(entryId);
  if (!n) return;
  n.uygulamaSinaviVarMi = value;
  save(); renderMain();
}
function grupluKayitlar(kayitlar) {
  const gruplar = {};
  kayitlar.forEach(k => { const g = k.grup || "1"; (gruplar[g] = gruplar[g] || []).push(k); });
  return Object.keys(gruplar).sort((a, b) => (parseInt(a, 10) || 0) - (parseInt(b, 10) || 0) || a.localeCompare(b, "tr")).map(g => ({ grup: g, kayitlar: gruplar[g] }));
}
function grupBasligiSatiri(grup, kolonSayisi) {
  return `<tr><td colspan="${kolonSayisi}" style="background:var(--panel-2);font-weight:700;">${escHtml(grup)}. GRUP</td></tr>`;
}
function renderSinavNotlariDetay(n) {
  let siraNo = 0;
  const kolonSayisi = n.uygulamaSinaviVarMi ? 7 : 6;
  // bkz. renderPerformansKayitDetay — sınıf değiştiren öğrenci bu listede
  // sessizce "yetim" kalmasın diye görünür bir uyarı rozeti.
  const guncelOkulNolari = new Set(ogrencilerForSinif(n.sinif).map(o => o.okulNo).filter(Boolean));
  const satirlar = grupluKayitlar(n.kayitlar).map(blok => grupBasligiSatiri(blok.grup, kolonSayisi) + blok.kayitlar.map(k => {
    siraNo++;
    const ayrilmaRozeti = (k.okulNo && !guncelOkulNolari.has(k.okulNo)) ? ` <span class="pill warn no-print" title="Bu öğrenci artık ${escHtml(n.sinif)} güncel listesinde görünmüyor">⚠</span>` : "";
    return `<tr>
      <td>${siraNo}</td>
      <td><input class="no-print" type="text" value="${escHtml(k.okulNo)}" style="width:56px;" onchange="updateSinavNotuAlan('${n.id}','${k.id}','okulNo',this.value)"><span class="print-only-inline">${escHtml(k.okulNo)}</span></td>
      <td><input class="no-print" type="text" value="${escHtml(k.ad)}" style="width:180px;" onchange="updateSinavNotuAlan('${n.id}','${k.id}','ad',this.value)">${ayrilmaRozeti}<span class="print-only-inline">${escHtml(k.ad)}</span></td>
      <td><input class="no-print" type="text" value="${escHtml(k.sinav1)}" style="width:50px;text-align:center;" onchange="updateSinavNotuAlan('${n.id}','${k.id}','sinav1',this.value)"><span class="print-only-inline">${escHtml(k.sinav1)}</span></td>
      <td><input class="no-print" type="text" value="${escHtml(k.sinav2)}" style="width:50px;text-align:center;" onchange="updateSinavNotuAlan('${n.id}','${k.id}','sinav2',this.value)"><span class="print-only-inline">${escHtml(k.sinav2)}</span></td>
      ${n.uygulamaSinaviVarMi ? `<td><input class="no-print" type="text" value="${escHtml(k.uygulama)}" style="width:50px;text-align:center;" onchange="updateSinavNotuAlan('${n.id}','${k.id}','uygulama',this.value)"><span class="print-only-inline">${escHtml(k.uygulama)}</span></td>` : ""}
      <td class="no-print"><input type="text" value="${escHtml(k.grup)}" style="width:32px;text-align:center;" title="Grup" onchange="updateSinavNotuAlan('${n.id}','${k.id}','grup',this.value)"><button class="btn danger" onclick="removeSinavNotuKayit('${n.id}','${k.id}')">Sil</button></td>
    </tr>`;
  }).join("")).join("");
  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Sınıf:</b> ${escHtml(n.sinif)}</span><span><b>Ders:</b> ${escHtml(n.ders)}</span><span><b>Dönem:</b> ${n.donem}. Dönem</span>
      <label class="small"><input type="checkbox" ${n.uygulamaSinaviVarMi ? "checked" : ""} onchange="setSinavNotlariUygulama('${n.id}',this.checked)"> Uygulama Sınavı sütunu olsun</label>
    </div>
    <div class="row" style="margin-top:8px;">
      <button class="btn" onclick="sinavNotlariSenkronizeEt('${n.id}')" title="Öğrenci Listesi'ndeki güncel sınıf listesiyle eşitle">Öğrenci Listesinden Senkronize Et</button>
      <button class="btn" onclick="addSinavNotuKayitManuel('${n.id}')">Satır Ekle</button>
      <button class="btn danger" onclick="deleteSinavNotlari('${n.id}')">Bu Çizelgeyi Sil</button>
    </div>
  </div>
  <div style="text-align:center;margin-bottom:6px;">
    <div style="font-weight:700;">${escHtml((S.kurumBilgileri.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">${escHtml((n.ders || "").toLocaleUpperCase("tr-TR"))} DERSİ — ${escHtml(n.sinif)} — ${n.donem}. DÖNEM — SINAV NOTLARI</div>
  </div>
  <table style="font-size:11px;">
    <thead><tr><th style="width:34px;">Sıra<br>No</th><th style="width:56px;">Okul<br>No</th><th>Adı ve Soyadı</th><th style="width:50px;">1.<br>Sınav</th><th style="width:50px;">2.<br>Sınav</th>${n.uygulamaSinaviVarMi ? '<th style="width:56px;">Uygulama<br>Sınavı</th>' : ""}<th class="no-print"></th></tr></thead>
    <tbody>${satirlar || `<tr><td colspan="7" class="small">Bu sınıfta Öğrenci Listesi'nde kayıtlı öğrenci bulunamadı. Önce Öğrenci Listesi modülünden bu sınıfın öğrencilerini ekleyin (PDF/Word/Excel yükleyerek ya da elle) — sonra "Öğrenci Listesinden Senkronize Et"e basın, ya da "Satır Ekle" ile burada elle de girebilirsiniz.</td></tr>`}</tbody>
  </table>`;
}
function viewSinavNotlari() {
  const bar = notSecimBarlari("Sınav Notları", "Dersin 1./2. Sınav ve Uygulama Sınavı notlarını buradan girin. Öğrenci listesi Öğrenci Listesi modülünden otomatik gelir. Sonuç Karnesi bu notları otomatik çeker.");
  if (!bar.done) return bar.html;
  const n = sinavNotlariOlusturVeyaGetir(bar.cls.name, bar.course.name, activeNotDonem);
  const dosyaAdi = "Sınav Notları - " + bar.course.name + " - " + bar.cls.name + " - " + n.donem + ". Dönem";
  return `${bar.html}
  <div class="card no-print">${belgeAracCubugu(dosyaAdi)}</div>
  <div class="print-area"><div class="card" style="overflow-x:auto;">${renderSinavNotlariDetay(n)}</div></div>`;
}

/* -- Performans Notları -- */
function performansNotlariById(id) { return S.performansNotlari.find(x => x.id === id); }
function performansNotlariBul(sinif, ders, donem) { return S.performansNotlari.find(n => n.sinif === sinif && n.ders === ders && n.donem === donem); }
function performansNotlariOlusturVeyaGetir(sinif, ders, donem) {
  let n = performansNotlariBul(sinif, ders, donem);
  if (!n) {
    const kayitlar = ogrencilerForSinif(sinif).map(o => ({ id: uid("pnk"), okulNo: o.okulNo, ad: (o.ad + " " + o.soyad).trim(), perf1: new Array(3).fill(""), perf2: new Array(3).fill(""), grup: "1" }));
    n = { id: uid("pn"), sinif, ders, donem, perf1Sayisi: 3, perf2Sayisi: 3, kayitlar };
    S.performansNotlari.push(n);
    save();
  }
  return n;
}
function performansOrt(arr) {
  const sayilar = arr.map(v => parseFloat(String(v).replace(",", "."))).filter(v => !isNaN(v));
  if (!sayilar.length) return "";
  return Math.round((sayilar.reduce((a, b) => a + b, 0) / sayilar.length) * 10) / 10;
}
function performansNotlariSenkronizeEt(entryId) {
  const n = performansNotlariById(entryId);
  if (!n) return;
  let eklenen = 0;
  ogrencilerForSinif(n.sinif).forEach(o => {
    const varMi = n.kayitlar.some(k => k.okulNo === o.okulNo && k.ad === (o.ad + " " + o.soyad).trim());
    if (varMi) return;
    n.kayitlar.push({ id: uid("pnk"), okulNo: o.okulNo, ad: (o.ad + " " + o.soyad).trim(), perf1: new Array(n.perf1Sayisi).fill(""), perf2: new Array(n.perf2Sayisi).fill(""), grup: "1" });
    eklenen++;
  });
  save(); renderMain();
  alert(eklenen ? eklenen + " öğrenci Öğrenci Listesi'nden eklendi." : "Eklenecek yeni öğrenci yok — liste zaten güncel.");
}
function updatePerformansAlan(entryId, kayitId, field, value) {
  const n = performansNotlariById(entryId);
  const k = n && n.kayitlar.find(x => x.id === kayitId);
  if (!k) return;
  k[field] = value;
  save();
  if (field === "grup") renderMain();
}
function updatePerformansPerf(entryId, kayitId, hangi, idx, value) {
  const n = performansNotlariById(entryId);
  const k = n && n.kayitlar.find(x => x.id === kayitId);
  if (!k) return;
  k[hangi][idx] = value;
  save(); renderMain();
}
function addPerformansKayitManuel(entryId) {
  const n = performansNotlariById(entryId);
  if (!n) return;
  n.kayitlar.push({ id: uid("pnk"), okulNo: "", ad: "", perf1: new Array(n.perf1Sayisi).fill(""), perf2: new Array(n.perf2Sayisi).fill(""), grup: "1" });
  save(); renderMain();
}
function removePerformansKayit(entryId, kayitId) {
  const n = performansNotlariById(entryId);
  if (!n) return;
  n.kayitlar = n.kayitlar.filter(k => k.id !== kayitId);
  save(); renderMain();
}
function deletePerformansNotlari(entryId) {
  if (!confirm("Bu performans notları çizelgesi silinsin mi? Bu işlem geri alınamaz.")) return;
  S.performansNotlari = S.performansNotlari.filter(n => n.id !== entryId);
  save(); renderMain();
}
function setPerformansSayisi(entryId, field, value) {
  const n = performansNotlariById(entryId);
  if (!n) return;
  const sayi = Math.max(1, Math.min(6, parseInt(value, 10) || 1));
  n[field] = sayi;
  const hangi = field === "perf1Sayisi" ? "perf1" : "perf2";
  n.kayitlar.forEach(k => {
    while (k[hangi].length < sayi) k[hangi].push("");
    k[hangi] = k[hangi].slice(0, sayi);
  });
  save(); renderMain();
}
function renderPerformansNotlariDetay(n) {
  const perfBaslik = sayi => new Array(sayi).fill(0).map((_, i) => `<th style="width:30px;">${i + 1}</th>`).join("") + `<th style="width:56px;">Ort. /<br>Girildi</th>`;
  const kolonSayisi = 3 + (n.perf1Sayisi + 1) + (n.perf2Sayisi + 1) + 1;
  let siraNo = 0;
  const guncelOkulNolari = new Set(ogrencilerForSinif(n.sinif).map(o => o.okulNo).filter(Boolean));
  const satirlar = grupluKayitlar(n.kayitlar).map(blok => grupBasligiSatiri(blok.grup, kolonSayisi) + blok.kayitlar.map(k => {
    siraNo++;
    const ayrilmaRozeti = (k.okulNo && !guncelOkulNolari.has(k.okulNo)) ? ` <span class="pill warn no-print" title="Bu öğrenci artık ${escHtml(n.sinif)} güncel listesinde görünmüyor">⚠</span>` : "";
    const perf1Dolu = k.perf1.filter(v => v !== "").length;
    const perf2Dolu = k.perf2.filter(v => v !== "").length;
    const perf1Cells = k.perf1.map((v, i) => `<td><input class="no-print" type="text" value="${escHtml(v)}" style="width:28px;text-align:center;" onchange="updatePerformansPerf('${n.id}','${k.id}','perf1',${i},this.value)"><span class="print-only-inline">${escHtml(v)}</span></td>`).join("");
    const perf2Cells = k.perf2.map((v, i) => `<td><input class="no-print" type="text" value="${escHtml(v)}" style="width:28px;text-align:center;" onchange="updatePerformansPerf('${n.id}','${k.id}','perf2',${i},this.value)"><span class="print-only-inline">${escHtml(v)}</span></td>`).join("");
    return `<tr>
      <td>${siraNo}</td>
      <td><input class="no-print" type="text" value="${escHtml(k.okulNo)}" style="width:56px;" onchange="updatePerformansAlan('${n.id}','${k.id}','okulNo',this.value)"><span class="print-only-inline">${escHtml(k.okulNo)}</span></td>
      <td><input class="no-print" type="text" value="${escHtml(k.ad)}" style="width:160px;" onchange="updatePerformansAlan('${n.id}','${k.id}','ad',this.value)">${ayrilmaRozeti}<span class="print-only-inline">${escHtml(k.ad)}</span></td>
      ${perf1Cells}<td><b>${performansOrt(k.perf1)}</b><div class="small">${perf1Dolu}/${n.perf1Sayisi} girildi</div></td>
      ${perf2Cells}<td><b>${performansOrt(k.perf2)}</b><div class="small">${perf2Dolu}/${n.perf2Sayisi} girildi</div></td>
      <td class="no-print"><input type="text" value="${escHtml(k.grup)}" style="width:32px;text-align:center;" title="Grup" onchange="updatePerformansAlan('${n.id}','${k.id}','grup',this.value)"><button class="btn danger" onclick="removePerformansKayit('${n.id}','${k.id}')">Sil</button></td>
    </tr>`;
  }).join("")).join("");
  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Sınıf:</b> ${escHtml(n.sinif)}</span><span><b>Ders:</b> ${escHtml(n.ders)}</span><span><b>Dönem:</b> ${n.donem}. Dönem</span>
      <label class="small">1. Performans girişi sayısı: <input type="number" min="1" max="6" value="${n.perf1Sayisi}" style="width:44px;" onchange="setPerformansSayisi('${n.id}','perf1Sayisi',this.value)"></label>
      <label class="small">2. Performans girişi sayısı: <input type="number" min="1" max="6" value="${n.perf2Sayisi}" style="width:44px;" onchange="setPerformansSayisi('${n.id}','perf2Sayisi',this.value)"></label>
    </div>
    <div class="row" style="margin-top:8px;">
      <button class="btn" onclick="performansNotlariSenkronizeEt('${n.id}')" title="Öğrenci Listesi'ndeki güncel sınıf listesiyle eşitle">Öğrenci Listesinden Senkronize Et</button>
      <button class="btn" onclick="addPerformansKayitManuel('${n.id}')">Satır Ekle</button>
      <button class="btn danger" onclick="deletePerformansNotlari('${n.id}')">Bu Çizelgeyi Sil</button>
    </div>
  </div>
  <div style="text-align:center;margin-bottom:6px;">
    <div style="font-weight:700;">${escHtml((S.kurumBilgileri.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">${escHtml((n.ders || "").toLocaleUpperCase("tr-TR"))} DERSİ — ${escHtml(n.sinif)} — ${n.donem}. DÖNEM — PERFORMANS NOTLARI</div>
  </div>
  <table style="font-size:11px;">
    <thead>
      <tr>
        <th rowspan="2" style="width:34px;">Sıra<br>No</th>
        <th rowspan="2" style="width:56px;">Okul<br>No</th>
        <th rowspan="2">Adı ve Soyadı</th>
        <th colspan="${n.perf1Sayisi + 1}">1. Performans Notu</th>
        <th colspan="${n.perf2Sayisi + 1}">2. Performans Notu</th>
        <th class="no-print" rowspan="2"></th>
      </tr>
      <tr>${perfBaslik(n.perf1Sayisi)}${perfBaslik(n.perf2Sayisi)}</tr>
    </thead>
    <tbody>${satirlar || `<tr><td colspan="${kolonSayisi}" class="small">Bu sınıfta Öğrenci Listesi'nde kayıtlı öğrenci bulunamadı. Önce Öğrenci Listesi modülünden bu sınıfın öğrencilerini ekleyin (PDF/Word/Excel yükleyerek ya da elle) — sonra "Öğrenci Listesinden Senkronize Et"e basın, ya da "Satır Ekle" ile burada elle de girebilirsiniz.</td></tr>`}</tbody>
  </table>`;
}
function viewPerformansNotlari() {
  const bar = notSecimBarlari("Performans Notları", "Dersin performans notlarını (1./2. Performans, girilecek not sayısı ayarlanabilir) buradan girin — ortalama otomatik hesaplanır, kaç notun girildiği her satırda görünür. Sonuç Karnesi bu notları otomatik çeker.");
  if (!bar.done) return bar.html;
  const n = performansNotlariOlusturVeyaGetir(bar.cls.name, bar.course.name, activeNotDonem);
  const dosyaAdi = "Performans Notları - " + bar.course.name + " - " + bar.cls.name + " - " + n.donem + ". Dönem";
  return `${bar.html}
  <div class="card no-print">${belgeAracCubugu(dosyaAdi, false)}</div>
  <div class="print-area"><div class="card" style="overflow-x:auto;">${renderPerformansNotlariDetay(n)}</div></div>`;
}

/* -- Sonuç Karnesi (salt okunur, Sınav Notları + Performans Notları'ndan derlenir) -- */
function karneGenelOrtalama(o) {
  const degerler = [o.sinav1, o.sinav2, o.uygulamaVarMi ? o.uygulama : undefined, o.perf1Ort, o.perf2Ort]
    .map(v => parseFloat(String(v).replace(",", ".")))
    .filter(v => !isNaN(v));
  if (!degerler.length) return "";
  return Math.round((degerler.reduce((a, b) => a + b, 0) / degerler.length) * 10) / 10;
}
// Sınav Notları ve Performans Notları aynı öğrenciyi okulNo'suyla
// birleştiriyor — ama "023" / "23" gibi baştaki sıfır farkı, ya da elle
// eklenen bir satırda okulNo'nun hiç girilmemiş olması, trim/normalize
// edilmeden birleştirilince aynı öğrenciyi SESSİZCE iki ayrı satıra
// bölebiliyordu (biri sadece sınav notuyla, biri sadece performansla).
function karneBirlestirmeAnahtari(k) {
  const no = String(k.okulNo || "").trim().replace(/^0+(?=\d)/, "");
  if (no) return "no:" + no;
  return "ad:" + String(k.ad || "").trim().toLocaleUpperCase("tr-TR");
}
function renderSonucKarnesi(bar, sn, pn) {
  if (!sn && !pn) return `<p class="small" style="text-align:center;padding:24px 10px;">Bu sınıf/ders/dönem için henüz Sınav Notları ya da Performans Notları girilmemiş. Önce o modüllerden not girin, karne burada otomatik oluşsun.</p>`;
  const birlesik = {};
  (sn ? sn.kayitlar : []).forEach(k => {
    const key = karneBirlestirmeAnahtari(k);
    birlesik[key] = Object.assign({ okulNo: k.okulNo, ad: k.ad }, birlesik[key] || {}, { sinav1: k.sinav1, sinav2: k.sinav2, uygulama: k.uygulama, uygulamaVarMi: sn.uygulamaSinaviVarMi });
  });
  (pn ? pn.kayitlar : []).forEach(k => {
    const key = karneBirlestirmeAnahtari(k);
    birlesik[key] = Object.assign({ okulNo: k.okulNo, ad: k.ad }, birlesik[key] || {}, { perf1Ort: performansOrt(k.perf1), perf2Ort: performansOrt(k.perf2) });
  });
  const liste = Object.values(birlesik).sort((a, b) => (Number(a.okulNo) || 0) - (Number(b.okulNo) || 0));
  const uygulamaVarMi = sn ? sn.uygulamaSinaviVarMi : false;
  let siraNo = 0;
  const satirlar = liste.map(o => {
    siraNo++;
    return `<tr>
      <td>${siraNo}</td><td>${escHtml(o.okulNo || "")}</td><td>${escHtml(o.ad || "")}</td>
      <td>${o.sinav1 !== undefined ? escHtml(o.sinav1) : '<span class="small">—</span>'}</td>
      <td>${o.sinav2 !== undefined ? escHtml(o.sinav2) : '<span class="small">—</span>'}</td>
      ${uygulamaVarMi ? `<td>${o.uygulama !== undefined ? escHtml(o.uygulama) : '<span class="small">—</span>'}</td>` : ""}
      <td>${o.perf1Ort !== undefined ? o.perf1Ort : '<span class="small">—</span>'}</td>
      <td>${o.perf2Ort !== undefined ? o.perf2Ort : '<span class="small">—</span>'}</td>
      <td><b>${karneGenelOrtalama(o)}</b></td>
    </tr>`;
  }).join("");
  return `
  ${(!sn || !pn) ? `<p class="small no-print" style="margin-bottom:10px;">Not: ${!sn ? "Sınav Notları" : "Performans Notları"} bu sınıf/ders/dönem için henüz girilmemiş — ilgili sütunlar boş görünüyor.</p>` : ""}
  <div style="text-align:center;margin-bottom:6px;">
    <div style="font-weight:700;">${escHtml((S.kurumBilgileri.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">${escHtml((bar.course.name || "").toLocaleUpperCase("tr-TR"))} DERSİ — ${escHtml(bar.cls.name)} — ${activeNotDonem}. DÖNEM — SONUÇ KARNESİ</div>
  </div>
  <p class="small no-print" style="margin-bottom:8px;">Genel Ortalama, o öğrenci için girilmiş olan tüm notların (sınavlar + performans ortalamaları) basit ortalamasıdır — okulunuzun resmi ağırlıklandırma formülü farklıysa referans olarak kullanıp gerekirse e-Okul'a elle işleyin.</p>
  <table style="font-size:11px;">
    <thead><tr><th>Sıra No</th><th>Okul No</th><th>Adı ve Soyadı</th><th>1. Sınav</th><th>2. Sınav</th>${uygulamaVarMi ? "<th>Uygulama Sınavı</th>" : ""}<th>1. Perf. Ort.</th><th>2. Perf. Ort.</th><th>Genel Ortalama</th></tr></thead>
    <tbody>${satirlar || `<tr><td colspan="9" class="small">Kayıt yok.</td></tr>`}</tbody>
  </table>`;
}
function viewSonucKarnesi() {
  const bar = notSecimBarlari("Sonuç Karnesi", "Sınav Notları ve Performans Notları modüllerinden okul numarasına göre otomatik derlenen, dosyalanabilir sonuç özeti. <b>Burada düzenleme yapılmaz</b> — notları ilgili modülden girin, karne kendini otomatik günceller.");
  if (!bar.done) return bar.html;
  const sn = sinavNotlariBul(bar.cls.name, bar.course.name, activeNotDonem);
  const pn = performansNotlariBul(bar.cls.name, bar.course.name, activeNotDonem);
  const dosyaAdi = "Sonuç Karnesi - " + bar.course.name + " - " + bar.cls.name + " - " + activeNotDonem + ". Dönem";
  // (2026 Aralık) Kullanıcı isteği doğrultusunda her belge ayrı ayrı kontrol
  // edildi: bu tablo sadece 8-9 dar/sayısal sütun taşıyor (Sıra No/Okul No/
  // Ad/2 sınav/Uygulama/2 performans ort./Genel Ortalama) — gerçek PDF'te
  // ölçüldü, yatayda sayfanın ÇEYREĞİNİ bile doldurmuyordu (Norm Kadro'da
  // bulunanın tam tersi durumu: burada gereksiz yere yatay kullanılıyordu).
  // Dikey çok daha uygun.
  return `${bar.html}
  <div class="card no-print">${belgeAracCubugu(dosyaAdi, false)}</div>
  <div class="print-area"><div class="card" style="overflow-x:auto;">${renderSonucKarnesi(bar, sn, pn)}</div></div>`;
}

/* ---- Kalfalık/Ustalık Sınavı ve Beceri Sınavı (ortak hesaplama motoru) ----
   MEB Mesleki Eğitim Genel Müdürlüğü'nün gerçek "Kalfalık/Ustalık Beceri Sınavı
   Değerlendirme Çizelgesi" ve "İşletmelerde Beceri Eğitimi Yıl Sonu Beceri Sınavı
   Değerlendirme Çizelgesi" belgelerindeki formüller birebir uygulanır:
   Dönem Ort. = 6 işletme notunun (Temrin1/2, İş-Hizmet1/2, Proje, Deney) ortalaması;
   Genel Dönem Ort. = (1.Dönem Ort.+2.Dönem Ort.)/2; İş Dosyası Puanı = 4 kriterin
   (her biri max 25) toplamı; Beceri Sınav Puanı = İş Dosyası×%20 + Sınav Puanı×%80;
   Yıl Sonu = (Genel Dönem Ort.+Beceri Sınav Puanı)/2; Sonuç, Beceri Sınav Puanı
   50 ve üzeriyse BAŞARILI sayılır (devamsızsa doğrudan DEVAMSIZLIK). */
function snSayi(v) { const n = Number(v); return v === "" || v === null || v === undefined || isNaN(n) ? null : n; }
function snOrtalama(vals) {
  const nums = vals.map(snSayi).filter(v => v !== null);
  return nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
}
function snDonemOrt(d) {
  // Resmi Dönem Not Fişi (renderNotFisiTek) dört ayrı kategori üzerinden
  // ortalama alır: Temrin, İş-Hizmet, Proje, Deney. Temrin ve İş-Hizmet'in
  // her biri aslında 2 alt ölçüm (t1/t2, ih1/ih2) — bunları düz 6 değerin
  // içine katmak (eski hali) Temrin+İş-Hizmet'e fiilen 2 kat ağırlık
  // verip Proje/Deney'i 1 kat bırakıyordu, aynı veriyle iki farklı "Dönem
  // Ortalaması" üretiyordu (çizelge vs. Not Fişi). Artık ikisi de aynı
  // dört-kategori ortalamasını kullanıyor.
  const temrin = snOrtalama([d.t1, d.t2]);
  const isHizmet = snOrtalama([d.ih1, d.ih2]);
  const proje = snSayi(d.proje) || 0;
  const deney = snSayi(d.deney) || 0;
  return snOrtalama([temrin, isHizmet, proje, deney]);
}
function snIsDosyasiPuani(k) {
  if (k.isDosyasiTeslimEtmedi) return 0;
  return ["k1", "k2", "k3", "k4"].reduce((sum, f) => sum + (snSayi(k.isDosyasi[f]) || 0), 0);
}
function snKayitHesapla(k) {
  const ort1 = snDonemOrt(k.d1), ort2 = snDonemOrt(k.d2);
  const genelOrt = (ort1 + ort2) / 2;
  const isDosyasiPuani = snIsDosyasiPuani(k);
  const sinavPuani = snSayi(k.sinavPuani) || 0;
  const beceriPuani = isDosyasiPuani * 0.2 + sinavPuani * 0.8;
  const yilSonu = (genelOrt + beceriPuani) / 2;
  const yilSonuYazi = yilSonu >= 85 ? "PEKİYİ" : yilSonu >= 70 ? "İYİ" : yilSonu >= 50 ? "ORTA" : "BAŞARISIZ";
  const sonuc = k.kod === "D" ? "DEVAMSIZLIK" : (beceriPuani >= 50 ? "BAŞARILI" : "BAŞARISIZ");
  return { ort1, ort2, genelOrt, isDosyasiPuani, beceriPuani, yilSonu, yilSonuYazi, sonuc };
}
function snSonucRengi(sonuc) {
  if (sonuc === "BAŞARILI") return "background:var(--teal-bg);color:var(--teal-ink);";
  if (sonuc === "DEVAMSIZLIK") return "background:var(--panel-2);color:var(--ink-soft);";
  return "background:var(--warn-bg);color:var(--warn);";
}
function snDeposu(kind) { return kind === "ku" ? S.kalfalikUstalik : S.beceriSinavi; }
function snYeniKayitNesnesi(kind, ekAlanlar) {
  return Object.assign({
    id: uid(kind), ogrenciNo: "", ad: "", soyad: "", kod: "", tckn: "",
    d1: { t1: "", t2: "", ih1: "", ih2: "", proje: "", deney: "" },
    d2: { t1: "", t2: "", ih1: "", ih2: "", proje: "", deney: "" },
    isDosyasi: { k1: "", k2: "", k3: "", k4: "" }, isDosyasiTeslimEtmedi: false,
    sinavPuani: "", aciklama: "", kagitAdedi: "",
    degerlendirici1: "", degerlendirici2: "", degerlendirici3: "",
    isletmeAdi: "", isletmeTel: "", isletmeEmail: "", telafiEgitimPuani: "", beceriYarismaPuani: ""
  }, ekAlanlar);
}
function sayiYaziIleTr(n) {
  const birler = ["", "BİR", "İKİ", "ÜÇ", "DÖRT", "BEŞ", "ALTI", "YEDİ", "SEKİZ", "DOKUZ"];
  const onlar = ["", "ON", "YİRMİ", "OTUZ", "KIRK", "ELLİ", "ALTMIŞ", "YETMİŞ", "SEKSEN", "DOKSAN"];
  if (n === 100) return "YÜZ";
  if (n < 0 || n > 100 || isNaN(n)) return "";
  const on = Math.floor(n / 10), bir = n % 10;
  return (onlar[on] + (bir ? " " + birler[bir] : "")).trim();
}
function snDegerlendiriciOrtalama(k) {
  const vals = [k.degerlendirici1, k.degerlendirici2, k.degerlendirici3]
    .map(v => parseFloat(String(v).replace(",", "."))).filter(v => !isNaN(v));
  if (!vals.length) return null;
  return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
}
function snGuncelleDegerlendirici(kind, id, alan, value) {
  const k = snDeposu(kind).kayitlar.find(x => x.id === id);
  if (!k) return;
  k[alan] = value;
  const ort = snDegerlendiriciOrtalama(k);
  if (ort !== null) k.sinavPuani = String(ort);
  save(); renderMain();
}
function snEkleKayit(kind, ekAlanlar) {
  snDeposu(kind).kayitlar.push(snYeniKayitNesnesi(kind, ekAlanlar));
  save(); renderMain();
}
function snEkAlanlariHesapla(kind) {
  return kind === "ku" ? { tur: activeKuTur, dal: activeKuDal } : { sinif: activeBeceriSinif, dal: aktifDalIcinEkle() };
}
function snListedenTopluEkleModal(kind) {
  const siniflar = ogrenciListesiSiniflariDalaGore();
  const onerilenSinif = kind === "bs" ? activeBeceriSinif : (siniflar[0] || "");
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:380px;">
        <h3>Öğrenci Listesinden Toplu Ekle</h3>
        <p class="small">Öğrenci Listesi modülünde kayıtlı bir sınıf seçin — o sınıftaki, bu çizelgede henüz olmayan tüm öğrenciler tek seferde eklensin.</p>
        <label class="small">Sınıf</label>
        <select id="sn-liste-sinif" style="width:100%">
          ${siniflar.map(s => `<option value="${jsq(s)}" ${s === onerilenSinif ? "selected" : ""}>${escHtml(s)} (${ogrencilerForSinif(s).length} öğrenci)</option>`).join("")}
        </select>
        <div class="row">
          <button class="btn primary" onclick="snListedenTopluEkleUygula('${kind}')">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function snListedenTopluEkleUygula(kind) {
  const sinifSecim = document.getElementById("sn-liste-sinif");
  if (!sinifSecim) return;
  const sinif = sinifSecim.value;
  const dep = snDeposu(kind);
  const mevcutNolar = new Set(dep.kayitlar.filter(k => k.ogrenciNo).map(k => k.ogrenciNo));
  const ekAlanlar = snEkAlanlariHesapla(kind);
  let eklenen = 0;
  ogrencilerForSinif(sinif).forEach(o => {
    if (mevcutNolar.has(o.okulNo)) return;
    dep.kayitlar.push(snYeniKayitNesnesi(kind, Object.assign({ ogrenciNo: o.okulNo, ad: o.ad, soyad: o.soyad }, ekAlanlar)));
    eklenen++;
  });
  save(); closeModal(); renderMain();
  alert(eklenen ? `${eklenen} öğrenci eklendi.` : "Eklenecek yeni öğrenci bulunamadı (hepsi zaten listede ya da seçilen sınıfta kayıt yok).");
}
function snSilKayit(kind, id) {
  if (!confirm("Bu öğrencinin kaydı silinsin mi?")) return;
  const dep = snDeposu(kind);
  dep.kayitlar = dep.kayitlar.filter(k => k.id !== id);
  save(); renderMain();
}
function snGuncelleAlan(kind, id, path, value) {
  const dep = snDeposu(kind);
  const k = dep.kayitlar.find(x => x.id === id);
  if (!k) return;
  const parts = path.split(".");
  let obj = k;
  for (let i = 0; i < parts.length - 1; i++) obj = obj[parts[i]];
  obj[parts[parts.length - 1]] = value;
  save();
}
function snGuncelleCheckbox(kind, id, field, checked) {
  const dep = snDeposu(kind);
  const k = dep.kayitlar.find(x => x.id === id);
  if (!k) return;
  k[field] = checked;
  save(); renderMain();
}
function snRosterTablo(kind, kayitlar) {
  const numCell = (kind2, id, path, value, w) =>
    `<input class="no-print sn-cell" type="number" value="${value === "" ? "" : escHtml(String(value))}" style="width:${w || 46}px" onchange="snGuncelleAlan('${kind2}','${id}','${path}',this.value)">` +
    `<span class="print-only-inline">${value === "" || value === null || value === undefined ? "-" : escHtml(String(value))}</span>`;
  const rows = kayitlar.map((k, i) => {
    const h = snKayitHesapla(k);
    return `
    <tr>
      <td>${i + 1}</td>
      <td><input class="no-print sn-cell" type="text" value="${escHtml(k.ogrenciNo)}" style="width:52px" onchange="snGuncelleAlan('${kind}','${k.id}','ogrenciNo',this.value)"><span class="print-only-inline">${escHtml(k.ogrenciNo || "-")}</span></td>
      <td class="no-print"><input type="text" placeholder="Adı" value="${escHtml(k.ad)}" style="width:90px" onchange="snGuncelleAlan('${kind}','${k.id}','ad',this.value)"></td>
      <td class="no-print"><input type="text" placeholder="Soyadı" value="${escHtml(k.soyad)}" style="width:90px" onchange="snGuncelleAlan('${kind}','${k.id}','soyad',this.value)"></td>
      <td class="print-only-cell">${escHtml(k.ad)} ${escHtml(k.soyad)}</td>
      <td class="no-print"><select onchange="snGuncelleAlan('${kind}','${k.id}','kod',this.value); renderMain();" style="width:44px">
        <option value="" ${k.kod === "" ? "selected" : ""}>-</option>
        <option value="D" ${k.kod === "D" ? "selected" : ""}>D</option>
        <option value="M" ${k.kod === "M" ? "selected" : ""}>M</option>
      </select></td>
      <td class="print-only-cell">${escHtml(k.kod || "-")}</td>
      <td>${numCell(kind, k.id, "d1.t1", k.d1.t1)}</td>
      <td>${numCell(kind, k.id, "d1.t2", k.d1.t2)}</td>
      <td>${numCell(kind, k.id, "d1.ih1", k.d1.ih1)}</td>
      <td>${numCell(kind, k.id, "d1.ih2", k.d1.ih2)}</td>
      <td>${numCell(kind, k.id, "d1.proje", k.d1.proje)}</td>
      <td>${numCell(kind, k.id, "d1.deney", k.d1.deney)}</td>
      <td style="font-weight:600;">${h.ort1.toFixed(1)}</td>
      <td>${numCell(kind, k.id, "d2.t1", k.d2.t1)}</td>
      <td>${numCell(kind, k.id, "d2.t2", k.d2.t2)}</td>
      <td>${numCell(kind, k.id, "d2.ih1", k.d2.ih1)}</td>
      <td>${numCell(kind, k.id, "d2.ih2", k.d2.ih2)}</td>
      <td>${numCell(kind, k.id, "d2.proje", k.d2.proje)}</td>
      <td>${numCell(kind, k.id, "d2.deney", k.d2.deney)}</td>
      <td style="font-weight:600;">${h.ort2.toFixed(1)}</td>
      <td style="font-weight:600;">${h.genelOrt.toFixed(1)}</td>
      <td>${numCell(kind, k.id, "isDosyasi.k1", k.isDosyasi.k1, 40)}</td>
      <td>${numCell(kind, k.id, "isDosyasi.k2", k.isDosyasi.k2, 40)}</td>
      <td>${numCell(kind, k.id, "isDosyasi.k3", k.isDosyasi.k3, 40)}</td>
      <td>${numCell(kind, k.id, "isDosyasi.k4", k.isDosyasi.k4, 40)}</td>
      <td class="no-print" style="text-align:center;"><input type="checkbox" title="İş dosyasını teslim etmedi" ${k.isDosyasiTeslimEtmedi ? "checked" : ""} onchange="snGuncelleCheckbox('${kind}','${k.id}','isDosyasiTeslimEtmedi',this.checked)"></td>
      <td style="font-weight:600;">${h.isDosyasiPuani.toFixed(1)}</td>
      <td>${numCell(kind, k.id, "sinavPuani", k.sinavPuani, 46)}</td>
      <td style="font-weight:600;">${h.beceriPuani.toFixed(1)}</td>
      <td style="font-weight:700;">${h.yilSonu.toFixed(1)}</td>
      <td>${h.yilSonuYazi}</td>
      <td><span class="pill" style="${snSonucRengi(h.sonuc)}">${h.sonuc}</span></td>
      <td class="no-print"><input type="text" value="${escHtml(k.aciklama)}" style="width:100px" onchange="snGuncelleAlan('${kind}','${k.id}','aciklama',this.value)"></td>
      <td class="no-print"><button class="btn danger" onclick="snSilKayit('${kind}','${k.id}')">Sil</button></td>
    </tr>`;
  }).join("");
  return `
  <p class="small no-print" style="margin:6px 0;">↔ Tablo geniş — sağa/sola kaydırarak diğer sütunları görebilirsiniz.</p>
  <div class="card" style="overflow-x:auto;">
    <table class="sn-roster-tablo" style="width:100%;font-size:11px;">
      <colgroup>
        <col style="width:2.5%">
        <col style="width:4%">
        <col class="no-print">
        <col class="no-print">
        <col class="print-only-cell" style="width:9%">
        <col class="no-print">
        <col class="print-only-cell" style="width:2.5%">
        <col style="width:3%"><col style="width:3%"><col style="width:3%"><col style="width:3%"><col style="width:3%"><col style="width:3%">
        <col style="width:3%">
        <col style="width:3%"><col style="width:3%"><col style="width:3%"><col style="width:3%"><col style="width:3%"><col style="width:3%">
        <col style="width:3%">
        <col style="width:3.5%">
        <col style="width:2.5%"><col style="width:2.5%"><col style="width:2.5%"><col style="width:2.5%">
        <col class="no-print">
        <col style="width:3%">
        <col style="width:3%">
        <col style="width:3.5%">
        <col style="width:3%">
        <col style="width:6%">
        <col style="width:8%">
        <col class="no-print">
        <col class="no-print">
      </colgroup>
      <thead>
        <tr>
          <th rowspan="2">Sıra</th>
          <th rowspan="2">Öğr. No</th>
          <th colspan="2" class="no-print">Adı Soyadı</th>
          <th class="print-only-cell" rowspan="2">Adı Soyadı</th>
          <th rowspan="2">Kod<br>D/M</th>
          <th colspan="6">◀ 1. Dönem İşletme Notları ▶</th>
          <th rowspan="2">1.D<br>Ort.</th>
          <th colspan="6">◀ 2. Dönem İşletme Notları ▶</th>
          <th rowspan="2">2.D<br>Ort.</th>
          <th rowspan="2">Genel<br>Dönem<br>Ort.</th>
          <th colspan="4">İş Dosyası (Kriter 1-4, max 25)</th>
          <th class="no-print" rowspan="2">Teslim<br>Etmedi</th>
          <th rowspan="2">İş Dosy.<br>Puanı</th>
          <th rowspan="2">Sınav<br>Puanı</th>
          <th rowspan="2">Beceri<br>Sınav<br>Puanı<br>(%20+%80)</th>
          <th rowspan="2">Yıl Sonu<br>(Sayı)</th>
          <th rowspan="2">Yıl Sonu<br>(Yazı)</th>
          <th rowspan="2">Sonuç</th>
          <th class="no-print" rowspan="2">Açıklama</th>
          <th class="no-print" rowspan="2"></th>
        </tr>
        <tr>
          <th>Temrin1</th><th>Temrin2</th><th>İş/Hzm1</th><th>İş/Hzm2</th><th>Proje</th><th>Deney</th>
          <th>Temrin1</th><th>Temrin2</th><th>İş/Hzm1</th><th>İş/Hzm2</th><th>Proje</th><th>Deney</th>
          <th>K1</th><th>K2</th><th>K3</th><th>K4</th>
        </tr>
      </thead>
      <tbody>${rows || `<tr><td colspan="30" class="small">Henüz öğrenci eklenmedi.</td></tr>`}</tbody>
    </table>
    <div class="row no-print" style="margin-top:8px;">
      <p class="small">Kod: D = Devamsız, M = Mazeretli. Sonuç, Beceri Sınav Puanı 50 ve üzeriyse BAŞARILI sayılır (kritik beceriler hariç — komisyon kararına göre elle de düzeltebilirsiniz).</p>
    </div>
  </div>`;
}
function snIsDosyasiKriterAciklamasi() {
  return `
  <div class="card no-print">
    <h3>İş Dosyası (Staj Defteri) Derecelendirme Ölçütleri</h3>
    <p class="small"><b>Kriter 1 — Sayfa Düzeni ve Temizliği:</b> 0-5 Çok dağınık ve kirli · 6-12 Kısmen düzenli · 13-19 Büyük ölçüde düzenli · 20-24 Düzenli ve temiz · 25 Mükemmel düzen</p>
    <p class="small"><b>Kriter 2 — Teknik Resim ve Çizim Kuralları:</b> 0-5 Hiç kural yok · 6-12 Kısmen uygun · 13-19 Büyük ölçüde uygun · 20-24 Kurallara uygun · 25 Tam ve eksiksiz</p>
    <p class="small"><b>Kriter 3 — Yapılan İşlerin Anlatımı:</b> 0-5 Yok / çok yetersiz · 6-12 Kısmen açıklama var · 13-19 Yeterli açıklama · 20-24 Detaylı anlatım · 25 Eksiksiz ve detaylı</p>
    <p class="small"><b>Kriter 4 — Usta Öğretici İmzaları:</b> 0-5 İmza çok eksik · 6-12 Kısmen imzalı · 13-19 Büyük bölümü imzalı · 20-24 Neredeyse tamamı · 25 Tamamı imzalı</p>
  </div>`;
}

/* ---- Kalfalık / Ustalık Sınavı (MESEM öğrencileri) ----
   Dal butonları artık Ayarlar > Dallar'dan (S.dalTanimlari) geliyor —
   bir dal yeniden adlandırılırsa veya yeni bir dal eklenirse burada da
   görünür. activeKuDal, mevcut kayıtlarla (S.kalfalikUstalik.kayitlar[].dal)
   uyumlu kalsın diye hâlâ eski kodu ("MBO"/"BMI") saklıyor — bkz.
   dalTanimindanEskiDalKodu(). */
let activeKuTur = "kalfalik";
let activeKuDal = "MBO";
function setKuTur(t) { activeKuTur = t; renderMain(); }
function setKuDal(d) { activeKuDal = d; renderMain(); }
function kuDalSecenekleri() {
  return S.dalTanimlari.map(dt => ({ id: dalTanimindanEskiDalKodu(dt.id), label: dt.ad })).filter(d => d.id);
}
function viewKalfalikUstalik() {
  const turlar = [{ id: "kalfalik", label: "Kalfalık Sınavı" }, { id: "ustalik", label: "Ustalık Sınavı" }];
  const dallar = kuDalSecenekleri();
  if (!dallar.some(d => d.id === activeKuDal)) activeKuDal = dallar[0] ? dallar[0].id : "MBO";
  const turBar = `<div class="row no-print" style="flex-wrap:wrap;">${turlar.map(t => `<button class="btn ${t.id === activeKuTur ? 'primary' : ''}" onclick="setKuTur('${t.id}')">${t.label}</button>`).join("")}</div>`;
  const dalBar = `<div class="row no-print" style="flex-wrap:wrap;margin-top:6px;">${dallar.map(d => `<button class="btn ${d.id === activeKuDal ? 'primary' : ''}" onclick="setKuDal('${d.id}')">${escHtml(d.label)}</button>`).join("")}</div>`;
  const kayitlar = S.kalfalikUstalik.kayitlar.filter(k => k.tur === activeKuTur && k.dal === activeKuDal);
  const aktifDalAdi = (dallar.find(d => d.id === activeKuDal) || {}).label || DAL_LABELS[activeKuDal] || activeKuDal;
  const baslik = (activeKuTur === "kalfalik" ? "MESEM Kalfalık" : "MESEM Ustalık") + " Beceri Sınavı Değerlendirme Çizelgesi — " + aktifDalAdi;
  const dosyaAdi = baslik;
  return `
  <div class="card no-print">
    <h2>Kalfalık / Ustalık Sınavı</h2>
    <p class="small">MESEM (mesleki eğitim merkezi) öğrencilerinin Kalfalık ve Ustalık Beceri Sınavı değerlendirme çizelgesi. Meslek dalına ve sınav seviyesine göre öğrenci ekleyip işletme dönem notlarını, iş dosyası puanını ve sınav puanını girin — genel ortalama, beceri sınav puanı, yıl sonu notu ve sonuç MEB formülüyle otomatik hesaplanır.</p>
    ${turBar}
    ${dalBar}
    <div class="row" style="margin-top:8px;">
      <button class="btn primary" onclick="snEkleKayit('ku',{tur:activeKuTur,dal:activeKuDal})">Öğrenci Ekle</button>
      <button class="btn" onclick="snListedenTopluEkleModal('ku')">Öğrenci Listesinden Toplu Ekle</button>
    </div>
    ${snBelgeSeciciBar("ku")}
    ${belgeAracCubugu(dosyaAdi, true)}
  </div>
  ${activeSnBelge === "cizelge" ? snIsDosyasiKriterAciklamasi() : ""}
  <div class="print-area">
    ${activeSnBelge === "cizelge" ? belgeYazdirmaBasligi(baslik) + snRosterTablo("ku", kayitlar) : snEkBelgeGovde("ku", kayitlar, { tur: activeKuTur, dal: activeKuDal }, baslik)}
  </div>`;
}

/* ---- Beceri Sınavı (İşletmelerde Beceri Eğitimi — AMP 12. sınıf) ---- */
let activeBeceriSinif = "12-A";
function setBeceriSinif(s) { activeBeceriSinif = s; renderMain(); }
/* Bir sınıf adının Ayarlar > Dallar'daki güncel dal adını döndürür;
   eşleşme yoksa zamanlayıcının eski dal etiketine düşer. */
function sinifIcinDalAdi(sinifAdi, eskiKod) {
  const yeniDal = dalTanimiForSinifAdi(sinifAdi);
  return yeniDal ? yeniDal.ad : (DAL_LABELS[eskiKod] || eskiKod);
}
/* viewBeceriSinavi() ve aktifDalIcinEkle() aynı sınıf kaynağını kullanıyor
   — Aktif Dal süzgecine (dalFiltresi) dbfSiniflar() ile aynı desende
   (ayrıştırılamayan/belirsiz olan her zaman gösterilir) burada da saygı
   duyulsun diye tek bir yerden hesaplanıyor. */
function beceriSinavSiniflari() {
  const siniflarKaynagi = S.classes.filter(c => c.grade === 12 && !c.excludeFromDistribution);
  let siniflar = siniflarKaynagi.length ? siniflarKaynagi.map(c => ({ id: c.name, dal: c.dal })) : [{ id: "12-A", dal: "MBO" }, { id: "12-B", dal: "BMI" }];
  if (dalFiltresi !== "ALL") {
    const filtreli = siniflar.filter(s => {
      const dal = dalTanimiForSinifAdi(s.id);
      return !dal || dal.id === dalFiltresi;
    });
    if (filtreli.length) siniflar = filtreli;
  }
  return siniflar;
}
function viewBeceriSinavi() {
  const siniflar = beceriSinavSiniflari();
  if (!siniflar.some(s => s.id === activeBeceriSinif)) activeBeceriSinif = siniflar[0].id;
  const aktifSinifTanimi = siniflar.find(s => s.id === activeBeceriSinif) || siniflar[0];
  const sinifBar = `<div class="row no-print" style="flex-wrap:wrap;">${sekmeDropdown("beceri-sinif", siniflar.map(s => ({ value: s.id, label: s.id + " — " + sinifIcinDalAdi(s.id, s.dal) })), activeBeceriSinif, "setBeceriSinif('{v}')")}</div>`;
  const kayitlar = S.beceriSinavi.kayitlar.filter(k => k.sinif === activeBeceriSinif);
  const baslik = "İşletmelerde Beceri Eğitimi Yıl Sonu Beceri Sınavı Değerlendirme Çizelgesi — " + activeBeceriSinif + " — " + sinifIcinDalAdi(aktifSinifTanimi.id, aktifSinifTanimi.dal);
  const dosyaAdi = baslik;
  return `
  <div class="card no-print">
    <h2>Beceri Sınavı</h2>
    <p class="small">İşletmelerde beceri eğitimi gören 12. sınıf (AMP) öğrencilerinin yıl sonu beceri sınavı değerlendirme çizelgesi. Sınıfa göre öğrenci ekleyip işletme dönem notlarını, iş dosyası puanını ve sınav puanını girin — genel ortalama, beceri sınav puanı, yıl sonu notu ve sonuç MEB formülüyle otomatik hesaplanır.</p>
    ${sinifBar}
    <div class="row" style="margin-top:8px;">
      <button class="btn primary" onclick="snEkleKayit('bs',{sinif:activeBeceriSinif,dal:aktifDalIcinEkle()})">Öğrenci Ekle</button>
      <button class="btn" onclick="snListedenTopluEkleModal('bs')">Öğrenci Listesinden Toplu Ekle</button>
    </div>
    ${snBelgeSeciciBar("bs")}
    ${belgeAracCubugu(dosyaAdi, true)}
  </div>
  ${activeSnBelge === "cizelge" ? snIsDosyasiKriterAciklamasi() : ""}
  <div class="print-area">
    ${activeSnBelge === "cizelge" ? belgeYazdirmaBasligi(baslik) + snRosterTablo("bs", kayitlar) : snEkBelgeGovde("bs", kayitlar, { sinif: activeBeceriSinif, dal: aktifSinifTanimi.dal }, baslik)}
  </div>`;
}
function aktifDalIcinEkle() {
  const siniflar = beceriSinavSiniflari();
  const t = siniflar.find(s => s.id === activeBeceriSinif);
  return t ? t.dal : "MBO";
}

/* ============================================================
   SORUMLULUK SINAVI (ayrı, serbest modül)
   Gönderilen gerçek "Sorumluluk Sınavı Değerlendirme Formu" örneklerinden
   (CNC Tornalama, Matkap Bileme, İşletmelerde Mesleki Eğitim 9/10) alınan
   yapı: Beceri Sınavı'yla aynı AİLEDEN (kriter+puan tablosu, cevap
   anahtarı, GEÇTİ/KALDI, komisyon imzası) ama kasıtlı olarak Beceri
   Sınavı'nın kendi kodunu/verisini PAYLAŞMIYOR — Beceri Sınavı yıl sonu,
   12. sınıf (AMP) özelinde sabit bir akışken, Sorumluluk Sınavı HERHANGİ
   bir ders/konu için, istenildiği zaman, tek bir öğrenciye uygulanan ayrı
   bir değerlendirme; aynı koda bağlamak ikisini de kırılgan hale getirirdi.
   ============================================================ */
function sorumlulukSinaviById(id) { return S.sorumlulukSinavlari.find(x => x.id === id); }
let activeSorumlulukSinavId = null;
function addSorumlulukSinaviModal() {
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:400px;">
        <h3>Yeni Sorumluluk Sınavı</h3>
        <label class="small">Ders Adı</label><input type="text" id="ss-ders" style="width:100%" placeholder="örn. Bilgisayar Kontrollü Üretim (CNC/CAM)">
        <label class="small">Öğrenci Adı Soyadı</label><input type="text" id="ss-ogrenci" style="width:100%">
        <label class="small">Sınıf / Şube</label><input type="text" id="ss-sinif" style="width:100%" placeholder="örn. AMP - 12 / B">
        <label class="small">Okul Numarası</label><input type="text" id="ss-okulno" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="saveNewSorumlulukSinavi()">Oluştur</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewSorumlulukSinavi() {
  const ogrenciAdi = document.getElementById("ss-ogrenci").value.trim();
  if (!ogrenciAdi) { alert("Öğrenci adı girin."); return; }
  const sn = {
    id: uid("ss"),
    dersAdi: document.getElementById("ss-ders").value.trim(),
    ogrenciAdi, sinifSube: document.getElementById("ss-sinif").value.trim(), okulNo: document.getElementById("ss-okulno").value.trim(),
    sinavTarihi: "", sinavSaati: "", sinavKonusu: "", sinavSuresi: "", ogrenmeBirimi: "", donem: "", aracGerecler: "",
    islemSirasi: "", kriterler: [], cevapAnahtari: "", komisyonUyesi1: "", komisyonUyesi2: "", komisyonBaskani: S.kurumBilgileri.mudurAdi || "", sonuc: ""
  };
  S.sorumlulukSinavlari.push(sn);
  activeSorumlulukSinavId = sn.id;
  save(); closeModal(); renderMain();
}
function deleteSorumlulukSinavi(id) {
  if (!confirm("Bu sorumluluk sınavı kaydı silinsin mi? Bu işlem geri alınamaz.")) return;
  S.sorumlulukSinavlari = S.sorumlulukSinavlari.filter(x => x.id !== id);
  if (activeSorumlulukSinavId === id) activeSorumlulukSinavId = null;
  save(); renderMain();
}
function selectSorumlulukSinavi(id) { activeSorumlulukSinavId = id; renderMain(); }
function updateSorumlulukSinaviAlan(id, field, value) {
  const sn = sorumlulukSinaviById(id);
  if (sn) sn[field] = value;
  save(); renderMain();
}
function ssKriterEkle(id) {
  const sn = sorumlulukSinaviById(id);
  if (!sn) return;
  sn.kriterler.push({ id: uid("ssk"), kriter: "", aciklama: "", takdirEdilenPuan: "", alinanPuan: "" });
  save(); renderMain();
}
function ssKriterGuncelle(id, kriterId, field, value) {
  const sn = sorumlulukSinaviById(id);
  const k = sn && sn.kriterler.find(x => x.id === kriterId);
  if (k) k[field] = value;
  save(); renderMain();
}
function ssKriterSil(id, kriterId) {
  const sn = sorumlulukSinaviById(id);
  if (!sn) return;
  sn.kriterler = sn.kriterler.filter(x => x.id !== kriterId);
  save(); renderMain();
}
function ssToplamPuanlar(sn) {
  let takdir = 0, alinan = 0;
  sn.kriterler.forEach(k => {
    const t = parseFloat(String(k.takdirEdilenPuan).replace(",", "."));
    const a = parseFloat(String(k.alinanPuan).replace(",", "."));
    if (!isNaN(t)) takdir += t;
    if (!isNaN(a)) alinan += a;
  });
  return { takdir, alinan };
}
function renderSorumlulukSinaviDetay(sn) {
  const k = S.kurumBilgileri;
  const { takdir, alinan } = ssToplamPuanlar(sn);
  const kriterRows = sn.kriterler.map(kr => `
    <tr>
      <td class="no-print"><input type="text" style="width:100%" value="${escHtml(kr.kriter)}" onchange="ssKriterGuncelle('${sn.id}','${kr.id}','kriter',this.value)"></td>
      <td class="print-only-cell">${escHtml(kr.kriter)}</td>
      <td class="no-print"><textarea rows="2" style="width:100%" onchange="ssKriterGuncelle('${sn.id}','${kr.id}','aciklama',this.value)">${escHtml(kr.aciklama)}</textarea></td>
      <td class="print-only-cell">${escHtml(kr.aciklama)}</td>
      <td class="no-print"><input type="number" style="width:60px;text-align:center;" value="${escHtml(kr.takdirEdilenPuan)}" onchange="ssKriterGuncelle('${sn.id}','${kr.id}','takdirEdilenPuan',this.value)"></td>
      <td class="print-only-cell" style="text-align:center;">${escHtml(kr.takdirEdilenPuan)}</td>
      <td class="no-print"><input type="number" style="width:60px;text-align:center;" value="${escHtml(kr.alinanPuan)}" onchange="ssKriterGuncelle('${sn.id}','${kr.id}','alinanPuan',this.value)"></td>
      <td class="print-only-cell" style="text-align:center;">${escHtml(kr.alinanPuan)}</td>
      <td class="no-print"><button class="btn danger" onclick="ssKriterSil('${sn.id}','${kr.id}')">Sil</button></td>
    </tr>`).join("");
  const metaSatir = (label, field, value, placeholder) => `
    <tr><td><b>${label}</b></td><td class="no-print"><input type="text" style="width:100%" value="${escHtml(value)}" placeholder="${placeholder || ''}" onchange="updateSorumlulukSinaviAlan('${sn.id}','${field}',this.value)"></td><td class="print-only-cell">${escHtml(value || '—')}</td></tr>`;
  return `
  <div style="text-align:center;margin-bottom:10px;">
    <div style="font-weight:700;">${escHtml((k.okulAdi || "").toLocaleUpperCase("tr-TR"))} MÜDÜRLÜĞÜ</div>
    <div style="font-weight:700;">${escHtml(S.akademikTakvim ? S.akademikTakvim.ogretimYili : "")} EĞİTİM-ÖĞRETİM YILI — ${escHtml((k.alanAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">${escHtml((sn.dersAdi || "").toLocaleUpperCase("tr-TR"))} DERSİ SORUMLULUK SINAVI DEĞERLENDİRME FORMU</div>
  </div>
  <table style="margin-bottom:12px;">
    <tr><td><b>Öğrencinin Adı Soyadı</b></td><td class="no-print"><input type="text" style="width:100%" value="${escHtml(sn.ogrenciAdi)}" onchange="updateSorumlulukSinaviAlan('${sn.id}','ogrenciAdi',this.value)"></td><td class="print-only-cell">${escHtml(sn.ogrenciAdi)}</td></tr>
    ${metaSatir("Sınıf / Şube", "sinifSube", sn.sinifSube, "örn. AMP - 12 / B")}
    ${metaSatir("Okul Numarası", "okulNo", sn.okulNo)}
    ${metaSatir("Sınav Tarihi", "sinavTarihi", sn.sinavTarihi, "gg.aa.yyyy")}
    ${metaSatir("Sınav Saati", "sinavSaati", sn.sinavSaati)}
    ${metaSatir("Sınav Konusu", "sinavKonusu", sn.sinavKonusu)}
    ${metaSatir("Sınav Süresi", "sinavSuresi", sn.sinavSuresi, "örn. 40 Dakika")}
    ${metaSatir("Öğrenme Birimi", "ogrenmeBirimi", sn.ogrenmeBirimi)}
    ${metaSatir("Dönem", "donem", sn.donem)}
    ${metaSatir("Kullanılacak Araç Gereçler", "aracGerecler", sn.aracGerecler)}
  </table>
  <h3>İşlem Sırası</h3>
  <textarea class="no-print" rows="5" style="width:100%;" placeholder="1. ...&#10;2. ...&#10;3. ..." onchange="updateSorumlulukSinaviAlan('${sn.id}','islemSirasi',this.value)">${escHtml(sn.islemSirasi)}</textarea>
  <div class="print-only" style="white-space:pre-wrap;margin-top:6px;">${escHtml(sn.islemSirasi || '—')}</div>
  <h3 style="margin-top:14px;">Değerlendirme Çizelgesi</h3>
  <table><thead><tr><th>Değerlendirme Kriteri</th><th>Açıklama</th><th>Takdir Edilen Puan</th><th>Alınan Puan</th><th class="no-print"></th></tr></thead>
  <tbody>${kriterRows || `<tr><td colspan="5" class="small">Henüz kriter eklenmedi.</td></tr>`}
  <tr><td colspan="2" style="text-align:right;font-weight:700;">TOPLAM</td><td style="text-align:center;font-weight:700;">${takdir}</td><td style="text-align:center;font-weight:700;">${alinan}</td><td class="no-print"></td></tr>
  </tbody></table>
  <div class="row no-print" style="margin-top:6px;"><button class="btn" onclick="ssKriterEkle('${sn.id}')">Kriter Ekle</button></div>
  ${takdir > 0 && takdir !== 100 ? `<p class="small no-print" style="color:var(--warn);">Not: Takdir edilen puanların toplamı 100 değil (${takdir}) — gerçek belgelerde her zaman 100 olmalı, kontrol edin.</p>` : ""}
  <div class="row no-print" style="margin-top:14px;align-items:center;">
    <label class="small" style="font-weight:600;">Sınav Sonucu:</label>
    <select onchange="updateSorumlulukSinaviAlan('${sn.id}','sonuc',this.value)">
      <option value="" ${sn.sonuc === "" ? "selected" : ""}>— seçilmedi —</option>
      <option value="GEÇTİ" ${sn.sonuc === "GEÇTİ" ? "selected" : ""}>GEÇTİ</option>
      <option value="KALDI" ${sn.sonuc === "KALDI" ? "selected" : ""}>KALDI</option>
    </select>
    <span class="small">(Alınan toplam puan: ${alinan})</span>
  </div>
  <p class="print-only" style="margin-top:10px;font-weight:700;">SINAV SONUCU: ${sn.sonuc === "GEÇTİ" ? "GEÇTİ ☑ &nbsp;&nbsp; KALDI ☐" : sn.sonuc === "KALDI" ? "GEÇTİ ☐ &nbsp;&nbsp; KALDI ☑" : "GEÇTİ ☐ &nbsp;&nbsp; KALDI ☐"} &nbsp;&nbsp; Sınav Notu: ${alinan}</p>
  <h3 style="margin-top:14px;">Cevap Anahtarı</h3>
  <textarea class="no-print" rows="5" style="width:100%;" placeholder="Sınavın cevap anahtarını/doğru çözüm yolunu buraya yazın." onchange="updateSorumlulukSinaviAlan('${sn.id}','cevapAnahtari',this.value)">${escHtml(sn.cevapAnahtari)}</textarea>
  <div class="print-only" style="white-space:pre-wrap;margin-top:6px;">${escHtml(sn.cevapAnahtari || '—')}</div>
  <table style="width:100%;border:none;margin-top:24px;"><colgroup><col style="width:34%"><col style="width:33%"><col style="width:33%"></colgroup><tr>
    <td style="border:none;">
      <label class="small no-print">Sınav Komisyonu Üyesi</label>
      <div class="no-print"><input type="text" style="width:160px" value="${escHtml(sn.komisyonUyesi1)}" onchange="updateSorumlulukSinaviAlan('${sn.id}','komisyonUyesi1',this.value)"></div>
      <div style="margin-top:8px;font-weight:600;">${escHtml(sn.komisyonUyesi1 || '')}</div>
      <div class="small">Sınav Komisyonu Üyesi</div>
    </td>
    <td style="border:none;">
      <label class="small no-print">Sınav Komisyonu Üyesi</label>
      <div class="no-print"><input type="text" style="width:160px" value="${escHtml(sn.komisyonUyesi2)}" onchange="updateSorumlulukSinaviAlan('${sn.id}','komisyonUyesi2',this.value)"></div>
      <div style="margin-top:8px;font-weight:600;">${escHtml(sn.komisyonUyesi2 || '')}</div>
      <div class="small">Sınav Komisyonu Üyesi</div>
    </td>
    <td style="border:none;text-align:right;">
      <div style="margin-top:28px;font-weight:600;">${escHtml(sn.komisyonBaskani || k.mudurAdi || '')}</div>
      <div class="small">Komisyon Başkanı / Okul Müdürü</div>
    </td>
  </tr></table>`;
}
function viewSorumlulukSinavi() {
  const entries = S.sorumlulukSinavlari.slice().sort((a, b) => (a.sinifSube || "").localeCompare(b.sinifSube || "", "tr") || (a.ogrenciAdi || "").localeCompare(b.ogrenciAdi || "", "tr"));
  if (entries.length && !entries.some(e => e.id === activeSorumlulukSinavId)) activeSorumlulukSinavId = entries[0].id;
  if (!entries.length) activeSorumlulukSinavId = null;
  const active = sorumlulukSinaviById(activeSorumlulukSinavId);
  const listHtml = entries.length === 0 ? "" : `
    <div class="card no-print">
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("ss", entries.map(e => ({ value: e.id, label: e.ogrenciAdi + (e.dersAdi ? " · " + e.dersAdi : "") + (e.sinifSube ? " · " + e.sinifSube : "") })), activeSorumlulukSinavId, "selectSorumlulukSinavi('{v}')")}
      </div>
    </div>`;
  const dosyaAdi = active ? "Sorumluluk Sınavı - " + active.ogrenciAdi + (active.dersAdi ? " - " + active.dersAdi : "") : "Sorumluluk Sınavı";
  const content = active ? renderSorumlulukSinaviDetay(active) : `<div class="card small" style="text-align:center;padding:30px 20px;">Henüz bir sorumluluk sınavı oluşturulmadı. "Yeni Sorumluluk Sınavı" ile başlayın.</div>`;
  return `
  <div class="card no-print">
    <h2>Sorumluluk Sınavı</h2>
    <p class="small">Herhangi bir ders/konu için, istediğiniz zaman tek bir öğrenciye uygulanan sorumluluk/telafi sınavı değerlendirme formu. Kriterleri siz tanımlarsınız (takdir edilen puanların toplamı 100 olmalı), alınan puanları girdikçe toplam otomatik hesaplanır; cevap anahtarı ve işlem sırası serbest metin olarak yazılır.</p>
    <div class="row">
      <button class="btn primary" onclick="addSorumlulukSinaviModal()">Yeni Sorumluluk Sınavı</button>
      ${active ? `<button class="btn danger" onclick="deleteSorumlulukSinavi('${active.id}')">Bu Kaydı Sil</button>` : ""}
    </div>
    ${active ? belgeAracCubugu(dosyaAdi) : ""}
  </div>
  ${listHtml}
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    <div class="card" style="overflow-x:auto;">${content}</div>
  </div>`;
}
function beceriKomisyonKararKarti(sinif, dal) {
  const k = S.kurumBilgileri;
  const ogretimYili = S.akademikTakvim ? S.akademikTakvim.ogretimYili : "";
  return `
  <div style="text-align:center;margin-bottom:12px;">
    <div style="font-weight:700;">${escHtml((k.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">BECERİ SINAVI KOMİSYONU KARAR TUTANAĞI</div>
  </div>
  <table style="margin-bottom:12px;">
    <tr><td><b>Sınıf</b></td><td>${escHtml(sinif || '-')}</td><td><b>Alan/Dal</b></td><td>${escHtml(dal ? (DAL_LABELS[dal] || dal) : '-')}</td></tr>
    <tr><td><b>Eğitim Yılı</b></td><td>${escHtml(ogretimYili || '-')}</td><td><b>Sınav Türü</b></td><td>Yazılı (Çoktan Seçmeli)</td></tr>
  </table>
  <p class="small" style="margin-bottom:14px;">${escHtml(k.okulAdi)} ${escHtml(k.alanAdi)} ${escHtml(dal ? (DAL_LABELS[dal] || dal) + " Dalı" : "")} ${escHtml(sinif)} sınıfı öğrencilerinin ${escHtml(ogretimYili)} Eğitim-Öğretim Yılı İşletmelerde Beceri Eğitimi Yıl Sonu Beceri Sınavının, Millî Eğitim Bakanlığı Ortaöğretim Kurumları Yönetmeliği'nin 46. maddesinin 1. fıkrası hükmü uyarınca komisyonumuzun takdir yetkisi dahilinde yazılı sınav biçiminde yapılmasına; söz konusu sınavın 9, 10, 11 ve 12. sınıf öğretim programlarını kapsayan konulardan oluşan 50 (elli) soruluk çoktan seçmeli (4 şıklı) olarak uygulanmasına ve değerlendirmenin 100 (yüz) tam puan üzerinden yapılmasına komisyonumuzca oybirliği ile karar verilmiştir.</p>
  <p class="small" style="margin-bottom:20px;">Dayanak: MEB Ortaöğretim Kurumları Yönetmeliği Madde 46/1 — "Bu sınav, dersin özelliğine göre komisyonca alınacak karar doğrultusunda uygulamalı ve/veya yazılı olarak yapılır."</p>
  <p class="small no-print">İmza için Ayarlar &gt; İmza Sirküsü'nden komisyon üyelerini ekleyip belgeyi yazdırırken elle tamamlayabilirsiniz; aşağıdaki alan şefi/okul müdürü bilgileri Ayarlar'dan otomatik gelir.</p>
  <table style="width:100%;border:none;margin-top:20px;"><colgroup><col style="width:50%"><col style="width:50%"></colgroup><tr>
    <td style="border:none;">
      <div style="margin-top:24px;font-weight:600;">${escHtml(k.alanSefiAdi || "")}</div>
      <div>${escHtml(k.alanSefiUnvani || "Alan Şefi")}</div>
    </td>
    <td style="border:none;text-align:right;">
      <div>Komisyon Başkanı</div>
      <div style="margin-top:24px;font-weight:600;">${escHtml(k.mudurAdi || "")}</div>
      <div>Okul Müdürü</div>
    </td>
  </tr></table>`;
}

/* ---- Kalfalık/Ustalık ve Beceri Sınavı için ek resmi belgeler ----
   Gönderilen gerçek sınav evraklarından (Sınav Tutanağı, Sınav Sonuç
   Tutanağı, Sarf/Not Çizelgesi) yola çıkılarak eklendi. Sınav Tutanağı
   oturum bazlı (tur+dal ya da sınıf) ayrı bir kayıt tutar; katılan/
   başarılı/başarısız sayıları çizelgedeki kayıtlardan otomatik
   hesaplanır, saat bilgileri elle girilir. Sınav Sonuç Tutanağı'ndaki
   3 değerlendirici puanı girildiğinde ortalaması otomatik olarak
   çizelgedeki Sınav Puanı'na işlenir — aynı bilgiyi iki yerde ayrı ayrı
   girmeye gerek kalmaz. */
let activeSnBelge = "cizelge";
function setSnBelge(id) { activeSnBelge = id; renderMain(); }
function snBelgeSeciciBar(kind) {
  const secenekler = [
    { id: "cizelge", label: "Değerlendirme Çizelgesi" },
    { id: "tutanak", label: "Sınav Tutanağı" },
    { id: "sonuc-tutanak", label: "Sınav Sonuç Tutanağı" },
    { id: "sarf-not", label: "Sarf / Not Çizelgesi" },
    { id: "is-dosyasi", label: "İş Dosyası Derecelendirme" },
    { id: "aday-gelmedi", label: "Aday Gelmedi Tutanağı" },
    { id: "not-fisi", label: "Not Fişi" },
    { id: "sinav-kagidi", label: "Sınav Kağıdı (Uygulama Sorusu)" }
  ];
  if (kind === "bs") secenekler.push({ id: "komisyon-karar", label: "Komisyon Karar Tutanağı" });
  return `<div class="row no-print" style="flex-wrap:wrap;">${secenekler.map(s => `<button class="btn ${s.id === activeSnBelge ? 'primary' : ''}" onclick="setSnBelge('${s.id}')">${s.label}</button>`).join("")}</div>`;
}
function sinavTutanagiAnahtari(kind, ekAlanlar) {
  return kind === "ku" ? "ku|" + ekAlanlar.tur + "|" + ekAlanlar.dal : "bs|" + ekAlanlar.sinif;
}
function sinavTutanagiOlusturVeyaGetir(kind, ekAlanlar) {
  const anahtar = sinavTutanagiAnahtari(kind, ekAlanlar);
  let t = S.sinavTutanaklari.find(x => sinavTutanagiAnahtari(x.kind, x) === anahtar);
  if (!t) {
    t = Object.assign({ id: uid("st"), kind,
      ogretimYili: S.akademikTakvim ? S.akademikTakvim.ogretimYili : "", sinavDonemi: "", sinavTarihi: "", dersinAdi: "",
      komisyonToplanmaSaati: "", hazirlikSaati: "", sinavBaslamaSaati: "", katilmayanSayisi: "",
      kullanilanKagitSayisi: "", sinavBitisSaati: "", degerlendirmeTarihSaati: "" }, ekAlanlar);
    S.sinavTutanaklari.push(t);
  }
  return t;
}
function updateSinavTutanagiAlan(id, alan, value) {
  const t = S.sinavTutanaklari.find(x => x.id === id);
  if (!t) return;
  t[alan] = value;
  save();
}
function snImzaBlogu(baslikSayisi) {
  const k = S.kurumBilgileri;
  const hucreler = new Array(baslikSayisi).fill(0).map((_, i) => i === 0 ? `<td>${escHtml(k.mudurAdi)}</td>` : `<td>…………………..</td>`).join("");
  const etiketler = ["Sınav Kom. Bşk.", "Üye", "Üye", "Üye", "Üye"].slice(0, baslikSayisi);
  return `<table style="margin-top:10px;"><tr>${etiketler.map(e => `<th>${e}</th>`).join("")}</tr><tr>${hucreler}</tr><tr><td colspan="${baslikSayisi}" class="small">Okul/Kurum Müdürü</td></tr></table>`;
}
function renderSinavTutanagi(kind, kayitlar, t, baslik) {
  const katilan = kayitlar.length;
  const basarili = kayitlar.filter(k => snKayitHesapla(k).sonuc === "BAŞARILI").length;
  const basarisiz = kayitlar.filter(k => snKayitHesapla(k).sonuc === "BAŞARISIZ").length;
  const devamsiz = kayitlar.filter(k => k.kod === "D").length;
  const alan = (etiket, field, w) => `<tr><td>${etiket}</td><td class="no-print"><input type="text" value="${escHtml(t[field])}" style="width:${w || 140}px" onchange="updateSinavTutanagiAlan('${t.id}','${field}',this.value)"></td><td class="print-only-cell">${escHtml(t[field] || '…')}</td></tr>`;
  return `
  <div style="text-align:center;margin-bottom:10px;">
    <div style="font-weight:700;">${escHtml((S.kurumBilgileri.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">SINAV TUTANAĞI</div>
  </div>
  <table style="margin-bottom:10px;">
    ${alan("Öğretim Yılı", "ogretimYili")}
    <tr><td>Sınav Seviyesi</td><td colspan="2">${escHtml(baslik)}</td></tr>
    ${alan("Sınav Dönemi", "sinavDonemi")}
    ${alan("Sınav Tarihi", "sinavTarihi")}
    ${alan("Dersin Adı", "dersinAdi", 220)}
  </table>
  <h3>Sınav Hazırlığı</h3>
  <table style="margin-bottom:10px;">
    ${alan("Sınav Komisyonunun Toplandığı Saat", "komisyonToplanmaSaati", 90)}
    ${alan("Soruların ve Cevap Anahtarının Hazırlandığı Saat", "hazirlikSaati", 90)}
  </table>
  <p class="small">1- Sınav Komisyonu, Okul/Kurum Müdürünün başkanlığında toplanarak sınav sorularını ve cevap anahtarını hazırlamıştır.<br>2- Sınav soruları ve cevap anahtarı imzalanıp onaylandıktan sonra bir nüshaları sınav komisyon başkanlığına teslim edilmiştir.</p>
  ${snImzaBlogu(5)}
  <h3 style="margin-top:16px;">Sınav Başlama, Katılma ve Sınav Bilgileri</h3>
  <table style="margin-bottom:10px;">
    ${alan("Sınavın Başladığı Saat", "sinavBaslamaSaati", 90)}
    <tr><td>Sınava Katılan Öğrenci Sayısı</td><td colspan="2">${katilan}</td></tr>
    ${alan("Sınava Katılmayan Öğrenci Sayısı", "katilmayanSayisi", 60)}
    <tr><td>Toplam Öğrenci Sayısı</td><td colspan="2">${katilan}</td></tr>
    ${alan("Sınavda Kullanılan Kağıt Sayısı", "kullanilanKagitSayisi", 60)}
    ${alan("Sınavın Sona Erdiği Saat", "sinavBitisSaati", 90)}
  </table>
  ${snImzaBlogu(5)}
  <h3 style="margin-top:16px;">Değerlendirme</h3>
  <table style="margin-bottom:10px;">
    ${alan("Değerlendirmenin Yapıldığı Tarih ve Saat", "degerlendirmeTarihSaati", 140)}
    <tr><td>Başarılı Öğrenci Sayısı</td><td colspan="2">${basarili}</td></tr>
    <tr><td>Başarısız Öğrenci Sayısı</td><td colspan="2">${basarisiz}${devamsiz ? " (" + devamsiz + " devamsız dahil)" : ""}</td></tr>
    <tr><td>Toplam Öğrenci Sayısı</td><td colspan="2">${katilan}</td></tr>
  </table>
  <p class="small">1- Sınav Kağıtlarının Değerlendirilmesi Tamamlanmıştır.<br>2- Sınav Evrakları Komisyon Huzurunda Okul/Kurum Müdürlüğüne Teslim Edilmiştir.</p>
  ${snImzaBlogu(5)}`;
}
function renderSinavSonucTutanagi(kind, kayitlar, baslik) {
  let siraNo = 0;
  const satirlar = kayitlar.map(k => {
    siraNo++;
    const ort = snDegerlendiriciOrtalama(k);
    const yazi = ort !== null ? sayiYaziIleTr(Math.round(ort)) : "";
    const basariliMi = ort !== null && ort >= 50;
    return `<tr>
      <td>${siraNo}</td>
      <td>${escHtml(k.ad)} ${escHtml(k.soyad)}</td>
      <td><input class="no-print" type="text" value="${escHtml(k.degerlendirici1)}" style="width:44px;text-align:center;" onchange="snGuncelleDegerlendirici('${kind}','${k.id}','degerlendirici1',this.value)"><span class="print-only-inline">${escHtml(k.degerlendirici1 || '-')}</span></td>
      <td><input class="no-print" type="text" value="${escHtml(k.degerlendirici2)}" style="width:44px;text-align:center;" onchange="snGuncelleDegerlendirici('${kind}','${k.id}','degerlendirici2',this.value)"><span class="print-only-inline">${escHtml(k.degerlendirici2 || '-')}</span></td>
      <td><input class="no-print" type="text" value="${escHtml(k.degerlendirici3)}" style="width:44px;text-align:center;" onchange="snGuncelleDegerlendirici('${kind}','${k.id}','degerlendirici3',this.value)"><span class="print-only-inline">${escHtml(k.degerlendirici3 || '-')}</span></td>
      <td>${ort !== null ? ort : "-"}</td>
      <td>${escHtml(yazi)}</td>
      <td>${ort !== null ? (basariliMi ? "BAŞARILI" : "BAŞARISIZ") : "-"}</td>
    </tr>`;
  }).join("");
  return `
  <div style="text-align:center;margin-bottom:10px;">
    <div style="font-weight:700;">${escHtml((S.kurumBilgileri.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">SINAV SONUÇ TUTANAĞI — ${escHtml(baslik)}</div>
  </div>
  <table>
    <thead><tr><th>Sıra No</th><th>Adayın Adı Soyadı</th><th>1. Değ.</th><th>2. Değ.</th><th>3. Değ.</th><th colspan="2">Sınav Puanı</th><th>Sonuç</th></tr></thead>
    <tbody>${satirlar || `<tr><td colspan="8" class="small">Henüz aday yok.</td></tr>`}</tbody>
  </table>
  <p class="small" style="margin-top:10px;">En az 2 değerlendirici olması gerekir. Değerlendiricilerin verdiği puanların aritmetik ortalaması adayın sınav sonuç notudur. Kritik becerilerden başarılı olmak kaydıyla toplam 50 puan ve üzeri alanlar BAŞARILI sayılır.</p>
  <table style="margin-top:14px;"><tr><th>Değerlendirici</th><th>Adı Soyadı</th><th>İmzası</th></tr><tr><td>1</td><td></td><td></td></tr><tr><td>2</td><td></td><td></td></tr><tr><td>3</td><td></td><td></td></tr></table>`;
}
function renderSarfNotCizelgesi(kind, kayitlar, t, baslik) {
  let siraNo = 0;
  const satirlar = kayitlar.map(k => {
    siraNo++;
    return `<tr>
      <td>${siraNo}</td>
      <td><input class="no-print" type="text" value="${escHtml(k.tckn)}" style="width:100px;" onchange="snGuncelleAlan('${kind}','${k.id}','tckn',this.value)"><span class="print-only-inline">${escHtml(k.tckn || '-')}</span></td>
      <td>${escHtml(k.ad)} ${escHtml(k.soyad)}</td>
      <td><input class="no-print" type="text" value="${escHtml(k.kagitAdedi)}" style="width:44px;text-align:center;" onchange="snGuncelleAlan('${kind}','${k.id}','kagitAdedi',this.value)"><span class="print-only-inline">${escHtml(k.kagitAdedi || '-')}</span></td>
      <td>${escHtml(String(k.sinavPuani || '-'))}</td>
    </tr>`;
  }).join("");
  return `
  <div style="text-align:center;margin-bottom:10px;">
    <div style="font-weight:700;">${escHtml((S.kurumBilgileri.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">SINAV SARF / NOT ÇİZELGESİ</div>
  </div>
  <table style="margin-bottom:10px;">
    <tr><td>Dersin Adı</td><td colspan="2">${escHtml(baslik)}</td></tr>
    <tr><td>Sınav Tarihi/Saati</td><td class="no-print" colspan="2"><input type="text" value="${escHtml(t.sinavTarihi)}" style="width:140px;" onchange="updateSinavTutanagiAlan('${t.id}','sinavTarihi',this.value)"></td><td class="print-only-cell">${escHtml(t.sinavTarihi || '…')}</td></tr>
  </table>
  <table>
    <thead><tr><th>Sıra No</th><th>T.C. Kimlik No</th><th>Adayın Adı Soyadı</th><th>Kağıt Adedi</th><th>Sınav Notu</th></tr></thead>
    <tbody>${satirlar || `<tr><td colspan="5" class="small">Henüz aday yok.</td></tr>`}</tbody>
  </table>`;
}

/* ---- İş Dosyası (Staj Defteri) Derecelendirme Anahtarı ----
   Gerçek Is_Dosyasi_Derecelendirme_2025-2026.xlsx dosyalarından: aynı
   veri (isDosyasi.k1-4, aciklama) zaten ana çizelgede tutuluyor — burada
   sadece kendi başlığı, kriter açıklamaları, sınıf ortalaması ve imza
   bloğuyla bağımsız bir belge olarak yeniden dizilir. */
function renderIsDosyasiDerecelendirme(kind, kayitlar, baslik) {
  const dalEtiket = kayitlar.length ? (DAL_LABELS[kayitlar[0].dal] || kayitlar[0].dal) : "";
  const ogretimYili = S.akademikTakvim ? S.akademikTakvim.ogretimYili : "";
  let siraNo = 0;
  const toplamlar = [0, 0, 0, 0, 0];
  const rows = kayitlar.map(k => {
    siraNo++;
    const puanlar = ["k1", "k2", "k3", "k4"].map(f => snSayi(k.isDosyasi[f]) || 0);
    const toplam = snIsDosyasiPuani(k);
    puanlar.forEach((v, i) => { toplamlar[i] += v; });
    toplamlar[4] += toplam;
    const hucre = (f) => `<td><input class="no-print" type="text" value="${escHtml(k.isDosyasi[f])}" style="width:40px;text-align:center;" onchange="snGuncelleAlan('${kind}','${k.id}','isDosyasi.${f}',this.value)"><span class="print-only-inline">${escHtml(k.isDosyasi[f])}</span></td>`;
    return `<tr>
      <td>${siraNo}</td>
      <td>${escHtml(k.ogrenciNo)}</td>
      <td>${escHtml(k.ad)}</td>
      <td>${escHtml(k.soyad)}</td>
      ${hucre("k1")}${hucre("k2")}${hucre("k3")}${hucre("k4")}
      <td style="font-weight:600;">${toplam}</td>
      <td><input class="no-print" type="text" value="${escHtml(k.aciklama)}" style="width:110px;" onchange="snGuncelleAlan('${kind}','${k.id}','aciklama',this.value)"><span class="print-only-inline">${escHtml(k.aciklama)}</span></td>
    </tr>`;
  }).join("");
  const n = kayitlar.length || 1;
  const ort = toplamlar.map(t => (t / n).toFixed(2));
  return `
  <div style="text-align:center;margin-bottom:10px;">
    <div style="font-weight:700;">${escHtml((S.kurumBilgileri.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-weight:700;">${escHtml((S.kurumBilgileri.alanAdi || "").toLocaleUpperCase("tr-TR"))}${dalEtiket ? " — " + escHtml(dalEtiket) + " DALI" : ""}</div>
    <div style="font-weight:700;">İŞ DOSYASI (STAJ DEFTERİ) DERECELENDİRME ANAHTARI — ${escHtml(ogretimYili)} EĞİTİM-ÖĞRETİM YILI</div>
  </div>
  <p class="small">${escHtml(baslik)}</p>
  <table style="font-size:10.5px;">
    <thead>
      <tr><th rowspan="2">Sıra<br>No</th><th rowspan="2">Öğrenci<br>No</th><th rowspan="2">Adı</th><th rowspan="2">Soyadı</th>
      <th>Kriter 1<br>Sayfa Düzeni ve Temizliği (Max: 25)</th><th>Kriter 2<br>Teknik Resim ve Çizim Kuralları (Max: 25)</th><th>Kriter 3<br>Yapılan İşlerin Anlatımı (Max: 25)</th><th>Kriter 4<br>Usta Öğretici İmzaları (Max: 25)</th>
      <th rowspan="2">TOPLAM<br>(Max: 100)</th><th rowspan="2">Açıklama /<br>Komisyon Notu</th></tr>
      <tr></tr>
    </thead>
    <tbody>${rows || `<tr><td colspan="10" class="small">Henüz öğrenci yok.</td></tr>`}
    <tr style="font-weight:700;"><td colspan="4">SINIF ORTALAMASI</td><td>${ort[0]}</td><td>${ort[1]}</td><td>${ort[2]}</td><td>${ort[3]}</td><td>${ort[4]}</td><td></td></tr>
    </tbody>
  </table>
  <div class="small" style="margin-top:10px;">
    <p><b>Kriter 1 — Sayfa Düzeni ve Temizliği:</b> 0-5 Çok dağınık ve kirli · 6-12 Kısmen düzenli · 13-19 Büyük ölçüde düzenli · 20-24 Düzenli ve temiz · 25 Mükemmel düzen</p>
    <p><b>Kriter 2 — Teknik Resim ve Çizim Kuralları:</b> 0-5 Hiç kural yok · 6-12 Kısmen uygun · 13-19 Büyük ölçüde uygun · 20-24 Kurallara uygun · 25 Tam ve eksiksiz</p>
    <p><b>Kriter 3 — Yapılan İşlerin Anlatımı:</b> 0-5 Yok / çok yetersiz · 6-12 Kısmen açıklama var · 13-19 Yeterli açıklama · 20-24 Detaylı anlatım · 25 Eksiksiz ve detaylı</p>
    <p><b>Kriter 4 — Usta Öğretici İmzaları:</b> 0-5 İmza çok eksik · 6-12 Kısmen imzalı · 13-19 Büyük bölümü imzalı · 20-24 Neredeyse tamamı · 25 Tamamı imzalı</p>
  </div>
  ${snImzaBlogu(3)}`;
}

/* ---- Sınav Yapılamadığına İlişkin Tutanak (Aday Gelmedi) ----
   TUTANAK ADAY GELMEDİ.doc gerçek şablonundan birebir. ---- */
function adayGelmediTutanagiOlusturVeyaGetir(kind, ekAlanlar) {
  const anahtar = sinavTutanagiAnahtari(kind, ekAlanlar);
  let t = S.adayGelmediTutanaklari.find(x => sinavTutanagiAnahtari(x.kind, x) === anahtar);
  if (!t) {
    t = Object.assign({ id: uid("agt"), kind,
      ogretimYili: S.akademikTakvim ? S.akademikTakvim.ogretimYili : "", sinavDonemi: "", sinavTarihi: "", dersinAdi: "",
      sinavCesidi: "Yazılı", toplanmaTarihi: "", toplanmaGunu: "", toplanmaSaati: "", beklemeSaati: "" }, ekAlanlar);
    S.adayGelmediTutanaklari.push(t);
  }
  return t;
}
function updateAdayGelmediAlan(id, alan, value) {
  const t = S.adayGelmediTutanaklari.find(x => x.id === id);
  if (!t) return;
  t[alan] = value;
  save();
}
function setAdayGelmediCesidi(id, value) {
  const t = S.adayGelmediTutanaklari.find(x => x.id === id);
  if (!t) return;
  t.sinavCesidi = value;
  save(); renderMain();
}
function renderAdayGelmediTutanagi(kind, ekAlanlar, dalEtiket) {
  const t = adayGelmediTutanagiOlusturVeyaGetir(kind, ekAlanlar);
  const alan = (etiket, field, w) => `<tr><td>${etiket}</td><td class="no-print"><input type="text" value="${escHtml(t[field])}" style="width:${w || 160}px" onchange="updateAdayGelmediAlan('${t.id}','${field}',this.value)"></td><td class="print-only-cell">${escHtml(t[field] || '…')}</td></tr>`;
  const sinavAdi = kind === "ku"
    ? "Kalfalık-Ustalık Denklik (" + (t.sinavDonemi || "……………") + " Dönemi)"
    : "İşletmelerde Beceri Eğitimi Yıl Sonu Beceri Sınavı";
  const cesitler = ["Yazılı", "Sözlü", "Uygulama"];
  const turEtiket = kind === "ku" ? (ekAlanlar.tur === "ustalik" ? "USTALIK" : "KALFALIK") : "BECERİ SINAVI";
  return `
  <div style="text-align:center;margin-bottom:14px;">
    <div style="font-weight:700;">SINAV YAPILAMADIĞINA İLİŞKİN TUTANAK</div>
  </div>
  <table style="margin-bottom:14px;">
    <tr><td>Okulun Adı</td><td colspan="2">${escHtml(S.kurumBilgileri.okulAdi)}</td></tr>
    ${alan("Öğretim Yılı", "ogretimYili")}
    ${alan("Sınav Dönemi", "sinavDonemi")}
    ${alan("Sınav Tarihi", "sinavTarihi")}
    <tr><td>Sınavın Adı</td><td colspan="2">${escHtml(sinavAdi)}</td></tr>
    ${alan("Sınavı Yapılacak Dersin Adı", "dersinAdi", 220)}
    <tr><td>Sınavın Çeşidi</td><td colspan="2" class="no-print">${cesitler.map(c => `<button class="btn ${t.sinavCesidi === c ? 'primary' : ''}" style="padding:4px 9px;font-size:11px;margin-right:4px;" onclick="setAdayGelmediCesidi('${t.id}','${c}')">${c}</button>`).join("")}</td>
    <td class="print-only-cell">${cesitler.map(c => (t.sinavCesidi === c ? "[X] " : "[  ] ") + c).join("   ")}</td></tr>
  </table>
  <p class="small" style="margin-bottom:16px;">Komisyonumuz ${escHtml(t.toplanmaTarihi || ".…./…../" + (t.ogretimYili || "….."))} tarih ve ${escHtml(t.toplanmaGunu || "……………")} günü saat ${escHtml(t.toplanmaSaati || "…..:….")}'te ${turEtiket} ${escHtml(dalEtiket || "……………………………")} Meslek Dalı sınavını yapmak üzere toplanmış ve gerekli hazırlıkları yapmıştır. Ancak sınava girecek öğrenci/öğrencilerin gelmediğinin anlaşılması üzerine komisyon saat ${escHtml(t.beklemeSaati || "…..:…..")}'a kadar bekledikten sonra dağılmıştır.</p>
  <div class="row no-print" style="flex-wrap:wrap;gap:10px;margin-bottom:16px;">
    <label class="small">Toplanma Tarihi <input type="text" value="${escHtml(t.toplanmaTarihi)}" style="width:100px;" onchange="updateAdayGelmediAlan('${t.id}','toplanmaTarihi',this.value)"></label>
    <label class="small">Günü <input type="text" value="${escHtml(t.toplanmaGunu)}" style="width:100px;" onchange="updateAdayGelmediAlan('${t.id}','toplanmaGunu',this.value)"></label>
    <label class="small">Toplanma Saati <input type="text" value="${escHtml(t.toplanmaSaati)}" style="width:70px;" onchange="updateAdayGelmediAlan('${t.id}','toplanmaSaati',this.value)"></label>
    <label class="small">Bekleme Saati <input type="text" value="${escHtml(t.beklemeSaati)}" style="width:70px;" onchange="updateAdayGelmediAlan('${t.id}','beklemeSaati',this.value)"></label>
  </div>
  <div style="text-align:center;font-weight:700;margin-bottom:10px;">S I N A V   K O M İ S Y O N U</div>
  <table>
    <tr><td style="font-weight:600;">${escHtml(S.kurumBilgileri.mudurAdi)}</td></tr>
    <tr><td>Okul Müdürü / Sınava Kom. Başkanı</td></tr>
    <tr><td style="height:26px;">ÜYE</td></tr>
    <tr><td style="height:26px;">ÜYE</td></tr>
    <tr><td style="height:26px;">ÜYE</td></tr>
  </table>`;
}

/* ---- İşletmelerde Meslek Eğitimi Gören Öğrencilere Ait Dönem Not Fişi ----
   NOT FİŞİ.xlsx gerçek şablonundan; her öğrenci için ayrı bir fiş basılır
   (İşletmelerde Verilen Puanlar bölümü zaten ana çizelgedeki d1/d2 dönem
   verilerinden gelir — Telafi Eğitim ve Beceri Yarışması puanları buradan
   girilir). ---- */
let activeNotFisiDonem = "1";
function setNotFisiDonem(d) { activeNotFisiDonem = d; renderMain(); }
function renderNotFisiTek(kind, k, donem) {
  const d = donem === "2" ? k.d2 : k.d1;
  const temrin = snOrtalama([d.t1, d.t2]);
  const isHizmet = snOrtalama([d.ih1, d.ih2]);
  const proje = snSayi(d.proje) || 0;
  const deney = snSayi(d.deney) || 0;
  const degerler = [temrin, isHizmet, proje, deney];
  if (k.telafiEgitimPuani !== "") degerler.push(snSayi(k.telafiEgitimPuani) || 0);
  if (k.beceriYarismaPuani !== "") degerler.push(snSayi(k.beceriYarismaPuani) || 0);
  const donemOrt = Math.round((degerler.reduce((a, b) => a + b, 0) / degerler.length) * 10) / 10;
  const donemOrtTamsayi = Math.min(100, Math.max(0, Math.round(donemOrt)));
  const kurum = S.kurumBilgileri;
  return `
  <div class="card" style="page-break-inside:avoid;margin-bottom:16px;">
    <div style="text-align:center;margin-bottom:10px;">
      <div style="font-weight:700;">İŞLETMELERDE MESLEK EĞİTİMİ GÖREN ÖĞRENCİLERE AİT DÖNEM NOT FİŞİ</div>
    </div>
    <table style="margin-bottom:10px;">
      <tr><td>Okul/Kurumun Adı</td><td colspan="3">${escHtml(kurum.okulAdi)} / MESEM PROGRAMI</td></tr>
      <tr><td>Öğretim Yılı</td><td>${escHtml(S.akademikTakvim ? S.akademikTakvim.ogretimYili : '')}</td><td>Dönemi</td><td>${donem}. Dönem</td></tr>
      <tr><td>İşletmenin Adı</td><td class="no-print"><input type="text" value="${escHtml(k.isletmeAdi)}" style="width:160px;" onchange="snGuncelleAlan('${kind}','${k.id}','isletmeAdi',this.value)"><span class="print-only-inline"></span></td><td class="print-only-cell">${escHtml(k.isletmeAdi || '…')}</td>
        <td>Tel: <span class="no-print"><input type="text" value="${escHtml(k.isletmeTel)}" style="width:90px;" onchange="snGuncelleAlan('${kind}','${k.id}','isletmeTel',this.value)"></span><span class="print-only-inline">${escHtml(k.isletmeTel || '…')}</span></td></tr>
      <tr><td>Dersin Adı</td><td colspan="3">İşletmede Beceri Eğitimi</td></tr>
    </table>
    <table style="font-size:10.5px;">
      <thead><tr><th>Öğrenci No</th><th>Adı Soyadı</th><th>Meslek Alan/Dalı</th><th>Temrin</th><th>İş-Hizmet</th><th>Proje</th><th>Deney</th><th>Telafi Eğitim Puanı (*)</th><th>Beceri Yarışması Puanı (*)</th><th>Dönem Puanı<br>Rakam ile</th><th>Dönem Puanı<br>Yazı ile</th></tr></thead>
      <tbody><tr>
        <td>${escHtml(k.ogrenciNo)}</td><td>${escHtml(k.ad)} ${escHtml(k.soyad)}</td><td>${escHtml(DAL_LABELS[k.dal] || k.dal || '')}</td>
        <td>${temrin.toFixed(1)}</td><td>${isHizmet.toFixed(1)}</td><td>${proje}</td><td>${deney}</td>
        <td><input class="no-print" type="text" value="${escHtml(k.telafiEgitimPuani)}" style="width:44px;text-align:center;" onchange="snGuncelleAlan('${kind}','${k.id}','telafiEgitimPuani',this.value)"><span class="print-only-inline">${escHtml(k.telafiEgitimPuani)}</span></td>
        <td><input class="no-print" type="text" value="${escHtml(k.beceriYarismaPuani)}" style="width:44px;text-align:center;" onchange="snGuncelleAlan('${kind}','${k.id}','beceriYarismaPuani',this.value)"><span class="print-only-inline">${escHtml(k.beceriYarismaPuani)}</span></td>
        <td style="font-weight:600;">${donemOrt}</td><td>${sayiYaziIleTr(donemOrtTamsayi)}</td>
      </tr></tbody>
    </table>
    <table style="width:100%;border:none;text-align:center;font-size:11px;margin-top:26px;"><colgroup><col style="width:25%"><col style="width:25%"><col style="width:25%"><col style="width:25%"></colgroup><tr>
      <td style="border:none;">…………………………………<div style="margin-top:4px;">Usta Öğretici<br>Eğitici Personel</div></td>
      <td style="border:none;">…………………………………<div style="margin-top:4px;">İşletme Yetkilisi</div></td>
      <td style="border:none;"><div style="font-weight:600;">${escHtml(kurum.mudurAdi)}</div><div style="margin-top:4px;">Okul/Kurum Müdürü</div></td>
      <td style="border:none;">…………………………………<div style="margin-top:4px;">Koor. Müdür Yardımcısı</div></td>
    </tr></table>
    <p class="small" style="margin-top:14px;">AÇIKLAMALAR: 1) Bu çizelge; Mesleki ve Teknik Eğitim Yönetmeliğinin 82'inci maddesine göre, işletme yetkilisi tarafından doldurulacak ve dönem sona ermeden beş (5) gün önceden kapalı zarf içinde okul/kurum müdürlüğüne teslim edilecektir. 2) (*) işareti bölümler okul/kurum müdürlüğümüzce doldurulacak ve puan ortalaması alınarak dönem notu belirlenecektir.</p>
  </div>`;
}
function renderNotFisi(kind, kayitlar) {
  const donemBar = `<div class="row no-print" style="margin-bottom:10px;"><button class="btn ${activeNotFisiDonem === '1' ? 'primary' : ''}" onclick="setNotFisiDonem('1')">1. Dönem</button><button class="btn ${activeNotFisiDonem === '2' ? 'primary' : ''}" onclick="setNotFisiDonem('2')">2. Dönem</button></div>`;
  const govde = kayitlar.length ? kayitlar.map(k => renderNotFisiTek(kind, k, activeNotFisiDonem)).join("") : `<div class="card"><p class="small">Henüz öğrenci yok.</p></div>`;
  return donemBar + govde;
}

/* ---- Sınav Kağıdı (Uygulama Sorusu) ----
   SINAV KAĞITLARI/*.xlsx gerçek örneklerinden: soru metni + puan
   unsurları tur/dal (ya da sınıf) bazında bir kez tanımlanır, her
   öğrenci için ayrı bir uygulama kağıdı basılır. ---- */
function sinavKagidiOlusturVeyaGetir(kind, ekAlanlar) {
  const anahtar = sinavTutanagiAnahtari(kind, ekAlanlar);
  let sk = S.beceriSinavKagitlari.find(x => sinavTutanagiAnahtari(x.kind, x) === anahtar);
  if (!sk) {
    sk = Object.assign({ id: uid("bsk"), kind, soruMetni: "", unsurlar: [] }, ekAlanlar);
    S.beceriSinavKagitlari.push(sk);
  }
  return sk;
}
function updateSinavKagidiAlan(id, alan, value) {
  const sk = S.beceriSinavKagitlari.find(x => x.id === id);
  if (!sk) return;
  sk[alan] = value;
  save();
}
function sinavKagidiUnsurEkle(id) {
  const sk = S.beceriSinavKagitlari.find(x => x.id === id);
  if (!sk) return;
  sk.unsurlar.push({ id: uid("bsu"), ad: "", puan: "" });
  save(); renderMain();
}
function sinavKagidiUnsurSil(id, unsurId) {
  const sk = S.beceriSinavKagitlari.find(x => x.id === id);
  if (!sk) return;
  sk.unsurlar = sk.unsurlar.filter(u => u.id !== unsurId);
  save(); renderMain();
}
function updateSinavKagidiUnsur(id, unsurId, alan, value) {
  const sk = S.beceriSinavKagitlari.find(x => x.id === id);
  const u = sk && sk.unsurlar.find(x => x.id === unsurId);
  if (!u) return;
  u[alan] = value;
  save();
}
function renderSinavKagidi(kind, kayitlar, ekAlanlar, baslik, dalEtiket) {
  const sk = sinavKagidiOlusturVeyaGetir(kind, ekAlanlar);
  const toplamPuan = sk.unsurlar.reduce((s, u) => s + (snSayi(u.puan) || 0), 0);
  const belgeBasligi = kind === "ku"
    ? (ekAlanlar.tur === "ustalik" ? "USTALIK" : "KALFALIK") + " BECERİ SINAVI UYGULAMA SORUSU"
    : "BECERİ SINAVI UYGULAMA SORUSU";
  const editor = `
  <div class="card no-print">
    <h3>Uygulama Sorusu ve Değerlendirme Unsurları</h3>
    <label class="small">Soru Metni / Uygulama Görevi Tanımı</label>
    <textarea rows="6" style="width:100%;border:1px solid var(--line);border-radius:4px;padding:6px;font-family:inherit;font-size:11.5px;" oninput="updateSinavKagidiAlan('${sk.id}','soruMetni',this.value)" onblur="save()">${escHtml(sk.soruMetni)}</textarea>
    <table style="margin-top:10px;">
      <thead><tr><th>Değerlendirme Unsuru</th><th style="width:70px;">Puan</th><th></th></tr></thead>
      <tbody>${sk.unsurlar.map(u => `<tr>
        <td><input type="text" value="${escHtml(u.ad)}" style="width:100%;" onchange="updateSinavKagidiUnsur('${sk.id}','${u.id}','ad',this.value)"></td>
        <td><input type="text" value="${escHtml(u.puan)}" style="width:60px;text-align:center;" onchange="updateSinavKagidiUnsur('${sk.id}','${u.id}','puan',this.value); renderMain();"></td>
        <td><button class="btn danger" onclick="sinavKagidiUnsurSil('${sk.id}','${u.id}')">Sil</button></td>
      </tr>`).join("") || `<tr><td colspan="3" class="small">Henüz unsur eklenmedi.</td></tr>`}</tbody>
    </table>
    <div class="row" style="margin-top:8px;align-items:center;"><button class="btn" onclick="sinavKagidiUnsurEkle('${sk.id}')">Unsur Ekle</button><span class="small">Toplam: ${toplamPuan}p</span></div>
  </div>`;
  const sayfalar = kayitlar.length ? kayitlar.map(k => `
  <div class="card" style="page-break-inside:avoid;margin-bottom:16px;">
    <div style="text-align:center;margin-bottom:10px;">
      <div style="font-weight:700;">${escHtml((S.kurumBilgileri.okulAdi || "").toLocaleUpperCase("tr-TR"))}</div>
      <div style="font-weight:700;">${escHtml((S.kurumBilgileri.alanAdi || "").toLocaleUpperCase("tr-TR"))}</div>
      ${dalEtiket ? `<div style="font-weight:700;">${escHtml(dalEtiket).toLocaleUpperCase("tr-TR")} DALI</div>` : ""}
      <div style="font-weight:700;">${escHtml(belgeBasligi)}</div>
    </div>
    <div style="min-height:160px;border:1px solid var(--line);padding:8px;margin-bottom:14px;white-space:pre-wrap;">${nlToBr(sk.soruMetni) || '<span class="small">—</span>'}</div>
    <table style="margin-bottom:10px;">
      <tr><td>Öğrenci Adı Soyadı / Sınıf / No</td><td>${escHtml(k.ad)} ${escHtml(k.soyad)} — ${escHtml(k.dal ? (DAL_LABELS[k.dal] || k.dal) : '')} — ${escHtml(k.ogrenciNo)}</td></tr>
      <tr><td>Başlama Tarihi</td><td>…</td></tr>
      <tr><td>Bitiş Tarihi</td><td>…</td></tr>
      <tr><td>Verilen Süre</td><td>…</td></tr>
    </table>
    <table>
      <thead><tr><th>Değerlendirme Unsurları</th>${sk.unsurlar.map(u => `<th>${escHtml(u.ad)}</th>`).join("")}<th>Toplam</th></tr></thead>
      <tbody>
        <tr><td>Takdir edilen puan</td>${sk.unsurlar.map(u => `<td>${escHtml(String(u.puan))}p</td>`).join("")}<td>${toplamPuan}p</td></tr>
        <tr><td>Öğrencinin aldığı puan</td>${sk.unsurlar.map(() => `<td></td>`).join("")}<td></td></tr>
      </tbody>
    </table>
    <table style="width:100%;border:none;text-align:center;font-size:11px;margin-top:30px;"><colgroup><col style="width:25%"><col style="width:25%"><col style="width:25%"><col style="width:25%"></colgroup><tr>
      <td style="border:none;">…………………<div style="margin-top:4px;">Komisyon Üyesi</div></td>
      <td style="border:none;">…………………<div style="margin-top:4px;">Komisyon Üyesi</div></td>
      <td style="border:none;">…………………<div style="margin-top:4px;">Komisyon Üyesi</div></td>
      <td style="border:none;"><div style="font-weight:600;">${escHtml(S.kurumBilgileri.mudurAdi)}</div><div style="margin-top:4px;">Komisyon Başkanı</div></td>
    </tr></table>
  </div>`).join("") : `<div class="card"><p class="small">Henüz öğrenci yok.</p></div>`;
  return editor + sayfalar;
}
function snEkBelgeGovde(kind, kayitlar, ekAlanlar, baslik) {
  if (activeSnBelge === "tutanak") {
    const t = sinavTutanagiOlusturVeyaGetir(kind, ekAlanlar);
    return renderSinavTutanagi(kind, kayitlar, t, baslik);
  }
  if (activeSnBelge === "sonuc-tutanak") return renderSinavSonucTutanagi(kind, kayitlar, baslik);
  if (activeSnBelge === "sarf-not") {
    const t = sinavTutanagiOlusturVeyaGetir(kind, ekAlanlar);
    return renderSarfNotCizelgesi(kind, kayitlar, t, baslik);
  }
  if (activeSnBelge === "komisyon-karar" && kind === "bs") return beceriKomisyonKararKarti(ekAlanlar.sinif, ekAlanlar.dal);
  if (activeSnBelge === "is-dosyasi") return renderIsDosyasiDerecelendirme(kind, kayitlar, baslik);
  if (activeSnBelge === "aday-gelmedi") return renderAdayGelmediTutanagi(kind, ekAlanlar, DAL_LABELS[ekAlanlar.dal] || ekAlanlar.dal || "");
  if (activeSnBelge === "not-fisi") return renderNotFisi(kind, kayitlar);
  if (activeSnBelge === "sinav-kagidi") return renderSinavKagidi(kind, kayitlar, ekAlanlar, baslik, DAL_LABELS[ekAlanlar.dal] || ekAlanlar.dal || "");
  return null;
}

/* ---- Ders Kesim Raporu / Yazılı Kağıtları Teslim Raporu ---- */
let activeDonemRaporTab = "dersKesim";
let activeDonemRaporId = { dersKesim: null, yaziliTeslim: null };

function ogretmenSiniflariDersler(ogretmenId) {
  const sonuc = [];
  S.classes.forEach(cls => {
    if (!cls.grade) return;
    (cls.assignments || []).forEach(a => {
      if (!(a.eligibleTeacherIds || []).includes(ogretmenId)) return;
      const course = courseById(a.courseId);
      if (course) sonuc.push({ sinif: cls.name, ders: course.name });
    });
  });
  return sonuc;
}
function donemRaporListesi(tur) { return tur === "yaziliTeslim" ? S.donemRaporlari.yaziliTeslim : S.donemRaporlari.dersKesim; }
function donemRaporById(tur, id) { return donemRaporListesi(tur).find(x => x.id === id); }
/* Öğretmen seçilince Unvan, Ders Programı > Öğretmenler'de o öğretmen için
   girilmiş unvanla otomatik dolar (setTeacherUnvan) — ama alan serbestçe
   elle de değiştirilebilir kalır, çünkü resmi rapordaki unvan ibaresi bazen
   roster'daki kısa etiketten farklı yazılmak istenebilir. */
function drOgretmenDegisti() {
  const ogretmenId = document.getElementById("dr-ogretmen").value;
  const ogretmen = teacherById(ogretmenId);
  const unvanAlani = document.getElementById("dr-unvan");
  if (ogretmen && ogretmen.unvan && unvanAlani) unvanAlani.value = ogretmen.unvan;
}
function addDonemRapor(tur) {
  const root = document.getElementById("modal-root");
  const ilkOgretmen = S.teachers[0];
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>${tur === 'yaziliTeslim' ? 'Yeni Yazılı Kağıtları Teslim Raporu' : 'Yeni Ders Kesim Raporu'}</h3>
        <input type="hidden" id="dr-tur" value="${tur}">
        <label class="small">Öğretmen</label>
        <select id="dr-ogretmen" style="width:100%" onchange="drOgretmenDegisti()">
          ${S.teachers.map(t => `<option value="${t.id}">${escHtml(t.name)}</option>`).join("")}
        </select>
        <label class="small">Unvan</label><input type="text" id="dr-unvan" value="${escHtml((ilkOgretmen && ilkOgretmen.unvan) || '')}" placeholder="örn. Mak. ve Tek. Tas. Öğrt." style="width:100%">
        <label class="small">Öğretim Yılı</label><input type="text" id="dr-yil" value="${S.akademikTakvim ? escHtml(S.akademikTakvim.ogretimYili) : ''}" style="width:100%">
        <label class="small">Dönem</label>
        <select id="dr-donem" style="width:100%">
          <option value="1. Dönem">1. Dönem</option>
          <option value="2. Dönem" selected>2. Dönem</option>
        </select>
        <label class="small">Tarih</label><input type="text" id="dr-tarih" placeholder="örn. 20.06.2025" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="saveNewDonemRapor()">Oluştur</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewDonemRapor() {
  const tur = document.getElementById("dr-tur").value;
  const ogretmenId = document.getElementById("dr-ogretmen").value;
  const ogretmen = teacherById(ogretmenId);
  if (!ogretmen) { alert("Öğretmen seçin."); return; }
  const dersSinif = ogretmenSiniflariDersler(ogretmenId);
  const satirlar = dersSinif.map(x => tur === "yaziliTeslim"
    ? { id: uid("ytr"), sinif: x.sinif, ders: x.ders, yazili1: "", yazili2: "" }
    : { id: uid("dkr"), sinif: x.sinif, ders: x.ders, durum: "TAMAMLANDI" });
  const rapor = {
    id: uid(tur === "yaziliTeslim" ? "yt" : "dk"),
    ogretmenId, ogretmenAdi: ogretmen.name,
    unvan: document.getElementById("dr-unvan").value.trim(),
    ogretimYili: document.getElementById("dr-yil").value.trim(),
    donem: document.getElementById("dr-donem").value,
    tarih: document.getElementById("dr-tarih").value.trim(),
    satirlar
  };
  donemRaporListesi(tur).push(rapor);
  activeDonemRaporId[tur] = rapor.id;
  save(); closeModal(); renderMain();
}
function editDonemRaporMeta(tur, id) {
  const r = donemRaporById(tur, id);
  if (!r) return;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>Rapor Bilgilerini Düzenle</h3>
        <label class="small">Öğretmen</label>
        <select id="dr-ogretmen" style="width:100%" onchange="drOgretmenDegisti()">
          ${S.teachers.map(t => `<option value="${t.id}" ${t.id === r.ogretmenId ? 'selected' : ''}>${escHtml(t.name)}</option>`).join("")}
        </select>
        <label class="small">Unvan</label><input type="text" id="dr-unvan" value="${escHtml(r.unvan || '')}" style="width:100%">
        <label class="small">Öğretim Yılı</label><input type="text" id="dr-yil" value="${escHtml(r.ogretimYili || '')}" style="width:100%">
        <label class="small">Dönem</label>
        <select id="dr-donem" style="width:100%">
          <option value="1. Dönem" ${r.donem === '1. Dönem' ? 'selected' : ''}>1. Dönem</option>
          <option value="2. Dönem" ${r.donem === '2. Dönem' ? 'selected' : ''}>2. Dönem</option>
        </select>
        <label class="small">Tarih</label><input type="text" id="dr-tarih" value="${escHtml(r.tarih || '')}" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="saveDonemRaporMeta('${tur}','${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveDonemRaporMeta(tur, id) {
  const r = donemRaporById(tur, id);
  if (!r) return;
  const ogretmenId = document.getElementById("dr-ogretmen").value;
  const ogretmen = teacherById(ogretmenId);
  r.ogretmenId = ogretmenId;
  r.ogretmenAdi = ogretmen ? ogretmen.name : r.ogretmenAdi;
  r.unvan = document.getElementById("dr-unvan").value.trim();
  r.ogretimYili = document.getElementById("dr-yil").value.trim();
  r.donem = document.getElementById("dr-donem").value;
  r.tarih = document.getElementById("dr-tarih").value.trim();
  save(); closeModal(); renderMain();
}
function deleteDonemRapor(tur, id) {
  if (!confirm("Bu rapor silinsin mi? Bu işlem geri alınamaz.")) return;
  const arr = donemRaporListesi(tur);
  const idx = arr.findIndex(x => x.id === id);
  if (idx >= 0) arr.splice(idx, 1);
  if (activeDonemRaporId[tur] === id) activeDonemRaporId[tur] = null;
  save(); renderMain();
}
function selectDonemRapor(tur, id) { activeDonemRaporId[tur] = id; renderMain(); }
function donemRaporSatirlariYenile(tur, id) {
  const r = donemRaporById(tur, id);
  if (!r) return;
  const guncel = ogretmenSiniflariDersler(r.ogretmenId);
  let eklendi = 0;
  guncel.forEach(g => {
    const varMi = r.satirlar.some(s => s.sinif === g.sinif && s.ders === g.ders);
    if (!varMi) {
      r.satirlar.push(tur === "yaziliTeslim"
        ? { id: uid("ytr"), sinif: g.sinif, ders: g.ders, yazili1: "", yazili2: "" }
        : { id: uid("dkr"), sinif: g.sinif, ders: g.ders, durum: "TAMAMLANDI" });
      eklendi++;
    }
  });
  save(); renderMain();
  alert(eklendi ? ("Ders programından " + eklendi + " yeni satır eklendi.") : "Ders programında bu rapora eklenecek yeni bir sınıf/ders bulunamadı.");
}
function addDonemRaporSatir(tur, id) {
  const r = donemRaporById(tur, id);
  if (!r) return;
  r.satirlar.push(tur === "yaziliTeslim"
    ? { id: uid("ytr"), sinif: "", ders: "", yazili1: "", yazili2: "" }
    : { id: uid("dkr"), sinif: "", ders: "", durum: "TAMAMLANDI" });
  save(); renderMain();
}
function updateDonemRaporSatir(tur, raporId, satirId, field, value) {
  const r = donemRaporById(tur, raporId);
  const s = r && r.satirlar.find(x => x.id === satirId);
  if (s) s[field] = value;
  save();
}
function removeDonemRaporSatir(tur, raporId, satirId) {
  if (!confirm("Bu satır silinsin mi?")) return;
  const r = donemRaporById(tur, raporId);
  if (!r) return;
  r.satirlar = r.satirlar.filter(x => x.id !== satirId);
  save(); renderMain();
}
function renderDonemRaporDetay(tur, r) {
  const isYazili = tur === "yaziliTeslim";
  const drSinifSecenekleri = ogrenciListesiSiniflari();
  const rows = r.satirlar.map(s => {
    const sinifListesiNihai = (s.sinif && !drSinifSecenekleri.includes(s.sinif)) ? [s.sinif, ...drSinifSecenekleri] : drSinifSecenekleri;
    const clsForRow = S.classes.find(c => c.name === s.sinif);
    const dersSecenekleri = clsForRow ? assignedCoursesForClass(clsForRow) : [];
    const dersAlanHtml = dersSecenekleri.length
      ? `<select style="width:220px" onchange="updateDonemRaporSatir('${tur}','${r.id}','${s.id}','ders',this.value)">
          <option value="">— seçin —</option>
          ${dersSecenekleri.map(d => `<option value="${escHtml(d.name)}" ${s.ders === d.name ? "selected" : ""}>${escHtml(d.name)}</option>`).join("")}
          ${s.ders && !dersSecenekleri.some(d => d.name === s.ders) ? `<option value="${escHtml(s.ders)}" selected>${escHtml(s.ders)} (mevcut)</option>` : ""}
        </select>`
      : `<span class="no-print" title="Bu sınıfa Ders Programı'nda atanmış bir ders bulunamadığı için açılır liste yerine serbest metin gösteriliyor." style="color:var(--warn);font-size:11px;margin-right:3px;">⚠</span><input type="text" value="${escHtml(s.ders)}" placeholder="örn. Temel İmalat İşlemleri" style="width:190px" onchange="updateDonemRaporSatir('${tur}','${r.id}','${s.id}','ders',this.value)">`;
    return `
    <tr>
      <td class="no-print"><select style="width:90px" onchange="updateDonemRaporSatir('${tur}','${r.id}','${s.id}','sinif',this.value); renderMain();">
        <option value="">—</option>
        ${sinifListesiNihai.map(sn => `<option value="${escHtml(sn)}" ${s.sinif === sn ? "selected" : ""}>${escHtml(sn)}</option>`).join("")}
      </select></td>
      <td class="print-only-cell">${escHtml(s.sinif)}</td>
      <td class="no-print">${dersAlanHtml}</td>
      <td class="print-only-cell">${escHtml(s.ders)}</td>
      ${isYazili ? `
      <td class="no-print"><input type="text" value="${escHtml(s.yazili1)}" placeholder="örn. 1 ADET" style="width:90px" onchange="updateDonemRaporSatir('${tur}','${r.id}','${s.id}','yazili1',this.value)"></td>
      <td class="print-only-cell">${escHtml(s.yazili1)}</td>
      <td class="no-print"><input type="text" value="${escHtml(s.yazili2)}" placeholder="örn. 1 ADET" style="width:90px" onchange="updateDonemRaporSatir('${tur}','${r.id}','${s.id}','yazili2',this.value)"></td>
      <td class="print-only-cell">${escHtml(s.yazili2)}</td>` : `
      <td class="no-print"><input type="text" value="${escHtml(s.durum)}" placeholder="TAMAMLANDI" style="width:160px" onchange="updateDonemRaporSatir('${tur}','${r.id}','${s.id}','durum',this.value)"></td>
      <td class="print-only-cell">${escHtml(s.durum)}</td>`}
      <td class="no-print"><button class="btn danger" onclick="removeDonemRaporSatir('${tur}','${r.id}','${s.id}')">Sil</button></td>
    </tr>`;
  }).join("");

  // Tek bir birleşik toplam yerine her sınav için AYRI toplam hesaplanıyor
  // (ayrıca bkz. aşağıdaki TOPLAM satırı açıklaması — colspan'lı tek bir
  // birleşik hücre, Excel'e indirirken yanlış sütunun altına düşüyordu).
  const toplam1 = isYazili ? r.satirlar.reduce((a, s) => a + (parseInt(s.yazili1) || 0), 0) : null;
  const toplam2 = isYazili ? r.satirlar.reduce((a, s) => a + (parseInt(s.yazili2) || 0), 0) : null;
  const paragraf = isYazili
    ? `${escHtml(r.ogretimYili || '.......')} Eğitim ve Öğretim yılında dersine girdiğim sınıflarda müfredat programına ve Zümre toplantı kararlarına uygun olarak toplam yazılı adetleri aşağıya çıkarılmıştır. Gereğini bilgilerinize arz ederim.`
    : `${escHtml(r.ogretimYili || '.......')} Eğitim ve Öğretim Yılı ${escHtml(r.donem || '')}inde dersine girdiğim sınıflarda müfredat programının bitirilip bitirilmediğine ait bilgiler aşağıya çıkarılmıştır. Gereğini bilgilerinize arz ederim.`;

  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Öğretmen:</b> ${escHtml(r.ogretmenAdi)}</span>
      <span><b>Unvan:</b> ${escHtml(r.unvan || '-')}</span>
      <span><b>Öğretim Yılı:</b> ${escHtml(r.ogretimYili || '-')}</span>
      <span><b>Dönem:</b> ${escHtml(r.donem || '-')}</span>
      <span><b>Tarih:</b> ${escHtml(r.tarih || '-')}</span>
      <button class="btn" onclick="editDonemRaporMeta('${tur}','${r.id}')">Bilgileri Düzenle</button>
      <button class="btn" onclick="donemRaporSatirlariYenile('${tur}','${r.id}')">Ders Programından Yenile</button>
    </div>
  </div>
  <div style="margin-bottom:14px;text-align:center;">
    <div style="font-weight:700;">${escHtml((S.kurumBilgileri.okulAdi || "").toLocaleUpperCase("tr-TR"))} MÜDÜRLÜĞÜ'NE</div>
    <div>${escHtml(S.kurumBilgileri.sehir || "")}</div>
  </div>
  <p class="small" style="margin-bottom:14px;">${paragraf}</p>
  <table><thead><tr>
    <th>Sınıfı</th><th>Dersi</th>
    ${isYazili ? '<th>1.YAZILI SINAVI</th><th>2.YAZILI SINAVI</th>' : '<th>Konular</th>'}
    <th class="no-print"></th>
  </tr></thead>
  <tbody>${rows || `<tr><td colspan="${isYazili ? 5 : 4}" class="small">Henüz satır yok. "Ders Programından Yenile" ile öğretmenin ders atamalarından otomatik doldurabilirsiniz.</td></tr>`}
  <!-- Excel'e indirirken (extractPrintTables) bir hücre kaç sütuna colspan
       ile yayılırsa yayılsın TEK bir gerçek <td> sayılıyor — eskiden
       "TOPLAM"+birleşik toplam iki colspan="2" hücreyle yazılıyordu, bu da
       4 gerçek sütunu (Sınıfı/Dersi/1.Yazılı/2.Yazılı) sadece 2 hücreye
       indirip gerçek indirilen .xlsx'te toplamın "Dersi" sütununun altına
       düştüğü doğrulandı. Artık 1. ve 2. yazılı AYRI AYRI toplanıp dört
       gerçek sütunla birebir eşleşen dört <td> kullanılıyor — hem Excel'de
       doğru sütunların altına düşüyor hem de PDF/ekranda hangi sınavın
       kaç adet olduğu ayrı ayrı görülebiliyor (eskiden ikisi tek sayıda
       toplanıp gösteriliyordu). -->
  ${isYazili ? `<tr><td><b>TOPLAM</b></td><td></td><td><b>${toplam1} ADET</b></td><td><b>${toplam2} ADET</b></td><td class="no-print"></td></tr>` : ''}
  </tbody></table>
  <div class="row no-print" style="margin-top:10px;"><button class="btn" onclick="addDonemRaporSatir('${tur}','${r.id}')">Satır Ekle</button></div>
  <div class="print-no-break" style="margin-top:36px;text-align:right;">
    <div>${escHtml(r.tarih || '')}</div>
    <div style="margin-top:30px;font-weight:600;">${escHtml(r.ogretmenAdi)}</div>
    <div>${escHtml(r.unvan || '')}</div>
  </div>`;
}
function viewDonemRaporBolum(tur) {
  const entries = donemRaporListesi(tur).slice().sort((a, b) => (a.ogretmenAdi || "").localeCompare(b.ogretmenAdi || "", "tr") || (b.ogretimYili || "").localeCompare(a.ogretimYili || "", "tr"));
  if (entries.length && !entries.some(e => e.id === activeDonemRaporId[tur])) activeDonemRaporId[tur] = entries[0].id;
  if (!entries.length) activeDonemRaporId[tur] = null;
  const active = donemRaporById(tur, activeDonemRaporId[tur]);

  const baslik = tur === "yaziliTeslim" ? "Yazılı Kağıtları Teslim Raporu" : "Ders Kesim Raporu";
  const listHtml = entries.length === 0 ? "" : `
    <div class="card no-print">
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("donem-rapor-" + tur, entries.map(e => ({ value: e.id, label: e.ogretmenAdi + " · " + (e.donem || "") + " " + (e.ogretimYili || "") })), activeDonemRaporId[tur], `selectDonemRapor('${jsq(tur)}','{v}')`)}
      </div>
    </div>`;

  const dosyaAdi = active ? baslik + " - " + active.ogretmenAdi + " " + active.donem : baslik;
  const content = active ? renderDonemRaporDetay(tur, active) : `<div class="card small" style="text-align:center;padding:30px 20px;">Henüz rapor oluşturulmadı. "Yeni Rapor Oluştur" ile öğretmen seçip oluşturun — sınıf/ders satırları ders programından otomatik gelir.</div>`;

  return `
  <div class="card no-print">
    <h2>${escHtml(baslik)}</h2>
    <p class="small">Okul müdürlüğüne sunulan resmi rapor formatında — sınıf/ders satırları öğretmenin ders programındaki atamalarından otomatik gelir, dilediğiniz gibi düzenleyip Yazdır/PDF/Excel alabilirsiniz.</p>
    <div class="row">
      <button class="btn primary" onclick="addDonemRapor('${tur}')">Yeni Rapor Oluştur</button>
      ${active ? `<button class="btn danger" onclick="deleteDonemRapor('${tur}','${active.id}')">Bu Raporu Sil</button>` : ""}
    </div>
    ${belgeAracCubugu(dosyaAdi)}
  </div>
  ${listHtml}
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    ${content}
  </div>`;
}
function setDonemRaporTab(id) { activeDonemRaporTab = id; renderMain(); }
function viewDonemRaporlari() {
  const tabs = [
    { id: "dersKesim", label: "Ders Kesim Raporu" },
    { id: "yaziliTeslim", label: "Yazılı Kağıtları Teslim Raporu" }
  ];
  const tabBar = `<div class="row no-print" style="flex-wrap:wrap;">${tabs.map(t => `<button class="btn ${t.id === activeDonemRaporTab ? 'primary' : ''}" onclick="setDonemRaporTab('${t.id}')">${escHtml(t.label)}</button>`).join("")}</div>`;
  return tabBar + viewDonemRaporBolum(activeDonemRaporTab);
}

/* ---- Şeflik Aylık Raporu ----
   Alan Şefliği görevi kapsamında okul müdürlüğüne sunulan aylık
   Planlama ve Bakım Onarım raporu (gerçek örnek: Seflik_NISAN_2026.docx). */
let activeSeflikRaporId = null;
function seflikRaporById(id) { return S.seflikRaporlari.find(r => r.id === id); }
function seflikToplamSaat(r) {
  return r.kayitlar.reduce((sum, k) => sum + (Number(k.saat) || 0), 0);
}
/* ---- Alan Şefi Aylık Görev Havuzu (öneri metinleri) ----
   MEB Ortaöğretim Kurumları Yönetmeliği Madde 85'te (Alan/bölüm, atölye
   ve laboratuvar şeflerinin görev ve sorumlulukları) tanımlanan görev
   kategorilerine (bakım-onarım, İSG, kayıt tutma, staj/işletme koordi-
   nasyonu, mezun izleme) ve gerçek örnek raporunuzdaki (Nisan 2026)
   çalışma diline dayanarak hazırlanmış, aya göre değişen ÖNERİ metin
   havuzu. Bunlar resmi yönetmelik metni DEĞİL, siz düzenleyip kendi
   gerçek çalışmanıza göre değiştireceğiniz taslak cümlelerdir — atölye
   envanterinizde o tarih aralığına denk gelen gerçek bir bakım kaydı
   varsa, öneri onun yerine gerçek kaydı kullanır. */
const ALAN_SEFI_AYLIK_GOREV_HAVUZU = {
  "Eylül": [
    "Yeni eğitim-öğretim yılına ait staj/işletmede mesleki eğitim programının planlanması çalışmalarına başlandı; staj yapılacak işletmelerin tespiti ve staj takviminin hazırlanmasına yönelik ön çalışmalar yürütüldü.",
    "Atölye ve laboratuvarların yeni döneme hazırlığı kapsamında genel temizlik, düzen ve güvenlik kontrolü yapıldı; eksik/arızalı makine-teçhizat tespit edilerek bakım-onarım planlaması yapıldı.",
    "Alan/bölüm, atölye ve laboratuvar kayıtlarının (demirbaş, makine kartları, kullanma talimatları) güncellenmesi çalışmaları yürütüldü.",
    "Atölye ve laboratuvarlarda bulunan makine, takım ve teçhizatın demirbaş kayıtları yeni öğretim yılına göre gözden geçirildi.",
    "Yeni kayıt olan öğrencilerin dal/sınıf dağılımına göre atölye kullanım planlaması yapıldı.",
    "İş sağlığı ve güvenliği kapsamında kişisel koruyucu donanım (KKD) stok kontrolü yapıldı, eksikler tespit edilerek talep oluşturuldu.",
    "Branş/alan zümre toplantısına katılım sağlandı; yeni dönem çalışma takvimi ve atölye kullanım esasları görüşüldü.",
    "Atölye ve laboratuvarların acil durum tahliye planı ve yangın söndürme ekipmanlarının kontrolü yapıldı."
  ],
  "Ekim": [
    "Öğrenci-işletme eşleştirme çalışmaları sürdürüldü; staj sözleşmeleri ve ilgili evrakların hazırlanmasına devam edildi.",
    "Atölye tezgahlarının periyodik bakımı yapıldı; tespit edilen eksiklikler giderildi, atölye şeflerine teknik destek verildi.",
    "İş sağlığı ve güvenliği denetimi kapsamında koruyucu muhafazalar, acil stop butonları ve kişisel koruyucu donanım (KKD) durumu kontrol edildi.",
    "İşletmede mesleki eğitim gören öğrencilerin işletme ziyaretleri planlandı, ilk ziyaretler gerçekleştirildi.",
    "Atölyede kullanılan kesici takım ve yardımcı ekipmanların stok durumu kontrol edildi, eksik takımlar için tedarik talebi oluşturuldu.",
    "Rehberlik servisi ile işbirliği içinde sınıf rehberlik faaliyetleri kapsamında atölye/meslek tanıtım çalışmalarına destek verildi.",
    "Staj yapan öğrencilerin işletme ile okul arasındaki devam-devamsızlık bilgi akışı düzenli olarak takip edildi.",
    "Atölye elektrik tesisatı ve topraklama hatlarının periyodik kontrolü için ilgili birimle görüşüldü."
  ],
  "Kasım": [
    "1. dönem sınavlarına yönelik atölye ve laboratuvar hazırlıkları tamamlandı.",
    "Atölye makinelerinin periyodik bakımı ve küçük onarımları yapıldı; makine kartları güncellendi.",
    "Staj/işletmede mesleki eğitim gören öğrencilerin işletme ziyaretleri koordine edildi, devam-devamsızlık durumları takip edildi.",
    "1. dönem beceri sınavı/kalfalık-ustalık sınavı hazırlıkları kapsamında atölye düzeni ve sınav istasyonları planlandı.",
    "Tezgah bazlı arıza kayıtları gözden geçirildi, tekrar eden arızalar için kalıcı çözüm/parça değişimi planlandı.",
    "Staj yapan öğrencilerin dönem notu/performans değerlendirme ön çalışmaları işletme yetkilileriyle koordine edildi.",
    "Okul yönetimiyle atölye bütçe ve yedek parça ihtiyaç planlaması toplantısı yapıldı.",
    "Atölye ortam aydınlatma ve havalandırma sisteminin periyodik kontrolü yapıldı."
  ],
  "Aralık": [
    "1. dönem sonuna doğru atölye/laboratuvar genel bakım ve düzenleme çalışmaları yapıldı.",
    "Öğrencilerin dönem sonu beceri/performans değerlendirmeleri için gerekli atölye düzenlemeleri yapıldı.",
    "Yılbaşı tatiline hazırlık kapsamında makine-teçhizatın güvenli şekilde kapatılması ve envanter kontrolü yapıldı.",
    "Dönem sonu beceri/performans değerlendirmeleri için gerekli ölçme-değerlendirme formları (performans kriterleri, dönem not fişi) hazırlandı.",
    "Veli toplantısı kapsamında öğrenci devamsızlık ve başarı durumları ile ilgili bilgilendirme çalışması yapıldı.",
    "Yıl sonu tatiline girmeden önce atölyedeki tüm makinelerin enerjisinin kesilmesi ve güvenlik kontrolü sağlandı.",
    "Stajyer öğrencilerin dönem sonu işletme değerlendirme (dönem not fişi) süreci tamamlandı.",
    "Atölye temizlik malzemesi ve sarf malzeme stok kontrolü yapılarak 2. dönem için tedarik planlaması yapıldı."
  ],
  "Ocak": [
    "1. dönem değerlendirmesi yapıldı; atölye/laboratuvar kullanım ve bakım kayıtları gözden geçirildi.",
    "2. döneme hazırlık kapsamında atölye tezgahlarının genel bakımı ve güvenlik kontrolü yapıldı.",
    "Yarıyıl tatili döneminde ihtiyaç duyulan büyük bakım-onarım çalışmaları planlandı ve yürütüldü.",
    "Yarıyıl tatilinde ihtiyaç duyulan büyük bakım-onarım çalışmaları (motor, elektrik aksamı, hidrolik/pnömatik sistemler) için teknik servisle görüşüldü.",
    "1. dönem sonu itibarıyla makine arıza/onarım kayıtları değerlendirilerek yıllık bakım planı güncellendi.",
    "2. dönem staj/işletme programı için işletme kontenjanları ve öğrenci talepleri yeniden gözden geçirildi.",
    "Atölye zemin, aydınlatma ve ısıtma sistemlerinin 2. döneme hazır olup olmadığı kontrol edildi.",
    "Sorumluluk sınavına girecek öğrenciler için atölye/laboratuvar uygulama sınavı planlaması yapıldı."
  ],
  "Şubat": [
    "2. dönem başlangıcında atölye ve laboratuvarların eğitime hazır hâle getirilmesi sağlandı.",
    "Staj/işletmede mesleki eğitim programının 2. dönem takvimi ve öğrenci-işletme durumları gözden geçirildi.",
    "Atölye makinelerinin periyodik bakımı yapıldı; eksik yedek parça ihtiyaçları tespit edildi.",
    "2. dönem staj/işletme eşleştirmeleri tamamlanarak işletme belirleme komisyon tutanakları düzenlendi.",
    "Atölyede kullanılan ölçü aletlerinin (kumpas, mikrometre vb.) kalibrasyon durumu kontrol edildi.",
    "Makine koruyucu bakım planına göre tezgahların yağlama, temizlik ve ayar işlemleri gerçekleştirildi.",
    "Zümre öğretmenleriyle 2. dönem ortak sınav soruları ve soru havuzu çalışmaları koordine edildi.",
    "Veli görüşmeleri kapsamında staj/atölye performansı düşük öğrenciler için bireysel değerlendirme yapıldı."
  ],
  "Mart": [
    "Atölye ve laboratuvarların periyodik bakım ve iş sağlığı-güvenliği denetimleri sürdürüldü.",
    "Staj yapan öğrencilerin işletme ziyaretleri ve değerlendirmeleri koordine edildi.",
    "2. dönem sınavlarına yönelik atölye/laboratuvar hazırlıkları yapıldı.",
    "Atölyede kullanılan elektrikli el aletlerinin periyodik güvenlik kontrolü yapıldı.",
    "İşletmede staj yapan öğrencilerin ara dönem devamsızlık/performans takibi yapılarak gerekli uyarılar iletildi.",
    "2. dönem beceri sınavı/kalfalık-ustalık sınavı için atölye düzeni ve komisyon planlaması yapıldı.",
    "Atölye/laboratuvar durum tespit ve eksiklik belirleme formu güncellendi, tespit edilen eksiklikler okul yönetimine raporlandı.",
    "Makine yedek parça stok sayımı yapılarak eksik parçalar için satın alma talebi oluşturuldu."
  ],
  "Nisan": [
    "Bir sonraki eğitim-öğretim yılına ait staj/işletmede mesleki eğitim programının planlanması çalışmalarına başlandı.",
    "Atölye tezgahlarının periyodik bakımı ve iş sağlığı-güvenliği denetimi yapıldı; tespit edilen eksiklikler giderildi.",
    "Alan şefleri toplantısına katılım sağlandı; staj programı ve İSG eksiklikleri gibi gündem maddeleri değerlendirildi.",
    "Önümüzdeki öğretim yılı için işletmede mesleki eğitim yapılacak işletmelerin ön tespiti ve görüşmeleri başlatıldı.",
    "Atölyedeki tüm tezgahların genel teknik kontrolü yapılarak yaz döneminde yapılacak kapsamlı bakım listesi oluşturuldu.",
    "Mezuniyet aşamasına gelen 12. sınıf öğrencilerinin staj/işletme dönem sonu değerlendirmeleri başlatıldı.",
    "Norm kadro ve ders dağıtım çalışmalarına yönelik alan şefliği görüşü okul yönetimine iletildi.",
    "İş sağlığı ve güvenliği kurulu toplantısına katılım sağlandı, atölyeye ilişkin İSG eksiklikleri raporlandı.",
    "Staj dönemine hazırlık kapsamında çevredeki işletmeler ziyaret edilerek kontenjan ve çalışma koşulları hakkında bilgi alındı.",
    "İşletmelerde mesleki eğitim görecek öğrenciler için gerekli evrakların (kontenjan formu, öğrenci talep formu) hazırlanmasına destek verildi.",
    "Staj yerleştirme sürecinde işletme yetkilileriyle görüşülerek uygun pozisyonların belirlenmesine yardımcı olundu."
  ],
  "Mayıs": [
    "12. sınıf öğrencilerinin işletmelerde beceri eğitimi / kalfalık-ustalık beceri sınavlarına yönelik hazırlık ve koordinasyon çalışmaları yürütüldü.",
    "Yeni öğretim yılı staj/işletmede mesleki eğitim programı kapsamında öğrenci-işletme eşleştirme çalışmaları sürdürüldü.",
    "Atölye ve laboratuvarların yıl sonu genel bakımı ve envanter sayımı planlanmaya başlandı.",
    "12. sınıf öğrencilerinin kalfalık-ustalık/beceri sınavı komisyon çalışmalarına katılım sağlandı.",
    "Mezun olacak öğrencilerin diploma/sertifika süreçleri ile ilgili evrak hazırlığı yapıldı.",
    "Gelecek öğretim yılı için makine-teçhizat ihtiyaç listesi hazırlanarak okul yönetimine sunuldu.",
    "Atölyede yıl sonu temizlik ve düzenleme çalışmalarına başlandı, kullanılmayan/hurda malzemelerin tasnifi yapıldı.",
    "Staj yapan öğrencilerin işletme değerlendirme formları toplanarak dönem sonu not fişleri tamamlandı.",
    "Öğrenci-işletme eşleştirmesinde öğrencinin dalı, başarı durumu ve ulaşım imkânı değerlendirilerek karar verildi.",
    "Yeni eğitim-öğretim yılı staj planlaması kapsamında işletme listesinin güncellenmesine katkı sağlandı.",
    "Staj yerleştirmesi tamamlanan öğrencilerin işletmelere sevk sürecindeki evrak işlemleri yürütüldü."
  ],
  "Haziran": [
    "Yıl sonu değerlendirmesi yapıldı; atölye/laboratuvar demirbaş ve makine envanteri sayımı tamamlandı.",
    "Mezun olacak öğrencilerin işe yerleştirme ve mezunları izleme çalışmaları ilgili alan öğretmenleriyle birlikte yürütüldü.",
    "Yaz döneminde yapılacak büyük bakım-onarım çalışmaları planlandı; gelecek öğretim yılı hazırlıkları başlatıldı.",
    "Mezun öğrencilerin işe yerleştirme ve izleme çalışmaları kapsamında işletmelerle iletişime geçildi.",
    "Atölye/laboratuvar demirbaş sayımı tamamlanarak kayıtlar güncellendi, eksik/hasarlı malzemeler tutanağa bağlandı.",
    "Yaz tatili döneminde yapılacak kapsamlı (6 aylık) bakım çalışmaları için takvim oluşturuldu.",
    "Gelecek öğretim yılına ait atölye/laboratuvar kullanım talimatlarının güncellenmesi çalışmalarına başlandı.",
    "Yıl sonu alan şefleri değerlendirme toplantısına katılım sağlandı."
  ]
};
/* Gerçek makine envanterinden türetilen, tezgaha özel öneri cümleleri —
   elle onlarca cümle yazmak yerine envanterdeki HER makineyle (hangi
   atölyede, kaçıncı tezgah olduğu dahil) otomatik eşleşiyor; siz makine
   eklediğinizde/çıkardığınızda ayrıca güncellemenize gerek yok.
   Cümle "{oda} — {makine-ve-numarası}: {aksiyon}" kalıbında kuruluyor —
   aksiyon kısmı bilerek "yapıldı/tamamlandı" gibi iddialı/sorumluluk
   yükleyen ifadeler DEĞİL; bakım-onarımı fiilen yapan atölye şeflerine
   verilen destek/bilgilendirme/katkı ifadeleri (kullanıcı talebi) —
   ama hepsi aynı kalıpta da değil, bilgilendirme/destek/katkı/iletildi
   gibi onlarca farklı ifade karışık kullanılıyor. */
function makineOdaKisaAdi(lab) {
  const temiz = (lab || "").trim();
  // "KOD - ..." önekli (ör. "B3 - İmalat İşlemleri Atölyesi", envanterin
  // hazır seed verisi) biçimde kodu çıkarıp kısa "B3 Atölyesi" etiketi
  // üretir. ÖNEKSİZ bir ad geldiğinde (ör. Envanter formunun kendi "Oda
  // Seçimi" dropdown'ından — odaSecenekleriHtml() — doğrudan S.rooms'tan
  // seçilen "CAD-CAM Laboratuvarı" gibi bir isim) eskiden kodu boş, türü
  // de hep "Atölyesi" varsayıp İKİ FARKLI atölyeyi ("İmalat Yöntemleri
  // Atölyesi" / "İmalat İşlemleri Atölyesi") aynı kısa etikete indirgiyor,
  // "CAD-CAM"daki tireyi de yanlışlıkla kod sanıyordu (denetimde bulundu).
  // Önek yoksa odanın TAM adını olduğu gibi kullanmak bu belirsizliği
  // tamamen ortadan kaldırıyor.
  // Tire etrafında EN AZ BİR boşluk şart ("B1 - İmalat..." gibi) — yoksa
  // "CAD-CAM Laboratuvarı" gibi kendi içinde boşluksuz tireli bir adın
  // "CAD" kısmını yanlışlıkla oda kodu sanır (denetimde tam bu örnekle
  // bulundu).
  const eslesme = /^([A-Za-z0-9]+)\s+-\s+/.exec(temiz);
  if (!eslesme) return temiz || "Atölye";
  const kod = eslesme[1];
  const laboratuvarMi = /lab\.?$/i.test(temiz);
  return kod + " " + (laboratuvarMi ? "Laboratuvarı" : "Atölyesi");
}
function makineNumaralandirilmisAdi(m) {
  const ayniTip = S.envanter.makineler.filter(x => x.ad === m.ad && x.lab === m.lab);
  if (ayniTip.length <= 1) return m.ad;
  const sira = ayniTip.findIndex(x => x.id === m.id) + 1;
  return sira + " numaralı " + m.ad;
}
const SEFLIK_MAKINE_AKSIYON_SABLONLARI = [
  // Bakım
  "bakım ihtiyacı tespit edilerek atölye şefine bildirildi",
  "periyodik bakımının yapılmasına destek sağlandı",
  "bakım sürecinde atölye şefine yardımcı olundu",
  "bakım planı gözden geçirilerek ilgili birime bilgi verildi",
  "yağlama ve temizlik ihtiyacı not edilip atölye şefliğine iletildi",
  // Arıza tespiti
  "arıza tespiti yapılarak durum atölye şefliğine iletildi",
  "arızanın tespit edilmesine yardımcı olundu",
  "arıza kaynağının belirlenmesinde atölye şefine destek verildi",
  "üzerinde gözlemlenen aksaklık kayıt altına alındı",
  // Arıza bilgilendirme
  "arıza durumu hakkında atölye şefliği bilgilendirildi",
  "arızayla ilgili bilgi teknik servise iletildi",
  "tespit edilen sorun hakkında atölye şefine bilgi verildi",
  "arıza bildirimi ilgili birime yapıldı",
  // Genel çalışma / kontrol
  "genel kontrolü yapılarak gözlemler not edildi",
  "üzerinde yürütülen çalışmalara katkı sağlandı",
  "güvenlik kontrolleri (acil stop, koruyucu siperlik, topraklama) gözden geçirildi",
  "kullanım talimatının güncellenmesine destek olundu",
  "yedek parça ihtiyacı belirlenerek ilgili birime bildirildi",
  "hassasiyet/kalibrasyon kontrolüne yardımcı olundu",
  "öğrenci kullanımı öncesi genel kontrolüne katkı sağlandı",
  // Daha somut/teknik (Atölye Bakım Formu'ndaki gerçek kontrol maddeleriyle
  // tutarlı) birkaç örnek — havuzun tamamı bu kadar ayrıntılı değil,
  // sadece arada biraz daha dolgun bir cümle gelsin diye birkaç tane var.
  "kılavuz yüzeylerinin temizliği ve yağlanması konusunda atölye şefine destek sağlandı",
  "rulman ve yatak kontrolü yapılarak gresleme ihtiyacı atölye şefine bildirildi",
  "elektrik panosu ve bağlantılarının kontrolüne yardımcı olundu",
  "soğutma sıvısı seviyesi ve hortum bağlantıları kontrol edilerek gözlemler not edildi",
  "takım tutucu ve mandren temizliğine katkı sağlandı",
  "hidrolik/pnömatik hortum ve bağlantılarındaki aşınma gözlemlenip atölye şefine iletildi",
  "vida bağlantılarının sıkılık kontrolüne destek verildi",
  "filtre temizliği ve değişim ihtiyacı atölye şefine bildirildi"
];
/* Havuzun makineden türeyen kısmı tek başına en az HEDEF_MAKINE_CUMLE_SAYISI
   kadar farklı cümle üretsin istiyoruz (kullanıcı talebi: "Değiştir"e her
   bastığında 8-10 değil, 60-80+ seçenek arasından gelsin). Elinizdeki her
   makine için, aksiyon havuzundaki FARKLI aksiyonlarla birden fazla cümle
   üretiyoruz — makine sayınız azsa kat sayısı otomatik artar, çoksa azalır,
   hedefin altına düşülmez (aksiyon havuzunun boyutuyla sınırlı — aynı
   makineye aynı aksiyon iki kez verilmez). */
const HEDEF_MAKINE_CUMLE_SAYISI = 65;
function seflikMakineTabanliOneriUret(ay) {
  const makineler = S.envanter.makineler;
  if (!makineler || !makineler.length) return [];
  const ayOffset = TR_AYLAR.indexOf(ay) >= 0 ? TR_AYLAR.indexOf(ay) : 0;
  const aksiyonSayisi = SEFLIK_MAKINE_AKSIYON_SABLONLARI.length;
  const katSayisi = Math.min(aksiyonSayisi, Math.max(1, Math.ceil(HEDEF_MAKINE_CUMLE_SAYISI / makineler.length)));
  const sonuc = [];
  makineler.forEach((m, mi) => {
    const oda = makineOdaKisaAdi(m.lab);
    const ad = makineNumaralandirilmisAdi(m);
    for (let k = 0; k < katSayisi; k++) {
      // 13, aksiyonSayisi (şu an 28) ile aralarında asal olduğu için k arttıkça
      // aynı makine için hep FARKLI bir aksiyon seçilir, tekrar etmez.
      const aksiyonIdx = (mi * 7 + k * 13 + ayOffset * 3) % aksiyonSayisi;
      sonuc.push(`${oda} — ${ad}: ${SEFLIK_MAKINE_AKSIYON_SABLONLARI[aksiyonIdx]}.`);
    }
  });
  return sonuc;
}
function seflikTarihinAyi(tarihStr) {
  const ilkTarih = (tarihStr || "").split("\n")[0];
  const d = parseTrTarih(ilkTarih);
  if (d) return TR_AYLAR[d.getMonth()];
  const m = /(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)/.exec(tarihStr || "");
  return m ? m[1] : null;
}
function seflikGercekBakimMetni(pzt, gunSonIndex) {
  if (!pzt) return "";
  const sonTarih = new Date(pzt);
  sonTarih.setDate(sonTarih.getDate() + gunSonIndex);
  const cumleler = [];
  S.envanter.makineler.forEach(m => {
    (m.bakimKayitlari || []).forEach(b => {
      const bd = parseTrTarih(b.tarih);
      if (bd && bd >= pzt && bd <= sonTarih) {
        cumleler.push(`${m.ad} makinesine${b.tip ? " " + b.tip : ""} bakım yapıldı${b.islemler ? " (" + b.islemler + ")" : ""}.`);
      }
    });
  });
  // Atölye Bakım Formu kartları: o hafta içinde oluşturulmuş bir kart varsa,
  // doldurduğunuz gerçek checklist'ten (sorunlu madde sayısı + açıklama) türetilmiş
  // bir cümle üretilir — genel şablonlardan önce her zaman bu gerçek kayıt kullanılır.
  S.bakimKartlari.forEach(k => {
    const bd = parseTrTarih(k.olusturmaTarihi);
    if (!bd || bd < pzt || bd > sonTarih) return;
    const m = makineById(k.makineId);
    const tanim = BAKIM_FORMU_TURLERI[k.tur];
    if (!m || !tanim) return;
    const sorun = bakimKartiSorunSayisi(k);
    if (sorun > 0) {
      cumleler.push(`${m.ad} makinesi için ${tanim.label.toLowerCase()} bakım formu dolduruldu; ${sorun} maddede sorun tespit edildi${k.aciklama ? " (" + k.aciklama + ")" : ""}.`);
    } else {
      cumleler.push(`${m.ad} makinesi için ${tanim.label.toLowerCase()} bakım formu dolduruldu, kontrol edilen maddelerde sorun tespit edilmedi.`);
    }
  });
  return cumleler.join(" ");
}
/* Atölye geneli küçük onarım/bakım ifadeleri — belirli bir makineye bağlı
   değil, aya da bağlı değil, her ay havuza dahil edilir. */
const SEFLIK_KUCUK_ONARIM_HAVUZU = [
  "Atölyedeki priz, anahtar, aydınlatma armatürü gibi küçük elektrik aksaklıkları tespit edilerek ilgili birime bildirildi.",
  "Masa, sandalye ve çalışma tezgahlarındaki küçük mekanik arızaların (vida gevşemesi, menteşe, ayak dengesizliği vb.) onarımına yardımcı olundu.",
  "Atölye kapı/pencere, dolap kilidi gibi küçük donanım onarımlarında destek sağlandı.",
  "El aletleri ve yardımcı ekipmanların (pense, anahtar takımı, matkap ucu vb.) tedarikine katkı sağlandı.",
  "Atölye içi küçük tamirat ihtiyaçları tespit edilip takip listesine eklendi.",
  "Atölyedeki aydınlatma ve priz tesisatının genel kontrolüne yardımcı olundu."
];
function seflikAyHavuzu(ay) {
  return (ALAN_SEFI_AYLIK_GOREV_HAVUZU[ay] || []).concat(SEFLIK_KUCUK_ONARIM_HAVUZU, seflikMakineTabanliOneriUret(ay));
}
function seflikOneriMetni(ay, pzt, gunSonIndex) {
  const gercek = seflikGercekBakimMetni(pzt, gunSonIndex);
  if (gercek) return gercek;
  const havuz = seflikAyHavuzu(ay);
  if (!havuz.length) return "";
  return havuz[Math.floor(Math.random() * havuz.length)];
}
function seflikIslerOneriDegistir(raporId, kayitId) {
  const r = seflikRaporById(raporId);
  if (!r) return;
  const k = r.kayitlar.find(x => x.id === kayitId);
  if (!k) return;
  const ay = seflikTarihinAyi(k.tarih);
  const havuz = ay ? seflikAyHavuzu(ay) : [];
  if (!havuz.length) { alert("Bu satır için otomatik öneri havuzu bulunamadı — elle yazabilirsiniz."); return; }
  // Sırayla değil, gerçekten rastgele seçiyoruz — havuzda birden fazla
  // seçenek varsa, art arda aynısı gelmesin diye şu anki cümleyi hariç tutuyoruz.
  const secenekler = havuz.length > 1 ? havuz.filter(c => c !== k.isler) : havuz;
  k.isler = secenekler[Math.floor(Math.random() * secenekler.length)];
  save(); renderMain();
}
/* ---- Ders Programından Otomatik Oluşturma ----
   "Planlama Bakım Onarım (Alan Şefi)" dersinin haftalık hangi gün(ler)e
   kaç saat yerleştiğini Ders Dağıtım'ın ürettiği S.schedule'dan okuyup,
   seçilen ay için Akademik Takvim'deki haftalara göre tarih/gün/saat
   satırlarını otomatik üretir. Tatil haftaları otomatik işaretlenir;
   tek günlük resmi bayramlar (takvimde ayrı hafta olarak tutulmadığı
   için) otomatik yakalanmaz — o satırı elle düzeltmeniz gerekir. */
function alanSefiPlanlamaKursu() {
  return S.courses.find(c => /alan\s*şefi/i.test(c.name || "") && /planlama/i.test(c.name || "")) || null;
}
function alanSefiGunlukSaatler() {
  // Önce elle girilmiş haftalık saat ayarına bak (bkz. renderSeflikHaftalikSaatKarti)
  // — varsa, Ders Programı'ndaki dağıtıma hiç bakılmaz, kullanıcı zamanlayıcıyla
  // hiç uğraşmadan doğrudan kendi haftalık düzenini girebilir.
  if (S.seflikHaftalikSaatOverride && S.seflikHaftalikSaatOverride.some(x => x > 0)) {
    return S.seflikHaftalikSaatOverride.slice();
  }
  const kurs = alanSefiPlanlamaKursu();
  const gunSaat = [0, 0, 0, 0, 0];
  if (!kurs) return gunSaat;
  Object.keys(S.schedule).forEach(key => {
    const cell = S.schedule[key];
    if (cell.courseId === kurs.id && cell.day >= 0 && cell.day <= 4) gunSaat[cell.day]++;
  });
  return gunSaat;
}
const SEFLIK_HAFTA_GUNLERI = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"];
function updateSeflikHaftalikSaat(gunIndex, value) {
  const gunSaat = Array.isArray(S.seflikHaftalikSaatOverride) ? S.seflikHaftalikSaatOverride.slice() : [0, 0, 0, 0, 0];
  gunSaat[gunIndex] = Math.max(0, parseInt(value, 10) || 0);
  S.seflikHaftalikSaatOverride = gunSaat;
  save(); renderMain();
}
function seflikHaftalikSaatTemizle() {
  S.seflikHaftalikSaatOverride = null;
  save(); renderMain();
}
function renderSeflikHaftalikSaatKarti() {
  const aktif = S.seflikHaftalikSaatOverride && S.seflikHaftalikSaatOverride.some(x => x > 0);
  const gunSaat = aktif ? S.seflikHaftalikSaatOverride : [0, 0, 0, 0, 0];
  return `
  <div class="card no-print">
    <h2>Haftalık Saat Ayarı</h2>
    <p class="small">Normalde haftalık şeflik saatleri Ders Programı'ndaki "Planlama Bakım Onarım (Alan Şefi)" dersinin dağıtımından otomatik okunur. Ders Programı'yla uğraşmak istemiyorsanız, hangi gün kaç saat şeflik yapacağınızı buradan doğrudan girin — "Ders Programından Otomatik Oluştur" bundan sonra bu saatleri kullanır.</p>
    <div class="row" style="flex-wrap:wrap;gap:12px;">
      ${SEFLIK_HAFTA_GUNLERI.map((gun, i) => `
        <div><label class="small">${gun}</label><input type="number" min="0" style="width:70px" value="${gunSaat[i] || ''}" placeholder="0" onchange="updateSeflikHaftalikSaat(${i}, this.value)"></div>`).join("")}
    </div>
    ${aktif ? `<div class="row" style="margin-top:8px;"><button class="btn" onclick="seflikHaftalikSaatTemizle()">Elle Girişi Temizle (Ders Programı'na Dön)</button></div>` : ""}
  </div>`;
}
function seflikGunGruplariOlustur(gunSaat) {
  const gruplar = [];
  let i = 0;
  while (i < 5) {
    if (!gunSaat[i]) { i++; continue; }
    let j = i;
    while (j + 1 < 5 && gunSaat[j + 1] === gunSaat[i]) j++;
    gruplar.push({ gunIndexleri: Array.from({ length: j - i + 1 }, (_, k) => i + k), saatGunluk: gunSaat[i] });
    i = j + 1;
  }
  return gruplar;
}
function seflikAySecenekleri() {
  const t = S.akademikTakvim;
  if (!t || !Array.isArray(t.haftalar)) return [];
  const map = new Map();
  t.haftalar.forEach(h => {
    if (!h.pazartesi) return;
    const d = parseTrTarih(h.pazartesi);
    if (!d) return;
    const ay = TR_AYLAR[d.getMonth()], yil = d.getFullYear();
    map.set(ay + " " + yil, { ay, yil });
  });
  return Array.from(map.values()).sort((a, b) => a.yil - b.yil || TR_AYLAR.indexOf(a.ay) - TR_AYLAR.indexOf(b.ay));
}
function seflikOtomatikOlusturModal() {
  const secenekler = seflikAySecenekleri();
  const root = document.getElementById("modal-root");
  if (!secenekler.length) {
    root.innerHTML = `
      <div class="modal-bg" onclick="if(event.target===this) closeModal()">
        <div class="modal" style="width:360px;">
          <h3>Ders Programından Otomatik Oluştur</h3>
          <p class="small">Bunun çalışması için Ayarlar &gt; Akademik Takvim'de Pazartesi tarihli haftalık takvim bulunmalı. "Haftaları Otomatik Oluştur" ile hemen kurabilirsiniz.</p>
          <div class="row"><button class="btn" onclick="closeModal()">Tamam</button></div>
        </div>
      </div>`;
    return;
  }
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:380px;">
        <h3>Ders Programından Otomatik Oluştur</h3>
        <p class="small">Seçtiğiniz ay için, Ders Programı'ndaki "Planlama Bakım Onarım (Alan Şefi)" gününüze göre tarih/gün/egzersiz saati satırları otomatik oluşturulur; tatil haftaları da işaretlenir. "Yapılan İşler" sütunu, o tarihe denk gelen gerçek bir makine bakım kaydınız varsa onunla, yoksa alan şefliği görevlerine dayalı genel bir öneriyle otomatik doldurulur — beğenmezseniz her satırdaki "Öneri Değiştir" ile başka bir öneriye geçebilir, ya da doğrudan elle değiştirebilirsiniz. (Tek günlük resmi bayramlar takvimde ayrı hafta olmadığı için otomatik yakalanmaz, o satırı elle düzeltebilirsiniz.)</p>
        <label class="small">Ay</label>
        <select id="sr-oto-ay" style="width:100%">
          ${secenekler.map(s => `<option value="${s.ay} ${s.yil}">${s.ay} ${s.yil}</option>`).join("")}
        </select>
        <div class="row">
          <button class="btn primary" onclick="seflikOtomatikOlustur(document.getElementById('sr-oto-ay').value)">Oluştur</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function seflikOtomatikOlustur(aySecim) {
  const parcalar = aySecim.split(" ");
  const yil = Number(parcalar.pop());
  const ay = parcalar.join(" ");
  const t = S.akademikTakvim;
  const gunSaat = alanSefiGunlukSaatler();
  const gunAdlari = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"];
  const gunGruplari = seflikGunGruplariOlustur(gunSaat);
  if (!gunGruplari.length) {
    closeModal();
    alert('Haftalık şeflik saatiniz bulunamadı. Ya Ders Programı > Ders Dağıtım\'dan "Planlama Bakım Onarım (Alan Şefi)" dersine gün atayın, ya da bu ekrandaki "Haftalık Saat Ayarı" kartından hangi gün kaç saat olduğunu doğrudan elle girin.');
    return;
  }
  let r = S.seflikRaporlari.find(x => x.ay === aySecim);
  if (!r) { r = { id: uid("sr"), ay: aySecim, kayitlar: [] }; S.seflikRaporlari.push(r); }

  const ilgiliHaftalar = t.haftalar.filter(h => {
    if (!h.pazartesi) return false;
    const d = parseTrTarih(h.pazartesi);
    return d && TR_AYLAR[d.getMonth()] === ay && d.getFullYear() === yil;
  });

  let eklenen = 0;
  ilgiliHaftalar.forEach(h => {
    const pzt = parseTrTarih(h.pazartesi);
    if (h.tatilMi) {
      const varMi = r.kayitlar.some(k => k.tarih === h.tarihAraligi);
      if (!varMi) {
        r.kayitlar.push({ id: uid("srk"), tarih: h.tarihAraligi, gun: "", saat: "-", isler: h.tatilAdi || "TATİL" });
        eklenen++;
      }
      return;
    }
    gunGruplari.forEach(g => {
      const tarihStr = g.gunIndexleri.map(gi => { const d = new Date(pzt); d.setDate(d.getDate() + gi); return formatTrTarih(d); }).join("\n");
      if (r.kayitlar.some(k => k.tarih === tarihStr)) return;
      const gunStr = g.gunIndexleri.map(gi => gunAdlari[gi]).join("\n");
      const isler = seflikOneriMetni(ay, pzt, g.gunIndexleri[g.gunIndexleri.length - 1]);
      r.kayitlar.push({ id: uid("srk"), tarih: tarihStr, gun: gunStr, saat: String(g.saatGunluk * g.gunIndexleri.length), isler });
      eklenen++;
    });
  });

  activeSeflikRaporId = r.id;
  save(); closeModal(); renderMain();
  alert(eklenen ? `${eklenen} satır eklendi. "Yapılan İşler" sütunu otomatik önerilerle dolduruldu — gözden geçirip beğenmediklerinizi "Öneri Değiştir" ile başka bir öneriyle değiştirebilir ya da elle düzenleyebilirsiniz.` : "Eklenecek yeni satır bulunamadı (bu ay için satırlar zaten mevcut).");
}
function srAyDegisti() {
  const sel = document.getElementById("sr-ay");
  const elle = document.getElementById("sr-ay-elle");
  if (sel && elle) elle.style.display = sel.value === "__diger__" ? "block" : "none";
}
function addSeflikRaporu() {
  const root = document.getElementById("modal-root");
  const secenekler = seflikAySecenekleri();
  const ayAlani = secenekler.length
    ? `<select id="sr-ay" style="width:100%" onchange="srAyDegisti()">
        ${secenekler.map(s => `<option value="${s.ay} ${s.yil}">${s.ay} ${s.yil}</option>`).join("")}
        <option value="__diger__">Diğer (listede yok, elle yazacağım)</option>
      </select>
      <input type="text" id="sr-ay-elle" placeholder="örn. Mayıs 2026" style="width:100%;display:none;margin-top:6px;">`
    : `<input type="text" id="sr-ay" placeholder="örn. Mayıs 2026" style="width:100%">`;
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:360px;">
        <h3>Yeni Aylık Rapor</h3>
        <label class="small">Ay</label>
        ${secenekler.length ? '<p class="small">Liste, Ayarlar &gt; Akademik Takvim\'deki haftalardan geliyor; takvimde olmayan bir ay için "Diğer"i seçip elle yazabilirsiniz.</p>' : ''}
        ${ayAlani}
        <div class="row">
          <button class="btn primary" onclick="saveNewSeflikRaporu()">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewSeflikRaporu() {
  const secim = document.getElementById("sr-ay").value.trim();
  const elleAlani = document.getElementById("sr-ay-elle");
  const ay = (secim === "__diger__" && elleAlani) ? elleAlani.value.trim() : secim;
  if (!ay || ay === "__diger__") { alert("Ay girin."); return; }
  const r = { id: uid("sr"), ay, kayitlar: [] };
  S.seflikRaporlari.push(r);
  activeSeflikRaporId = r.id;
  save(); closeModal(); renderMain();
}
function deleteSeflikRaporu(id) {
  if (!confirm("Bu aylık rapor silinsin mi?")) return;
  S.seflikRaporlari = S.seflikRaporlari.filter(r => r.id !== id);
  if (activeSeflikRaporId === id) activeSeflikRaporId = null;
  save(); renderMain();
}
function selectSeflikRaporu(id) { activeSeflikRaporId = id; renderMain(); }
function addSeflikKayit(raporId) {
  const r = seflikRaporById(raporId);
  if (!r) return;
  r.kayitlar.push({ id: uid("srk"), tarih: "", gun: "", saat: "", isler: "" });
  save(); renderMain();
}
function updateSeflikKayit(raporId, kayitId, field, value) {
  const r = seflikRaporById(raporId);
  if (!r) return;
  const k = r.kayitlar.find(x => x.id === kayitId);
  if (!k) return;
  k[field] = value;
  save();
}
function removeSeflikKayit(raporId, kayitId) {
  if (!confirm("Bu satır silinsin mi?")) return;
  const r = seflikRaporById(raporId);
  if (!r) return;
  r.kayitlar = r.kayitlar.filter(x => x.id !== kayitId);
  save(); renderMain();
}
function renderSeflikRaporDetay(r) {
  const k = S.kurumBilgileri;
  const rows = r.kayitlar.map(k2 => `
    <tr>
      <td><textarea class="no-print" rows="2" style="width:110px;border:none;resize:vertical;font-family:inherit;font-size:11.5px;" oninput="updateSeflikKayit('${r.id}','${k2.id}','tarih',this.value)" onblur="save()">${escHtml(k2.tarih)}</textarea><div class="print-only">${nlToBr(k2.tarih)}</div></td>
      <td><textarea class="no-print" rows="2" style="width:100px;border:none;resize:vertical;font-family:inherit;font-size:11.5px;" oninput="updateSeflikKayit('${r.id}','${k2.id}','gun',this.value)" onblur="save()">${escHtml(k2.gun)}</textarea><div class="print-only">${nlToBr(k2.gun)}</div></td>
      <td><input class="no-print" type="text" value="${escHtml(String(k2.saat))}" style="width:44px" onchange="updateSeflikKayit('${r.id}','${k2.id}','saat',this.value); renderMain();"><span class="print-only-inline">${escHtml(String(k2.saat))}</span></td>
      <td><textarea class="no-print" rows="2" style="width:100%;border:none;resize:vertical;font-family:inherit;font-size:11.5px;" oninput="updateSeflikKayit('${r.id}','${k2.id}','isler',this.value)" onblur="save()">${escHtml(k2.isler)}</textarea><div class="print-only">${nlToBr(k2.isler)}</div>
        <button class="btn no-print" style="padding:3px 8px;font-size:10.5px;margin-top:3px;" onclick="seflikIslerOneriDegistir('${r.id}','${k2.id}')" title="Bu ay için başka bir öneri metni getirir">Öneri Değiştir</button></td>
      <td class="no-print"><button class="btn danger" onclick="removeSeflikKayit('${r.id}','${k2.id}')">Sil</button></td>
    </tr>`).join("");
  const toplam = seflikToplamSaat(r);
  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Ay:</b> ${escHtml(r.ay)}</span>
      <span><b>Toplam Egzersiz Saati:</b> ${toplam}</span>
      <button class="btn" onclick="addSeflikKayit('${r.id}')">Satır Ekle</button>
    </div>
  </div>
  <div style="margin-bottom:14px;text-align:center;">
    <div style="font-weight:700;">${escHtml((k.okulAdi || "").toLocaleUpperCase("tr-TR"))} MÜDÜRLÜĞÜNE</div>
  </div>
  <p class="small" style="margin-bottom:14px;">Okulunuzda ${escHtml(k.alanAdi)} Alan Şefliği görevini yürütmekteyim. Görevimle ilgili olarak ${escHtml((r.ay || "").toLocaleUpperCase("tr-TR"))} ayına ait Planlama ve Bakım Onarım raporu aşağıdaki gibidir.</p>
  <p class="small" style="margin-bottom:14px;">Bilgilerinize arz ederim.</p>
  <div style="text-align:right;margin-bottom:20px;">
    <div style="font-weight:600;">${escHtml(k.alanSefiAdi)}</div>
    <div>${escHtml(k.alanSefiUnvani)}</div>
  </div>
  <table><thead><tr><th style="width:110px;">Tarih</th><th style="width:100px;">Gün</th><th style="width:60px;">Egzersiz Saati</th><th>Yapılan İşler</th><th class="no-print"></th></tr></thead>
  <tbody>${rows || `<tr><td colspan="5" class="small">Henüz satır yok.</td></tr>`}
  <tr><td colspan="4" class="small">Not: Rapor, izin veya tatil saatleri Egzersiz Saatinden düşülecektir.</td><td class="no-print"></td></tr>
  <!-- Excel'e indirirken (extractPrintTables) her hücre, kaç sütuna
       colspan ile yayıldığına bakılmaksızın tablodaki TEK bir gerçek <td>
       olarak sayılıyor — bu satırda colspan="2" kullanılsaydı "AYLIK TOPLAM
       EGZERSİZ SAATİ:" 2 sütunu kapladığı için ondan SONRAKİ hücreler
       (toplam saat, "SAAT") bir sütun SOLA kayıp yanlış başlıkların altına
       düşüyordu (gerçek indirilen .xlsx'te doğrulandı: toplam saat
       "Egzersiz Saati" yerine "Gün" sütununun altına düşüyordu). Dört
       gerçek sütunla (Tarih/Gün/Egzersiz Saati/Yapılan İşler) birebir
       eşleşen dört ayrı <td> kullanmak ekranda/PDF'te görünümü neredeyse
       hiç değiştirmiyor (metin iki hücreye bölünüyor) ama Excel'de toplam
       saat artık doğru "Egzersiz Saati" sütununun altına düşüyor. -->
  <tr><td style="font-weight:700;">AYLIK TOPLAM</td><td style="font-weight:700;">EGZERSİZ SAATİ:</td><td style="font-weight:700;">${toplam}</td><td style="font-weight:700;">SAAT</td><td class="no-print"></td></tr>
  </tbody></table>
  <div class="print-no-break" style="margin-top:30px;">
    <div>UYGUNDUR</div>
    <div>.../…/....</div>
    <div style="margin-top:24px;font-weight:600;">${escHtml(k.mudurAdi)}</div>
    <div>Okul Müdürü</div>
  </div>`;
}
function viewSeflikRaporlari() {
  const entries = S.seflikRaporlari.slice();
  if (entries.length && !entries.some(e => e.id === activeSeflikRaporId)) activeSeflikRaporId = entries[0].id;
  if (!entries.length) activeSeflikRaporId = null;
  const active = seflikRaporById(activeSeflikRaporId);
  const listHtml = entries.length === 0 ? "" : `
    <div class="card no-print">
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("seflik-ay", entries.map(e => ({ value: e.id, label: e.ay })), activeSeflikRaporId, "selectSeflikRaporu('{v}')")}
      </div>
    </div>`;
  const dosyaAdi = active ? "Şeflik Aylık Raporu - " + active.ay : "Şeflik Aylık Raporu";
  const content = active ? renderSeflikRaporDetay(active) : `<div class="card small" style="text-align:center;padding:30px 20px;">Henüz aylık rapor oluşturulmadı. "Yeni Ay Ekle" ile başlayın.</div>`;
  return `
  <div class="card no-print">
    <h2>Şeflik Aylık Raporu</h2>
    <p class="small">Alan Şefliği görevi kapsamında her ay okul müdürlüğüne sunulan Planlama ve Bakım Onarım raporu. Her satır bir tarih/tarih aralığı için yapılan işleri ve egzersiz saatini gösterir; aylık toplam otomatik hesaplanır.</p>
    <div class="row" style="margin-top:8px;">
      <button class="btn primary" onclick="seflikOtomatikOlusturModal()">Ders Programından Otomatik Oluştur</button>
      <button class="btn" onclick="addSeflikRaporu()">Boş Ay Ekle</button>
      ${active ? `<button class="btn danger" onclick="deleteSeflikRaporu('${active.id}')">Bu Ayı Sil</button>` : ""}
    </div>
    ${active ? belgeAracCubugu(dosyaAdi) : ""}
  </div>
  ${renderSeflikHaftalikSaatKarti()}
  ${listHtml}
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    <div class="card" style="overflow-x:auto;">${content}</div>
  </div>`;
}

/* ---- Sınav Havuzu ---- */
const TUR_ETIKETLERI = { klasik: "Klasik", test: "Test", uygulamali: "Uygulamalı" };
const FORMAT_ETIKETLERI = { klasik: "Klasik", test: "Test", uygulamali: "Uygulamalı", karma: "Karma" };
let activeSinavSinifId = null;
let activeSinavCourseId = null;
let activeSinavTab = "havuz";
/* Sınav Kağıtları ve Çalışma Soruları aynı altyapıyı (Soru Havuzu'ndan
   seçim + Cevap Anahtarı + Yazdır/İndir) paylaşır, ama ayrı listelerde
   tutulur (S.sinavKagitlari / S.calismaKagitlari) ki sınav hazırlarken
   çalışma kağıtları araya girmesin. "kind" parametresi ("sinav" |
   "calisma") hangi listeyle çalışıldığını belirler. */
let activeKagitId = { sinav: null, calisma: null };

function soruById(id) { return S.sinavHavuzu.sorular.find(x => x.id === id); }
function kagitListesi(kind) { return kind === "calisma" ? S.calismaKagitlari : S.sinavKagitlari; }
function kagitById(id, kind) { return kagitListesi(kind).find(x => x.id === id); }
function kagitEtiketleri(kind) {
  return kind === "calisma"
    ? { baslikVarsayilan: "Çalışma Kağıdı", hazirlaBtn: "Çalışma Kağıdı Hazırla", meta: "Çalışma Kağıdı Bilgilerini Düzenle", bosDurum: "Henüz çalışma kağıdı oluşturulmadı.", sil: "Bu Çalışma Kağıdını Sil", onaySil: "Bu çalışma kağıdı silinsin mi? Bu işlem geri alınamaz." }
    : { baslikVarsayilan: "Sınav Kağıdı", hazirlaBtn: "Sınav Kağıdı Hazırla", meta: "Sınav Kağıdı Bilgilerini Düzenle", bosDurum: "Henüz sınav kağıdı oluşturulmadı.", sil: "Bu Kağıdı Sil", onaySil: "Bu sınav kağıdı silinsin mi? Bu işlem geri alınamaz." };
}
function sinavSiniflari() {
  let list = S.classes.filter(c => c.grade > 0).slice().sort((a, b) => a.name.localeCompare(b.name, "tr", { numeric: true }));
  if (dalFiltresi !== "ALL") {
    list = list.filter(c => {
      if (DAL_OZEL_KATEGORILER.includes(c.dal)) return true;
      const dal = dalTanimiForSinifAdi(c.name);
      return !dal || dal.id === dalFiltresi;
    });
  }
  return list;
}
// Kullanıcı bulgusu + "Yeni Öğretim Yılına Geç" denetimi: bir sınıf bir üst
// sınıfa çıkınca (aynı classId korunarak) o sınıfın ders ataması yeni
// sınıfın müfredatına göre değişiyor — eski dersin (ör. 9. sınıfın Teknik
// Resim'i) soru havuzu kayıtları HİÇ KAYBOLMUYOR ama bu ekranın ders
// seçicisi sadece O AN atanmış dersleri gösterdiği için bir daha
// ULAŞILAMAZ hale geliyordu. Artık o sınıfa ait, artık atanmamış ama
// soru havuzunda kaydı olan dersler de listede "(arşiv)" etiketiyle
// gösterilip erişilebiliyor — veri hiçbir zaman kaybolmamıştı, sadece
// navigasyon yolu kapanmıştı.
function soruHavuzuErisilebilirDersler(cls) {
  const atanmis = assignedCoursesForClass(cls);
  const atanmisIds = new Set(atanmis.map(c => c.id));
  const arsivCourseIds = new Set(
    S.sinavHavuzu.sorular.filter(q => q.classId === cls.id && !atanmisIds.has(q.courseId)).map(q => q.courseId)
  );
  const arsivDersler = Array.from(arsivCourseIds).map(id => courseById(id)).filter(Boolean).map(c => Object.assign({}, c, { _arsiv: true }));
  return atanmis.concat(arsivDersler);
}
function selectSinavSinif(classId) { activeSinavSinifId = classId; activeSinavCourseId = null; activeSinavTab = "havuz"; renderMain(); }
function selectSinavCourse(courseId) { activeSinavCourseId = courseId; activeSinavTab = "havuz"; renderMain(); }
function setSinavTab(id) { activeSinavTab = id; renderMain(); }
let activeKagitBelge = "soru";
let activeKagitDonemFiltre = null;
let activeKagitKonuFiltre = "ALL";
let soruHavuzuKonuFiltre = "ALL";
function selectKagit(kind, id) { activeKagitId[kind] = id; activeKagitBelge = "soru"; activeKagitDonemFiltre = null; activeKagitKonuFiltre = "ALL"; renderMain(); }
function setKagitBelge(id) { activeKagitBelge = id; renderMain(); }
function setKagitDonemFiltre(v) { activeKagitDonemFiltre = v; renderMain(); }
function setKagitKonuFiltre(v) { activeKagitKonuFiltre = v; renderMain(); }
function setSoruHavuzuKonuFiltre(v) { soruHavuzuKonuFiltre = v; renderMain(); }

function sinavTurDegisti() {
  const tur = document.getElementById("sr-tur").value;
  document.getElementById("sr-secenekler-alani").style.display = tur === "test" ? "" : "none";
  document.getElementById("sr-cevap-alani").style.display = tur === "test" ? "none" : "";
}
function soruFormAlanlari(q) {
  const tur = q ? q.tur : "klasik";
  const secYedek = q ? q.secenekler : [];
  return `
    <label class="small">Soru Türü</label>
    <select id="sr-tur" style="width:100%" onchange="sinavTurDegisti()">
      <option value="klasik" ${tur === 'klasik' ? 'selected' : ''}>Klasik (Açık Uçlu)</option>
      <option value="test" ${tur === 'test' ? 'selected' : ''}>Test (Çoktan Seçmeli)</option>
      <option value="uygulamali" ${tur === 'uygulamali' ? 'selected' : ''}>Uygulamalı</option>
    </select>
    <label class="small">Soru Metni</label><textarea id="sr-metin" rows="3" style="width:100%">${q ? escHtml(q.soruMetni) : ''}</textarea>
    <div id="sr-secenekler-alani">
      <label class="small">Seçenekler (doğru olanı işaretleyin)</label>
      ${["A", "B", "C", "D", "E"].map((h, i) => {
        const mevcut = secYedek[i];
        return `
        <div class="row" style="align-items:center;gap:6px;">
          <input type="radio" name="sr-dogru" value="${i}" ${mevcut ? (mevcut.dogru ? 'checked' : '') : (i === 0 ? 'checked' : '')}>
          <b style="width:16px;">${h}</b>
          <input type="text" id="sr-sec${i}" style="flex:1;" value="${mevcut ? escHtml(mevcut.metin) : ''}">
        </div>`;
      }).join("")}
    </div>
    <div id="sr-cevap-alani" style="display:none;">
      <label class="small">Cevap Anahtarı / Değerlendirme Ölçütü (opsiyonel)</label>
      <textarea id="sr-cevap" rows="2" style="width:100%">${q ? escHtml(q.cevapAnahtari || '') : ''}</textarea>
    </div>
    <label class="small">Puan</label><input type="number" id="sr-puan" value="${q ? q.puan : 10}" min="0" style="width:100%">
    <label class="small">Konu (opsiyonel)</label><input type="text" id="sr-konu" value="${q ? escHtml(q.konu || '') : ''}" style="width:100%">
    <label class="small">Dönem</label>
    <select id="sr-donem" style="width:100%">
      <option value="" ${!q || !q.donem ? 'selected' : ''}>Belirtilmemiş (her iki dönemde de gösterilir)</option>
      <option value="1. Dönem" ${q && q.donem === '1. Dönem' ? 'selected' : ''}>1. Dönem</option>
      <option value="2. Dönem" ${q && q.donem === '2. Dönem' ? 'selected' : ''}>2. Dönem</option>
    </select>`;
}
function addSoru(classId, courseId) {
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:480px;">
        <h3>Yeni Soru Ekle</h3>
        <input type="hidden" id="sr-classid" value="${classId}">
        <input type="hidden" id="sr-courseid" value="${courseId}">
        ${soruFormAlanlari(null)}
        <div class="row">
          <button class="btn primary" onclick="saveNewSoru()">Ekle</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
  sinavTurDegisti();
}
function editSoru(id) {
  const q = soruById(id);
  if (!q) return;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:480px;">
        <h3>Soruyu Düzenle</h3>
        ${soruFormAlanlari(q)}
        <div class="row">
          <button class="btn primary" onclick="saveSoruEdit('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
  sinavTurDegisti();
}
function readSoruForm() {
  const tur = document.getElementById("sr-tur").value;
  let secenekler = [];
  if (tur === "test") {
    const checkedEl = document.querySelector('input[name="sr-dogru"]:checked');
    const dogruIdx = checkedEl ? Number(checkedEl.value) : 0;
    ["A", "B", "C", "D", "E"].forEach((h, i) => {
      const v = document.getElementById("sr-sec" + i).value.trim();
      if (v) secenekler.push({ id: uid("sc"), harf: h, metin: v, dogru: i === dogruIdx });
    });
  }
  return {
    tur,
    soruMetni: document.getElementById("sr-metin").value.trim(),
    secenekler,
    cevapAnahtari: tur !== "test" ? document.getElementById("sr-cevap").value.trim() : "",
    puan: Number(document.getElementById("sr-puan").value) || 0,
    konu: document.getElementById("sr-konu").value.trim(),
    donem: document.getElementById("sr-donem").value
  };
}
function saveNewSoru() {
  const data = readSoruForm();
  if (!data.soruMetni) { alert("Soru metni girin."); return; }
  const classId = document.getElementById("sr-classid").value;
  const courseId = document.getElementById("sr-courseid").value;
  const soru = Object.assign({ id: uid("sr"), classId, courseId }, data);
  S.sinavHavuzu.sorular.push(soru);
  save(); closeModal(); renderMain();
}
function saveSoruEdit(id) {
  const q = soruById(id);
  if (!q) return;
  const data = readSoruForm();
  if (!data.soruMetni) { alert("Soru metni girin."); return; }
  Object.assign(q, data);
  save(); closeModal(); renderMain();
}
function deleteSoru(id) {
  if (!confirm("Bu soru silinsin mi? Bu soruyu içeren sınav kağıtlarından da kaldırılacak.")) return;
  S.sinavHavuzu.sorular = S.sinavHavuzu.sorular.filter(x => x.id !== id);
  S.sinavKagitlari.forEach(k => { k.soruIdleri = k.soruIdleri.filter(sid => sid !== id); });
  S.calismaKagitlari.forEach(k => { k.soruIdleri = k.soruIdleri.filter(sid => sid !== id); });
  save(); renderMain();
}
function viewSoruHavuzuBolum(classId, courseId) {
  const course = courseById(courseId);
  const cls = classById(classId);
  const sorularTumu = S.sinavHavuzu.sorular.filter(q => q.classId === classId && q.courseId === courseId);
  // Bir ders için 20-40 soru birikince konudan arama context'siz manuel
  // okuma gerektiriyordu — konusu olmayan sorular her filtrede gösterilir,
  // hiçbir soru sessizce kaybolmaz.
  const konular = [...new Set(sorularTumu.map(q => q.konu).filter(Boolean))].sort((a, b) => a.localeCompare(b, "tr"));
  if (soruHavuzuKonuFiltre !== "ALL" && !konular.includes(soruHavuzuKonuFiltre)) soruHavuzuKonuFiltre = "ALL";
  const sorular = soruHavuzuKonuFiltre === "ALL" ? sorularTumu : sorularTumu.filter(q => !q.konu || q.konu === soruHavuzuKonuFiltre);
  const konuFiltreBar = konular.length ? `
    <div class="row no-print small" style="margin-bottom:8px;gap:6px;flex-wrap:wrap;">
      <span style="align-self:center;">Konu:</span>
      <button class="btn ${soruHavuzuKonuFiltre === 'ALL' ? 'primary' : ''}" style="padding:4px 9px;font-size:11.5px;" onclick="setSoruHavuzuKonuFiltre('ALL')">Tümü (${sorularTumu.length})</button>
      ${konular.map(k => `<button class="btn ${soruHavuzuKonuFiltre === k ? 'primary' : ''}" style="padding:4px 9px;font-size:11.5px;" onclick="setSoruHavuzuKonuFiltre('${jsq(k)}')">${escHtml(k)}</button>`).join("")}
    </div>` : "";
  const dosyaAdi = (cls ? cls.name + " " : "") + (course ? course.name : "") + " Soru Havuzu";
  const cards = sorular.map((q, i) => {
    const turEtiket = TUR_ETIKETLERI[q.tur] || q.tur;
    const secHtml = q.tur === "test" ? `<ul class="small">${q.secenekler.map(s => `<li>${escHtml(s.harf)}) ${escHtml(s.metin)}${s.dogru ? ' ✓' : ''}</li>`).join("")}</ul>` : "";
    return `
    <div class="card" style="page-break-inside:avoid;">
      <div class="row" style="justify-content:space-between;align-items:flex-start;">
        <div><b>${i + 1}.</b> ${escHtml(q.soruMetni)} <span class="small">(${turEtiket} · ${q.puan} puan${q.konu ? ' · ' + escHtml(q.konu) : ''}${q.donem ? ' · ' + escHtml(q.donem) : ''})</span></div>
        <div class="row no-print">
          <button class="btn" onclick="editSoru('${q.id}')">Düzenle</button>
          <button class="btn danger" onclick="deleteSoru('${q.id}')">Sil</button>
        </div>
      </div>
      ${secHtml}
      ${q.cevapAnahtari ? `<div class="small"><b>Cevap Anahtarı:</b> ${nlToBr(q.cevapAnahtari)}</div>` : ""}
    </div>`;
  }).join("");
  return `
  <div class="card no-print">
    <div class="row"><button class="btn primary" onclick="addSoru('${classId}','${courseId}')">Soru Ekle</button></div>
    ${konuFiltreBar}
    ${belgeAracCubugu(dosyaAdi)}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi(dosyaAdi)}
    ${cards || `<div class="card small" style="text-align:center;padding:30px 20px;">${sorularTumu.length ? "Bu konuda soru yok." : "Bu ders için henüz soru eklenmedi."}</div>`}
  </div>`;
}
function addKagit(classId, courseId, kind) {
  const course = courseById(courseId);
  const cls = classById(classId);
  const et = kagitEtiketleri(kind);
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>${et.hazirlaBtn}</h3>
        <input type="hidden" id="sk-kind" value="${kind}">
        <input type="hidden" id="sk-classid" value="${classId}">
        <input type="hidden" id="sk-courseid" value="${courseId}">
        <label class="small">Başlık</label><input type="text" id="sk-baslik" value="${cls && course ? escHtml(cls.name + ' ' + course.name + ' ' + (kind === 'calisma' ? 'Çalışma Kağıdı' : 'Yazılı Sınavı')) : ''}" style="width:100%">
        <label class="small">Format</label>
        <select id="sk-format" style="width:100%">
          <option value="klasik">Klasik</option>
          <option value="test">Test</option>
          <option value="uygulamali">Uygulamalı</option>
          <option value="karma">Karma</option>
        </select>
        <label class="small">Dönem</label>
        <select id="sk-donem" style="width:100%">
          <option value="1. Dönem">1. Dönem</option>
          <option value="2. Dönem">2. Dönem</option>
        </select>
        <label class="small">Öğretim Yılı</label><input type="text" id="sk-yil" value="${S.akademikTakvim ? escHtml(S.akademikTakvim.ogretimYili) : ''}" style="width:100%">
        <label class="small">Tarih</label><input type="text" id="sk-tarih" placeholder="gg.aa.yyyy" style="width:100%">
        <label class="small">Süre (dakika)</label><input type="number" id="sk-sure" value="${kind === 'calisma' ? 0 : 40}" min="0" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="saveNewKagit()">Oluştur</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveNewKagit() {
  const kind = document.getElementById("sk-kind").value;
  const baslik = document.getElementById("sk-baslik").value.trim();
  if (!baslik) { alert("Başlık girin."); return; }
  const kagit = {
    id: uid(kind === "calisma" ? "ck" : "sk"),
    classId: document.getElementById("sk-classid").value,
    courseId: document.getElementById("sk-courseid").value,
    baslik,
    format: document.getElementById("sk-format").value,
    donem: document.getElementById("sk-donem").value,
    ogretimYili: document.getElementById("sk-yil").value.trim(),
    tarih: document.getElementById("sk-tarih").value.trim(),
    sure: Number(document.getElementById("sk-sure").value) || 0,
    soruIdleri: []
  };
  kagitListesi(kind).push(kagit);
  activeKagitId[kind] = kagit.id;
  save(); closeModal(); renderMain();
}
function editKagitMeta(id, kind) {
  const k = kagitById(id, kind);
  if (!k) return;
  const et = kagitEtiketleri(kind);
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>${et.meta}</h3>
        <input type="hidden" id="sk-kind" value="${kind}">
        <input type="hidden" id="sk-id" value="${id}">
        <label class="small">Başlık</label><input type="text" id="sk-baslik" value="${escHtml(k.baslik)}" style="width:100%">
        <label class="small">Format</label>
        <select id="sk-format" style="width:100%">
          <option value="klasik" ${k.format === 'klasik' ? 'selected' : ''}>Klasik</option>
          <option value="test" ${k.format === 'test' ? 'selected' : ''}>Test</option>
          <option value="uygulamali" ${k.format === 'uygulamali' ? 'selected' : ''}>Uygulamalı</option>
          <option value="karma" ${k.format === 'karma' ? 'selected' : ''}>Karma</option>
        </select>
        <label class="small">Dönem</label>
        <select id="sk-donem" style="width:100%">
          <option value="1. Dönem" ${k.donem === '1. Dönem' ? 'selected' : ''}>1. Dönem</option>
          <option value="2. Dönem" ${k.donem === '2. Dönem' ? 'selected' : ''}>2. Dönem</option>
        </select>
        <label class="small">Öğretim Yılı</label><input type="text" id="sk-yil" value="${escHtml(k.ogretimYili || '')}" style="width:100%">
        <label class="small">Tarih</label><input type="text" id="sk-tarih" value="${escHtml(k.tarih || '')}" style="width:100%">
        <label class="small">Süre (dakika)</label><input type="number" id="sk-sure" value="${k.sure || 0}" min="0" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="saveKagitMeta()">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveKagitMeta() {
  const kind = document.getElementById("sk-kind").value;
  const id = document.getElementById("sk-id").value;
  const k = kagitById(id, kind);
  if (!k) return;
  const baslik = document.getElementById("sk-baslik").value.trim();
  if (!baslik) { alert("Başlık girin."); return; }
  k.baslik = baslik;
  k.format = document.getElementById("sk-format").value;
  k.donem = document.getElementById("sk-donem").value;
  k.ogretimYili = document.getElementById("sk-yil").value.trim();
  k.tarih = document.getElementById("sk-tarih").value.trim();
  k.sure = Number(document.getElementById("sk-sure").value) || 0;
  save(); closeModal(); renderMain();
}
function deleteKagit(id, kind) {
  const et = kagitEtiketleri(kind);
  if (!confirm(et.onaySil)) return;
  const liste = kagitListesi(kind);
  if (kind === "calisma") S.calismaKagitlari = liste.filter(x => x.id !== id);
  else S.sinavKagitlari = liste.filter(x => x.id !== id);
  if (activeKagitId[kind] === id) activeKagitId[kind] = null;
  save(); renderMain();
}
function toggleKagitSoru(kagitId, soruId, kind) {
  const k = kagitById(kagitId, kind);
  if (!k) return;
  const idx = k.soruIdleri.indexOf(soruId);
  if (idx >= 0) k.soruIdleri.splice(idx, 1);
  else k.soruIdleri.push(soruId);
  save(); renderMain();
}
function renderKagitDetay(kagit, kind) {
  const classObj = classById(kagit.classId);
  const course = courseById(kagit.courseId);
  // Dönem filtresi: hiçbir şey seçilmemişse (activeKagitDonemFiltre === null)
  // kağıdın kendi "Dönem" alanına otomatik uyar — kullanıcı her seferinde elle
  // seçmek zorunda kalmaz. "Dönem belirtilmemiş" sorular HER ZAMAN gösterilir
  // (hangi filtre seçili olursa olsun) — hiçbir soru sessizce kaybolmaz.
  const etkinDonemFiltre = activeKagitDonemFiltre || kagit.donem || "ALL";
  const havuzTumu = S.sinavHavuzu.sorular.filter(q => q.classId === kagit.classId && q.courseId === kagit.courseId && (kagit.format === "karma" || q.tur === kagit.format));
  const havuzDonem = etkinDonemFiltre === "ALL" ? havuzTumu : havuzTumu.filter(q => !q.donem || q.donem === etkinDonemFiltre);
  const konular = [...new Set(havuzDonem.map(q => q.konu).filter(Boolean))].sort((a, b) => a.localeCompare(b, "tr"));
  if (activeKagitKonuFiltre !== "ALL" && !konular.includes(activeKagitKonuFiltre)) activeKagitKonuFiltre = "ALL";
  const havuz = activeKagitKonuFiltre === "ALL" ? havuzDonem : havuzDonem.filter(q => !q.konu || q.konu === activeKagitKonuFiltre);
  const donemFiltreBar = `
    <div class="row no-print small" style="margin-bottom:8px;gap:6px;">
      <span style="align-self:center;">Dönem:</span>
      <button class="btn ${etkinDonemFiltre === 'ALL' ? 'primary' : ''}" style="padding:4px 9px;font-size:11.5px;" onclick="setKagitDonemFiltre('ALL')">Tümü (${havuzTumu.length})</button>
      <button class="btn ${etkinDonemFiltre === '1. Dönem' ? 'primary' : ''}" style="padding:4px 9px;font-size:11.5px;" onclick="setKagitDonemFiltre('1. Dönem')">1. Dönem</button>
      <button class="btn ${etkinDonemFiltre === '2. Dönem' ? 'primary' : ''}" style="padding:4px 9px;font-size:11.5px;" onclick="setKagitDonemFiltre('2. Dönem')">2. Dönem</button>
    </div>` + (konular.length ? `
    <div class="row no-print small" style="margin-bottom:8px;gap:6px;flex-wrap:wrap;">
      <span style="align-self:center;">Konu:</span>
      <button class="btn ${activeKagitKonuFiltre === 'ALL' ? 'primary' : ''}" style="padding:4px 9px;font-size:11.5px;" onclick="setKagitKonuFiltre('ALL')">Tümü (${havuzDonem.length})</button>
      ${konular.map(k => `<button class="btn ${activeKagitKonuFiltre === k ? 'primary' : ''}" style="padding:4px 9px;font-size:11.5px;" onclick="setKagitKonuFiltre('${jsq(k)}')">${escHtml(k)}</button>`).join("")}
    </div>` : "");
  const secimHtml = havuzTumu.length === 0 ? `<div class="small">Bu format için soru havuzunda uygun soru yok. Önce "Soru Havuzu" sekmesinden soru ekleyin.</div>` : donemFiltreBar + (havuz.length === 0 ? `<div class="small">Bu seçimde uygun soru yok.</div>` : havuz.map(q => `
    <label class="row small" style="align-items:flex-start;gap:8px;">
      <input type="checkbox" ${kagit.soruIdleri.includes(q.id) ? 'checked' : ''} onchange="toggleKagitSoru('${kagit.id}','${q.id}','${kind}')">
      <span>${escHtml(q.soruMetni)} <i>(${q.puan} puan${q.donem ? ' · ' + escHtml(q.donem) : ''})</i></span>
    </label>`).join("<br>"));

  const seciliSorular = kagit.soruIdleri.map(soruById).filter(Boolean);
  const toplamPuan = seciliSorular.reduce((a, q) => a + (q.puan || 0), 0);
  const soruBlok = seciliSorular.map((q, i) => {
    if (q.tur === "test") {
      return `
      <div style="margin-top:14px;page-break-inside:avoid;">
        <div><b>${i + 1}.</b> ${escHtml(q.soruMetni)} <span class="small">(${q.puan} puan)</span></div>
        ${q.secenekler.map(s => `<div style="margin-left:18px;">${escHtml(s.harf)}) ${escHtml(s.metin)}</div>`).join("")}
      </div>`;
    }
    return `
    <div style="margin-top:14px;page-break-inside:avoid;">
      <div><b>${i + 1}.</b> ${escHtml(q.soruMetni)} <span class="small">(${q.puan} puan)</span></div>
      <div style="border-bottom:1px solid #ccc;height:22px;margin-top:8px;"></div>
      <div style="border-bottom:1px solid #ccc;height:22px;margin-top:8px;"></div>
      <div style="border-bottom:1px solid #ccc;height:22px;margin-top:8px;"></div>
    </div>`;
  }).join("");
  const cevapBlok = seciliSorular.map((q, i) => {
    if (q.tur === "test") {
      const dogru = (q.secenekler || []).find(s => s.dogru);
      return `<div style="margin-top:10px;page-break-inside:avoid;"><b>${i + 1}.</b> ${dogru ? `${escHtml(dogru.harf)}) ${escHtml(dogru.metin)}` : '<i>Doğru seçenek işaretlenmemiş</i>'} <span class="small">(${q.puan} puan)</span></div>`;
    }
    return `<div style="margin-top:10px;page-break-inside:avoid;"><b>${i + 1}.</b> ${q.cevapAnahtari ? nlToBr(q.cevapAnahtari) : '<i>Cevap anahtarı girilmedi</i>'} <span class="small">(${q.puan} puan)</span></div>`;
  }).join("");

  const belgeSeciciBar = `
  <div class="row no-print" style="margin-top:10px;">
    <button class="btn ${activeKagitBelge === 'soru' ? 'primary' : ''}" onclick="setKagitBelge('soru')">${kind === 'calisma' ? 'Çalışma Kağıdı' : 'Sınav Kağıdı'}</button>
    <button class="btn ${activeKagitBelge === 'cevap' ? 'primary' : ''}" onclick="setKagitBelge('cevap')">Cevap Anahtarı</button>
  </div>`;

  const printBelgeIcerik = activeKagitBelge === "cevap"
    ? `${belgeYazdirmaBasligi("")}
       <div style="text-align:center;margin-bottom:14px;">
         <div style="font-weight:700;">${classObj ? escHtml(classObj.name) : ''} · ${course ? escHtml(course.name) : ''}</div>
         <div style="font-weight:700;">${escHtml(kagit.baslik)} — CEVAP ANAHTARI</div>
       </div>
       ${cevapBlok || '<div class="small">Henüz soru seçilmedi.</div>'}
       <div style="margin-top:20px;font-weight:600;">TOPLAM: ${toplamPuan} PUAN</div>`
    : `${belgeYazdirmaBasligi("")}
       <div style="text-align:center;margin-bottom:14px;">
         <div style="font-weight:700;">${classObj ? escHtml(classObj.name) : ''} · ${course ? escHtml(course.name) : ''}</div>
         <div style="font-weight:700;">${escHtml(kagit.baslik)}</div>
       </div>
       <div class="row small" style="justify-content:space-between;flex-wrap:wrap;">
         <span>Adı Soyadı: ......................................</span>
         <span>No: ..........</span>
         <span>Tarih: ${escHtml(kagit.tarih) || '..../..../........'}</span>
         <span>Süre: ${kagit.sure || '.....'} dk</span>
       </div>
       ${soruBlok || '<div class="small">Henüz soru seçilmedi.</div>'}
       <div style="margin-top:20px;font-weight:600;">TOPLAM: ${toplamPuan} PUAN</div>`;

  return `
  <div class="card no-print">
    <div class="row small" style="flex-wrap:wrap;gap:14px;align-items:center;">
      <span><b>Sınıf:</b> ${classObj ? escHtml(classObj.name) : '-'}</span>
      <span><b>Ders:</b> ${course ? escHtml(course.name) : '-'}</span>
      <span><b>Format:</b> ${escHtml(FORMAT_ETIKETLERI[kagit.format] || kagit.format)}</span>
      <span><b>Dönem:</b> ${escHtml(kagit.donem || '-')}</span>
      <span><b>Süre:</b> ${kagit.sure || '-'} dk</span>
      <button class="btn" onclick="editKagitMeta('${kagit.id}','${kind}')">Bilgileri Düzenle</button>
    </div>
  </div>
  <div class="card no-print">
    <h3 style="margin-top:0;">Soru Seç (${seciliSorular.length} soru seçili, toplam ${toplamPuan} puan)</h3>
    ${secimHtml}
    <p class="small" style="margin-top:8px;">Seçtiğiniz sorular hem ${kind === 'calisma' ? 'Çalışma Kağıdı' : 'Sınav Kağıdı'}'nda (öğrenciye verilecek, cevaplar gizli) hem Cevap Anahtarı'nda (doğru cevaplarla) otomatik oluşur — aşağıdan ikisi arasında geçiş yapıp ayrı ayrı yazdırabilir/indirebilirsiniz.</p>
    ${belgeSeciciBar}
  </div>
  <div class="print-area">
    ${printBelgeIcerik}
  </div>`;
}
function viewKagitlarBolum(classId, courseId, kind) {
  const et = kagitEtiketleri(kind);
  const entries = kagitListesi(kind).filter(k => k.classId === classId && k.courseId === courseId).slice().sort((a, b) => (a.baslik || "").localeCompare(b.baslik || "", "tr"));
  if (entries.length && !entries.some(e => e.id === activeKagitId[kind])) activeKagitId[kind] = entries[0].id;
  if (!entries.length) activeKagitId[kind] = null;
  const active = kagitById(activeKagitId[kind], kind);

  const listHtml = entries.length === 0 ? "" : `
    <div class="card no-print">
      <div class="row" style="flex-wrap:wrap;">
        ${sekmeDropdown("kagit-" + kind, entries.map(e => ({ value: e.id, label: e.baslik })), activeKagitId[kind], `selectKagit('${jsq(kind)}','{v}')`)}
      </div>
    </div>`;

  const dosyaAdi = active ? (active.baslik + (activeKagitBelge === "cevap" ? " - Cevap Anahtarı" : "")) : et.baslikVarsayilan;
  const content = active ? renderKagitDetay(active, kind) : `<div class="card small" style="text-align:center;padding:30px 20px;">${et.bosDurum} "${et.hazirlaBtn}" ile oluşturup soru havuzundan sorularınızı seçebilirsiniz.</div>`;

  return `
  <div class="card no-print">
    <div class="row">
      <button class="btn primary" onclick="addKagit('${classId}','${courseId}','${kind}')">${et.hazirlaBtn}</button>
      ${active ? `<button class="btn danger" onclick="deleteKagit('${active.id}','${kind}')">${et.sil}</button>` : ""}
    </div>
    ${active ? belgeAracCubugu(dosyaAdi) : ""}
  </div>
  ${listHtml}
  ${content}`;
}
function viewSinavHavuzu() {
  const siniflar = sinavSiniflari();
  if (activeSinavSinifId && !siniflar.some(c => c.id === activeSinavSinifId)) { activeSinavSinifId = null; activeSinavCourseId = null; }

  const ustBar = `
  <div class="card no-print">
    <h2>Sınav Havuzu / Çalışma Kağıdı</h2>
    <p class="small">Önce sınıf, sonra ders seçin — o ders için soru havuzunuzu oluşturun; aynı soru havuzundan hem "Sınav Kağıtları" hem de <b>"Çalışma Kağıdı Hazırla"</b> ile çalışma kağıdı hazırlayabilirsiniz — aşağıda sınıf/ders seçtikten sonra üç sekme (Soru Havuzu / Sınav Kağıtları / Çalışma Kağıdı Hazırla) açılır.</p>
  </div>`;

  const sinifBar = `
  <div class="card no-print">
    <div class="small" style="margin-bottom:6px;font-weight:600;">1) Sınıf</div>
    <div class="row" style="flex-wrap:wrap;">
      ${siniflar.length ? sekmeDropdown("sinav-sinif", siniflar.map(c => ({ value: c.id, label: c.name })), activeSinavSinifId, "selectSinavSinif('{v}')")
        : '<span class="small">Henüz tanımlı sınıf yok — Ders Programı &gt; Sınıflar bölümünden sınıf ekleyebilirsiniz.</span>'}
    </div>
  </div>`;

  if (!activeSinavSinifId) return ustBar + sinifBar;

  const cls = classById(activeSinavSinifId);
  const dersler = cls ? soruHavuzuErisilebilirDersler(cls) : [];
  if (activeSinavCourseId && !dersler.some(c => c.id === activeSinavCourseId)) activeSinavCourseId = null;

  const dersBar = `
  <div class="card no-print">
    <div class="small" style="margin-bottom:6px;font-weight:600;">2) Ders — ${escHtml(cls ? cls.name : '')}</div>
    <div class="row" style="flex-wrap:wrap;">
      ${dersler.length ? sekmeDropdown("sinav-ders", dersler.map(c => ({ value: c.id, label: c.name + (c._arsiv ? " (arşiv)" : "") })), activeSinavCourseId, "selectSinavCourse('{v}')")
        : '<span class="small">Bu sınıf için tanımlı ders yok — Ders Programı &gt; Ders Havuzu bölümünden ders ekleyebilirsiniz.</span>'}
    </div>
    ${(activeSinavCourseId && dersler.find(c => c.id === activeSinavCourseId && c._arsiv)) ? `<p class="small" style="margin-top:6px;color:var(--ink-soft);">Bu ders artık "${escHtml(cls.name)}" sınıfına atanmış değil (muhtemelen sınıf bir üst sınıfa geçti) — sorular arşiv olarak görüntüleniyor, hâlâ düzenlenebilir/kullanılabilir.</p>` : ""}
  </div>`;

  if (!activeSinavCourseId) return ustBar + sinifBar + dersBar;

  const tabBar = `
  <div class="row no-print" style="flex-wrap:wrap;">
    <button class="btn ${activeSinavTab === 'havuz' ? 'primary' : ''}" onclick="setSinavTab('havuz')">Soru Havuzu</button>
    <button class="btn ${activeSinavTab === 'kagitlar' ? 'primary' : ''}" onclick="setSinavTab('kagitlar')">Sınav Kağıtları</button>
    <button class="btn ${activeSinavTab === 'calisma' ? 'primary' : ''}" onclick="setSinavTab('calisma')">Çalışma Kağıdı Hazırla</button>
  </div>`;

  const govde = activeSinavTab === "kagitlar" ? viewKagitlarBolum(activeSinavSinifId, activeSinavCourseId, "sinav")
    : activeSinavTab === "calisma" ? viewKagitlarBolum(activeSinavSinifId, activeSinavCourseId, "calisma")
    : viewSoruHavuzuBolum(activeSinavSinifId, activeSinavCourseId);

  return ustBar + sinifBar + dersBar + tabBar + govde;
}

/* ---- Ayarlar (Kurum Bilgileri) ---- */
function updateKurumBilgi(field, value) {
  S.kurumBilgileri[field] = value.trim();
  save();
  renderSidebarBrand();
}
function logoDosyaSecildi(event, field) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    S.kurumBilgileri[field || "logo"] = reader.result;
    save();
    renderSidebarBrand();
    renderMain();
  };
  reader.readAsDataURL(file);
}
function logoKaldir(field) {
  if (!confirm((field === "mebLogo" ? "MEB logosu" : "Okul logosu") + " kaldırılsın mı?")) return;
  S.kurumBilgileri[field || "logo"] = null;
  save();
  renderSidebarBrand();
  renderMain();
}
function renderSidebarBrand() {
  const k = S.kurumBilgileri;
  const subtitleEl = document.getElementById("sidebar-subtitle");
  const schoolEl = document.getElementById("sidebar-school-line");
  const logoEl = document.getElementById("sidebar-logo");
  if (subtitleEl) subtitleEl.textContent = k.alanSefiAdi || "";
  if (schoolEl) schoolEl.innerHTML = escHtml(k.okulAdi) + "<br>" + escHtml(k.alanAdi);
  if (logoEl) {
    logoEl.innerHTML = k.logo
      ? `<img src="${k.logo}" style="width:100%;height:100%;object-fit:contain;border-radius:8px;">`
      : `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="M19.4 13.5c.1-.5.1-1 0-1.5l1.6-1.2-1.5-2.6-1.9.6a5.7 5.7 0 0 0-1.3-.8l-.3-2H10l-.3 2c-.5.2-.9.5-1.3.8l-1.9-.6-1.5 2.6L6.6 12c-.1.5-.1 1 0 1.5l-1.6 1.2 1.5 2.6 1.9-.6c.4.3.8.6 1.3.8l.3 2h4l.3-2c.5-.2.9-.5 1.3-.8l1.9.6 1.5-2.6-1.6-1.2Z"/></svg>`;
  }
}
/* ---- Karanlık Mod ---- */
const THEME_KEY = "aok-theme-v1";
function currentTheme() {
  try { return localStorage.getItem(THEME_KEY) || "light"; } catch (e) { return "light"; }
}
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const icon = document.getElementById("theme-toggle-icon");
  if (icon) {
    icon.innerHTML = theme === "dark"
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>'
      : '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>';
  }
}
function toggleTheme() {
  const next = currentTheme() === "dark" ? "light" : "dark";
  try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  applyTheme(next);
}

/* ---- Geri Al / İleri Al çubuğu ----
   Hangi modülde/sayfada olunursa olsun (sol menü her ekranda sabit
   olduğu için) her zaman görünen, Word'deki gibi çok adımlı geri al/ileri
   al düğmeleri. Gerçek iş model.js'teki genelGeriAl()/genelIleriAl()'de;
   bu fonksiyon sadece düğmelerin etkin/pasif görünümünü günceller — her
   save() çağrısından sonra (model.js) otomatik tetiklenir. */
function renderUndoRedoBar() {
  const el = document.getElementById("undo-redo-bar");
  if (!el) return;
  const geriVar = typeof undoStack !== "undefined" && undoStack.length > 0;
  const ileriVar = typeof redoStack !== "undefined" && redoStack.length > 0;
  el.innerHTML = `
    <button class="undo-redo-btn" ${geriVar ? "" : "disabled"} onclick="genelGeriAl()" title="Geri Al${geriVar ? " (" + undoStack.length + ")" : ""}">${icon("undo")}<span>Geri</span></button>
    <button class="undo-redo-btn" ${ileriVar ? "" : "disabled"} onclick="genelIleriAl()" title="İleri Al${ileriVar ? " (" + redoStack.length + ")" : ""}">${icon("redo")}<span>İleri</span></button>`;
}
/* ---- Kaydedildi Bildirimi / Geri Al ----
   showSaveToast her save() çağrısında (yani hemen hemen her alan
   değişikliğinde) otomatik çalışır — kısa süreli bir "Kaydedildi"
   uyarısı gösterir. Ama bu uyarı birkaç saniyede kayboluyor; sol
   menüdeki "Son kayıt" yazısı ise KALICI — istediğiniz an bakıp son
   kaydın ne zaman olduğunu görebilirsiniz, kaçırma endişesi olmadan. */
function showSaveToast(offerUndo, mesaj) {
  sonKayitZamaniniGuncelle();
  const root = document.getElementById("toast-root");
  if (!root) return;
  let el = document.getElementById("save-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "save-toast";
    el.className = "toast";
    root.appendChild(el);
  }
  const metin = mesaj || "Kaydedildi";
  el.innerHTML = offerUndo
    ? `<span class="check">✓</span> ${metin} <button class="toast-undo" onclick="genelGeriAl()">Geri Al</button>`
    : `<span class="check">✓</span> ${metin}`;
  requestAnimationFrame(() => el.classList.add("show"));
  clearTimeout(el._hideTimer);
  el._hideTimer = setTimeout(() => { el.classList.remove("show"); }, offerUndo ? 5000 : 1400);
}
function sonKayitZamaniniGuncelle() {
  const el = document.getElementById("son-kayit-metni");
  if (!el) return;
  const saat = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  el.textContent = "✓ Son kayıt: " + saat;
}
function sonKayitBaslangicDurumunuGoster() {
  const el = document.getElementById("son-kayit-metni");
  if (!el) return;
  let varOlanKayit = false;
  try { varOlanKayit = !!localStorage.getItem(LS_KEY); } catch (e) {}
  el.textContent = varOlanKayit ? "✓ Kayıtlı verilerle açıldı" : "Henüz kayıt yok";
}
/* ---- Genel Arama ---- */
let globalSearchResults = [];
function trLower(s) { return String(s || "").toLocaleLowerCase("tr-TR"); }
function globalSearch(query) {
  const q = trLower(query).trim();
  if (!q) return [];
  const results = [];
  S.classes.filter(c => c.grade > 0).forEach(c => {
    if (trLower(c.name).includes(q)) {
      results.push({ tip: "Sınıf", ad: c.name, action: () => { setModule("ders-programi"); setTab("sinif"); activeClassId = c.id; } });
    }
  });
  S.teachers.forEach(t => {
    if (trLower(t.name).includes(q)) {
      results.push({ tip: "Öğretmen", ad: t.name, action: () => { setModule("ders-programi"); setTab("ogretmen"); activeTeacherId = t.id; } });
    }
  });
  S.courses.filter(c => c.id !== KOORD_COURSE_ID).forEach(c => {
    if (trLower(c.name).includes(q) || trLower(c.code).includes(q)) {
      results.push({ tip: "Ders", ad: c.name, action: () => { setModule("ders-programi"); setTab("havuz"); } });
    }
  });
  S.isletmeler.forEach(i => {
    if (trLower(i.name).includes(q)) {
      results.push({ tip: "İşletme", ad: i.name, action: () => { setModule("ders-programi"); setTab("koordinatorluk"); } });
    }
  });
  S.ogrenciListesi.forEach(o => {
    const adSoyad = (o.ad || "") + " " + (o.soyad || "");
    if (trLower(adSoyad).includes(q) || trLower(o.okulNo || "").includes(q)) {
      results.push({ tip: "Öğrenci", ad: adSoyad.trim() + (o.sinif ? " · " + o.sinif : "") + (o.okulNo ? " · No: " + o.okulNo : ""), action: () => { setModule("ogrenci-listesi"); activeOgrenciListesiSinif = o.sinif; } });
    }
  });
  S.students.forEach(s => {
    if (trLower(s.ad).includes(q)) {
      results.push({ tip: "Öğrenci (Staj Yerleştirme)", ad: s.ad + (s.sinif ? " · " + s.sinif : ""), action: () => setModule("staj-yerlestirme") });
    }
  });
  S.stajdakiOgrenciler.forEach(s => {
    if (trLower(s.ad).includes(q)) {
      results.push({ tip: "Öğrenci (Stajda)", ad: s.ad + (s.sinif ? " · " + s.sinif : "") + (s.isletme ? " · " + s.isletme : ""), action: () => setModule("staj-takip") });
    }
  });
  S.dalYerlestirmeOgrencileri.forEach(s => {
    if (trLower(s.ad).includes(q)) {
      results.push({ tip: "Öğrenci (Dal Yerleştirme)", ad: s.ad + (s.sinif ? " · " + s.sinif : "") + (s.atananDal ? " · " + s.atananDal : ""), action: () => setModule("dal-yerlestirme") });
    }
  });
  S.envanter.makineler.forEach(m => {
    if (trLower(m.ad).includes(q)) {
      results.push({ tip: "Makine", ad: m.ad + (m.lab ? " · " + m.lab : ""), action: () => { setModule("atolye-envanter"); activeEnvanterTab = "makineler"; activeMakineId = m.id; } });
    }
  });
  S.sinavHavuzu.sorular.forEach(sr => {
    if (trLower(sr.soruMetni).includes(q)) {
      results.push({ tip: "Sınav Sorusu", ad: sr.soruMetni.length > 60 ? sr.soruMetni.slice(0, 60) + "…" : sr.soruMetni, action: () => { setModule("sinav-havuzu"); activeSinavSinifId = sr.classId; activeSinavCourseId = sr.courseId; activeSinavTab = "havuz"; } });
    }
  });
  S.performansKayitlari.forEach(k => {
    if (trLower(k.sinif).includes(q) || trLower(k.ders).includes(q)) {
      results.push({ tip: "Performans Kaydı", ad: k.sinif + " · " + k.ders, action: () => { setModule("performans"); activePerformansTab = k.tur; activePerformansSinif = k.sinif; activePerformansDonem = k.donem; activePerformansId[k.tur] = k.id; } });
    }
  });
  dbfKayitlar().forEach(r => {
    if (trLower(r.dersAdi).includes(q)) {
      results.push({ tip: "Ders Bilgi Formu", ad: r.dersAdi + " · " + r.program + " " + r.sinif, action: () => { setModule("ders-bilgi-formu"); selectDbfProgram(r.program); selectDbfSinif(r.sinif); selectDbfDers(r.dersAdi); } });
    }
  });
  S.rooms.forEach(r => {
    if (trLower(r.name).includes(q)) {
      results.push({ tip: "Laboratuvar/Atölye", ad: r.name, action: () => setModule("ayarlar") });
    }
  });
  S.donemArsivi.forEach(a => {
    if (trLower(a.etiket).includes(q)) {
      results.push({ tip: "Dönem Arşivi", ad: a.etiket, action: () => setModule("ayarlar") });
    }
  });
  S.rehberlikFaaliyetRaporlari.forEach(r => {
    const cls = classById(r.classId);
    const ad = (cls ? cls.name : "?") + " · " + r.donem + ". Dönem" + (r.ogretimYili ? " · " + r.ogretimYili : "");
    if (trLower(ad).includes(q)) {
      results.push({ tip: "Rehberlik Faaliyet Raporu", ad, action: () => { setModule("rehberlik-raporu"); activeRehberlikRaporuId = r.id; } });
    }
  });
  S.seflikRaporlari.forEach(r => {
    if (trLower(r.ay).includes(q)) {
      results.push({ tip: "Şeflik Raporu", ad: r.ay, action: () => { setModule("seflik-raporu"); activeSeflikRaporId = r.id; } });
    }
  });
  return results.slice(0, 20);
}
function onGlobalSearchInput(value) {
  globalSearchResults = globalSearch(value);
  const el = document.getElementById("global-search-results");
  if (!el) return;
  if (!value.trim()) { el.innerHTML = ""; el.style.display = "none"; return; }
  el.style.display = "block";
  el.innerHTML = globalSearchResults.length
    ? globalSearchResults.map((r, i) => `<div class="search-result-item" onclick="runGlobalSearchResult(${i})"><span class="tip">${escHtml(r.tip)}</span>${escHtml(r.ad)}</div>`).join("")
    : `<div class="search-result-empty small">Sonuç bulunamadı.</div>`;
}
function runGlobalSearchResult(i) {
  const r = globalSearchResults[i];
  if (!r) return;
  r.action();
  const input = document.getElementById("global-search-input");
  const el = document.getElementById("global-search-results");
  if (input) input.value = "";
  if (el) { el.innerHTML = ""; el.style.display = "none"; }
  renderTabbar();
  renderMain();
}
document.addEventListener("click", (e) => {
  const box = document.querySelector(".sidebar-search");
  const results = document.getElementById("global-search-results");
  if (box && results && !box.contains(e.target)) { results.style.display = "none"; }
});

/* ---- Akademik Takvim ---- */
const TR_AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
function parseTrTarih(s) {
  const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(s || "").trim());
  if (!m) return null;
  const d = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  return isNaN(d.getTime()) ? null : d;
}
/* formatTrTarih artık model.js'te tanımlı (normalizeState()'in sayfa
   açılışında script sırasına göre ihtiyaç duyduğu için) — burada sadece
   kullanılıyor. */
function haftaTarihAraligi(pazartesi) {
  const cuma = new Date(pazartesi);
  cuma.setDate(cuma.getDate() + 4);
  const g1 = String(pazartesi.getDate()).padStart(2, "0"), g2 = String(cuma.getDate()).padStart(2, "0");
  const ay1 = TR_AYLAR[pazartesi.getMonth()], ay2 = TR_AYLAR[cuma.getMonth()];
  return pazartesi.getMonth() === cuma.getMonth() ? `${g1}-${g2} ${ay1}` : `${g1} ${ay1} - ${g2} ${ay2}`;
}
function haftalariOlustur(baslangicStr, sayi) {
  const baslangic = parseTrTarih(baslangicStr);
  if (!baslangic || !sayi || sayi < 1) return null;
  const haftalar = [];
  for (let i = 0; i < sayi; i++) {
    const pzt = new Date(baslangic);
    pzt.setDate(pzt.getDate() + i * 7);
    haftalar.push({ no: i + 1, pazartesi: formatTrTarih(pzt), tarihAraligi: haftaTarihAraligi(pzt), tatilMi: false, tatilAdi: "" });
  }
  return haftalar;
}
// Öğretim yılının ilk haftasının Pazartesi'si — MEB'in her yıl okulları
// 14 Eylül'e en yakın Pazartesi günü açması geleneğine göre (kullanıcının
// kendi Excel şablonundaki =DATE(yıl,9,14)-(WEEKDAY(...)-1) formülüyle
// birebir aynı kural). Bu SADECE takvim matematiği — hangi tarihin hangi
// güne denk geldiği — yıldan yıla değişmez, o yüzden elle girilmesine
// gerek yok; "Öğretim Yılı" yazılır yazılmaz otomatik hesaplanır.
/* ogretimYiliBaslangicPazartesi artık model.js'te tanımlı — burada sadece
   kullanılıyor. */
const ONEMLI_GUNLER_D1_ETIKETLERI = ["1.Yarıyıl Başlangıcı", "Cumhuriyet Bayramı", "Atatürk'ü Anma Günü ve Atatürk Haftası", "Ara Tatil", "Yılbaşı Tatili", "Yarıyıl Tatili"];
const ONEMLI_GUNLER_D2_ETIKETLERI = ["2.Yarıyıl Başlangıcı", "Ara Tatil", "23 Nisan Ulusal Egemenlik ve Çocuk Bayramı", "Atatürk'ü Anma Gençlik ve Spor Bayramı", "Ramazan Bayramı", "Eğitim-Öğretim yılının sonu"];
function ensureAkademikTakvim() {
  if (!S.akademikTakvim) S.akademikTakvim = { ogretimYili: "", haftalar: [], sinavTarihleri: { d1s1: "", d1s2: "", d2s1: "", d2s2: "", d1pt: "", d2pt: "" }, onemliGunler: { d1: ["", "", "", "", "", ""], d2: ["", "", "", "", "", ""] }, ozelKapaliGunler: [] };
  if (!Array.isArray(S.akademikTakvim.ozelKapaliGunler)) S.akademikTakvim.ozelKapaliGunler = [];
  if (!S.akademikTakvim.sinavTarihleri) S.akademikTakvim.sinavTarihleri = { d1s1: "", d1s2: "", d2s1: "", d2s2: "", d1pt: "", d2pt: "" };
  if (!Array.isArray(S.akademikTakvim.haftalar)) S.akademikTakvim.haftalar = [];
  if (!S.akademikTakvim.onemliGunler) S.akademikTakvim.onemliGunler = { d1: ["", "", "", "", "", ""], d2: ["", "", "", "", "", ""] };
  if (!Array.isArray(S.akademikTakvim.onemliGunler.d1)) S.akademikTakvim.onemliGunler.d1 = ["", "", "", "", "", ""];
  if (!Array.isArray(S.akademikTakvim.onemliGunler.d2)) S.akademikTakvim.onemliGunler.d2 = ["", "", "", "", "", ""];
  return S.akademikTakvim;
}
function updateTakvimYili(value) {
  const t = ensureAkademikTakvim();
  const eskiOgretimYili = t.ogretimYili;
  t.ogretimYili = value.trim();
  // Haftalık ders takvimi (hangi hafta no'sunun hangi tarih aralığına denk
  // geldiği) öğretim yılından SADECE ilk kurulumda (henüz hiç hafta yokken)
  // doğrusal (+7 gün × hafta no) hesaplanabilir — elle girilmiyor, yıl
  // yazılır yazılmaz otomatik kuruluyor. AMA bu "değişmeyen bir bilgi"
  // DEĞİL: MEB'in bazı yıllarda Yarıyıl/Ara Tatil gibi bir tatili GERÇEKTE
  // 2 takvim haftası sürdürüp ızgarada TEK hafta no'suyla göstermesi (bkz.
  // CLAUDE.md "Bilinen, düzeltilmiş bir hata") yüzünden gerçek tarih
  // aralıkları doğrusal diziden SAPABİLİR. Bu yüzden, zaten dolu (daha önce
  // kurulmuş/Excel'den içe aktarılmış) haftalar varsa onların "Tarih
  // Aralığı" metni DE (tatilMi/tatilAdi gibi) korunur — SADECE boş/yeni
  // hafta no'ları için doğrusal değer kullanılır. (Düzeltilen gerçek hata:
  // eskiden SADECE tatilMi/tatilAdi korunup Tarih Aralığı doğrusal
  // üretilenle her zaman EZİLİYORDU — "Öğretim Yılı" alanına dokunmak
  // [aynı yılı yeniden yazmak dahil] Yarıyıl Tatili'nden sonraki TÜM yılı
  // sessizce 1 hafta geriye kaydırıp normalizeState'teki pazartesi
  // düzeltmesini de anlamsız kılıyordu, çünkü kaynağı olan Tarih Aralığı
  // metni artık yanlıştı. Gerçek testte doğrulandı.)
  const pzt0 = ogretimYiliBaslangicPazartesi(t.ogretimYili);
  if (pzt0) {
    const yeniHaftalar = haftalariOlustur(formatTrTarih(pzt0), 40);
    if (yeniHaftalar) {
      const eskiVeri = {};
      (t.haftalar || []).forEach(h => {
        eskiVeri[h.no] = { tatilMi: !!h.tatilMi, tatilAdi: h.tatilAdi || "", tarihAraligi: h.tarihAraligi || "" };
      });
      // Aynı öğretim yılı için yeniden hesaplanıyorsa (örn. kullanıcı
      // metni elle düzeltip tekrar aynı yılı yazdıysa) eski gerçek Tarih
      // Aralığı'nı koru; öğretim yılının kendisi DEĞİŞTİYSE (yeni bir
      // yıla geçiliyorsa) eski yılın tarihleri yeni yıla ait değildir,
      // doğrusal varsayılan baştan kurulur.
      const yilDegismedi = eskiOgretimYili === t.ogretimYili;
      yeniHaftalar.forEach(h => {
        const eski = eskiVeri[h.no];
        if (!eski) return;
        h.tatilMi = eski.tatilMi;
        h.tatilAdi = eski.tatilAdi;
        if (yilDegismedi && eski.tarihAraligi) h.tarihAraligi = eski.tarihAraligi;
      });
      t.haftalar = yeniHaftalar;
    }
  }
  // Tarih Aralığı yukarıda (muhtemelen doğrusal diziden sapan, gerçek)
  // değerine geri taşındıktan SONRA pazartesi'yi ondan yeniden türet —
  // yoksa pazartesi az önce haftalariOlustur()'ün ürettiği (artık
  // tarihAraligi ile uyuşmayan) doğrusal tarihte kalır.
  turetAkademikTakvimPazartesileri(S);
  save();
  renderMain();
  renderYilWidget();
}
function updateSinavTarihi(key, value) {
  ensureAkademikTakvim().sinavTarihleri[key] = value.trim();
  save();
}
function updateOnemliGun(donem, idx, value) {
  const t = ensureAkademikTakvim();
  t.onemliGunler[donem][idx] = value.trim();
  save();
}
function updateTakvimHaftaTatil(idx, field, value) {
  const t = ensureAkademikTakvim();
  if (!t.haftalar[idx]) return;
  t.haftalar[idx][field] = value;
  save();
  renderMain();
}
// Haftalık tatil (yukarıdaki tablo) bütün bir haftayı kapsar — bazen SADECE
// tek bir gün için istisna gerekiyor (kullanıcı isteği, 2026 Aralık: "o
// gün öğrencileri staja göndermedik, okulda tuttuk, o günü kapatacağım"
// ya da MEB bir ara tatili son anda tek gün uzattı/kısalttı). Bu liste
// Devamsızlık'ta (stajTakipOtomatikDurum) haftalık tatil kuralından
// BAĞIMSIZ, en yüksek öncelikli bir "o tarih kapalı" işareti olarak
// kullanılıyor — eşleşen gün resmi tatil ile AYNI şekilde (kapalı, boş
// hücre) davranır.
function addOzelKapaliGun() {
  const t = ensureAkademikTakvim();
  t.ozelKapaliGunler.push({ tarih: "", aciklama: "" });
  save();
  renderMain();
}
function updateOzelKapaliGun(idx, field, value) {
  const t = ensureAkademikTakvim();
  if (!t.ozelKapaliGunler[idx]) return;
  t.ozelKapaliGunler[idx][field] = field === "tarih" ? value.trim() : value;
  save();
  renderMain();
}
function deleteOzelKapaliGun(idx) {
  const t = ensureAkademikTakvim();
  t.ozelKapaliGunler.splice(idx, 1);
  save();
  renderMain();
}
// stajTakipOtomatikDurum (Devamsızlık, bkz. yukarı) için: verilen tarih
// Özel Kapalı Günler listesinde mi?
function ozelKapaliGunMu(yil, ay, gun) {
  const liste = (S.akademikTakvim && S.akademikTakvim.ozelKapaliGunler) || [];
  const anahtar = String(gun).padStart(2, "0") + "." + String(ay).padStart(2, "0") + "." + yil;
  return liste.some(k => k.tarih === anahtar);
}
function renderAkademikTakvimKarti() {
  const t = S.akademikTakvim;
  const st = (t && t.sinavTarihleri) || { d1s1: "", d1s2: "", d2s1: "", d2s2: "", d1pt: "", d2pt: "" };
  const onemliGunler = (t && t.onemliGunler) || { d1: [], d2: [] };
  const haftaRows = ((t && t.haftalar) || []).map((h, i) => `
    <tr>
      <td style="text-align:center;">${escHtml(String(h.no || ""))}</td>
      <td>${escHtml(h.tarihAraligi)}</td>
      <td style="text-align:center;"><input type="checkbox" ${h.tatilMi ? "checked" : ""} onchange="updateTakvimHaftaTatil(${i},'tatilMi',this.checked)"></td>
      <td><input type="text" value="${escHtml(h.tatilAdi)}" placeholder="örn. Yarıyıl Tatili" style="width:100%" onchange="updateTakvimHaftaTatil(${i},'tatilAdi',this.value)" ${h.tatilMi ? "" : "disabled"}></td>
    </tr>`).join("");
  return `
  <div class="card">
    <h2>Akademik Takvim</h2>
    <p class="small">Her öğretim yılı başında sadece <b>Öğretim Yılı</b>'nı yazın — hangi tarih aralığının hangi haftaya denk geldiği (aşağıdaki tablo) otomatik hesaplanır, elle girmenize gerek yok. Sınav tarihleri, tatiller ve önemli gün/haftalar ise her yıl MEB tarafından ayrıca duyurulduğu için elle girilir. Excel'den yükleyerek de doldurabilirsiniz (bkz. Yıllık Plan sayfası).</p>
    <div class="row" style="flex-wrap:wrap;gap:14px;">
      <div>
        <label class="small">Öğretim Yılı</label>
        <input type="text" placeholder="2026-2027" value="${escHtml(t ? t.ogretimYili : "")}" style="width:160px" onchange="updateTakvimYili(this.value)">
      </div>
      <div><label class="small">1. Dönem 1. Sınav</label><input type="text" placeholder="gg.aa.yyyy" value="${escHtml(st.d1s1)}" style="width:120px" onchange="updateSinavTarihi('d1s1',this.value)"></div>
      <div><label class="small">1. Dönem 2. Sınav</label><input type="text" placeholder="gg.aa.yyyy" value="${escHtml(st.d1s2)}" style="width:120px" onchange="updateSinavTarihi('d1s2',this.value)"></div>
      <div><label class="small">1. Dönem Performans Teslim</label><input type="text" placeholder="gg.aa.yyyy" value="${escHtml(st.d1pt || '')}" style="width:120px" onchange="updateSinavTarihi('d1pt',this.value)"></div>
      <div><label class="small">2. Dönem 1. Sınav</label><input type="text" placeholder="gg.aa.yyyy" value="${escHtml(st.d2s1)}" style="width:120px" onchange="updateSinavTarihi('d2s1',this.value)"></div>
      <div><label class="small">2. Dönem 2. Sınav</label><input type="text" placeholder="gg.aa.yyyy" value="${escHtml(st.d2s2)}" style="width:120px" onchange="updateSinavTarihi('d2s2',this.value)"></div>
      <div><label class="small">2. Dönem Performans Teslim</label><input type="text" placeholder="gg.aa.yyyy" value="${escHtml(st.d2pt || '')}" style="width:120px" onchange="updateSinavTarihi('d2pt',this.value)"></div>
    </div>
    <h3 style="margin-top:16px;">Önemli Gün ve Haftalar</h3>
    <div class="grid2">
      <div>
        <div class="small" style="font-weight:600;margin-bottom:4px;">1. Dönem Önemli Gün ve Haftalar</div>
        ${ONEMLI_GUNLER_D1_ETIKETLERI.map((etiket, i) => `
        <div class="row" style="align-items:center;gap:8px;margin-top:2px;">
          <label class="small" style="flex:1;">${escHtml(etiket)}</label>
          <input type="text" placeholder="gg.aa.yyyy" value="${escHtml((onemliGunler.d1 || [])[i] || '')}" style="width:150px" onchange="updateOnemliGun('d1',${i},this.value)">
        </div>`).join("")}
      </div>
      <div>
        <div class="small" style="font-weight:600;margin-bottom:4px;">2. Dönem Önemli Gün ve Haftalar</div>
        ${ONEMLI_GUNLER_D2_ETIKETLERI.map((etiket, i) => `
        <div class="row" style="align-items:center;gap:8px;margin-top:2px;">
          <label class="small" style="flex:1;">${escHtml(etiket)}</label>
          <input type="text" placeholder="gg.aa.yyyy" value="${escHtml((onemliGunler.d2 || [])[i] || '')}" style="width:150px" onchange="updateOnemliGun('d2',${i},this.value)">
        </div>`).join("")}
      </div>
    </div>
    <div style="overflow-x:auto;margin-top:16px;">
      <table><thead><tr><th style="width:50px;">No</th><th>Tarih Aralığı</th><th>Tatil mi?</th><th>Tatil / Not Adı</th></tr></thead>
      <tbody>${haftaRows || `<tr><td colspan="4" class="small">Yukarıdan Öğretim Yılı'nı yazın — 40 haftalık takvim otomatik oluşsun.</td></tr>`}</tbody></table>
    </div>
    <h3 style="margin-top:16px;">Özel Kapalı Günler</h3>
    <p class="small">Yukarıdaki tablo HAFTALIK tatil içindir. Burada ise TEK BİR güne özel bir kapatma ekleyebilirsiniz — ör. "o gün öğrencileri staja göndermedik, okulda tuttuk" ya da MEB bir ara tatili son anda tek gün uzattı/kısalttı. Eklediğiniz tarih, Devamsızlık çizelgesinde resmi tatil ile aynı şekilde (kapalı, boş hücre) görünür — tüm öğrenciler için geçerlidir.</p>
    ${renderOzelKapaliGunlerTablosu()}
  </div>`;
}
function renderOzelKapaliGunlerTablosu() {
  const liste = (S.akademikTakvim && S.akademikTakvim.ozelKapaliGunler) || [];
  const rows = liste.map((k, i) => `
    <tr>
      <td><input type="text" placeholder="gg.aa.yyyy" value="${escHtml(k.tarih)}" style="width:120px" onchange="updateOzelKapaliGun(${i},'tarih',this.value)"></td>
      <td><input type="text" placeholder="örn. Öğrenciler okulda tutuldu" value="${escHtml(k.aciklama)}" style="width:100%" onchange="updateOzelKapaliGun(${i},'aciklama',this.value)"></td>
      <td class="no-print"><button class="btn danger" style="padding:2px 6px;font-size:10px;" onclick="deleteOzelKapaliGun(${i})">Sil</button></td>
    </tr>`).join("");
  return `
    <div style="overflow-x:auto;">
      <table><thead><tr><th style="width:130px;">Tarih</th><th>Açıklama</th><th class="no-print" style="width:50px;"></th></tr></thead>
      <tbody>${rows || `<tr><td colspan="3" class="small">Henüz özel kapalı gün eklenmedi.</td></tr>`}</tbody></table>
    </div>
    <div class="row no-print" style="margin-top:8px;"><button class="btn" onclick="addOzelKapaliGun()">+ Kapalı Gün Ekle</button></div>`;
}
function viewAyarlar() {
  const k = S.kurumBilgileri;
  return `
  <div class="card">
    <h2>Kurum Bilgileri</h2>
    <p class="small">Bu bilgiler programın ürettiği tüm resmi belgelerde (yazdırma başlığı, raporlar, imza blokları) ve sol menüde otomatik kullanılır — burada bir kez girip güncel tutmanız yeterli, her belgeye tek tek yazmanıza gerek yok.</p>
    <label class="small">Okul Adı</label>
    <input type="text" value="${escHtml(k.okulAdi)}" style="width:100%;max-width:480px;" onchange="updateKurumBilgi('okulAdi', this.value)">
    <label class="small">İlçe / Şehir</label>
    <input type="text" value="${escHtml(k.sehir)}" style="width:100%;max-width:480px;" onchange="updateKurumBilgi('sehir', this.value)">
    <label class="small">Alan Adı</label>
    <input type="text" value="${escHtml(k.alanAdi)}" style="width:100%;max-width:480px;" onchange="updateKurumBilgi('alanAdi', this.value)">
    <label class="small">Okul Müdürü</label>
    <input type="text" value="${escHtml(k.mudurAdi)}" style="width:100%;max-width:480px;" onchange="updateKurumBilgi('mudurAdi', this.value)">
    <label class="small">Alan Şefi Adı Soyadı</label>
    <input type="text" value="${escHtml(k.alanSefiAdi)}" style="width:100%;max-width:480px;" onchange="updateKurumBilgi('alanSefiAdi', this.value)">
    <label class="small">Alan Şefi Unvanı</label>
    <input type="text" value="${escHtml(k.alanSefiUnvani)}" style="width:100%;max-width:480px;" onchange="updateKurumBilgi('alanSefiUnvani', this.value)">
    <div style="margin-top:16px;">
      <label class="small">Okul Logosu (belgelerde, Yıllık Plan'ın sağ üstünde ve sol menüde kullanılır)</label><br>
      ${k.logo ? `<img src="${k.logo}" style="max-height:70px;max-width:160px;display:block;margin:8px 0;border:1px solid var(--line);border-radius:6px;padding:4px;">` : `<p class="small">Henüz logo eklenmedi.</p>`}
      <input type="file" id="ay-logo-input" accept="image/*" style="display:none" onchange="logoDosyaSecildi(event,'logo')">
      <div class="row">
        <button class="btn" onclick="document.getElementById('ay-logo-input').click()">Logo Seç</button>
        ${k.logo ? `<button class="btn danger" onclick="logoKaldir('logo')">Logoyu Kaldır</button>` : ""}
      </div>
    </div>
    <div style="margin-top:16px;">
      <label class="small">MEB Logosu (Yıllık Plan'ın sol üstünde kullanılır)</label><br>
      ${k.mebLogo ? `<img src="${k.mebLogo}" style="max-height:70px;max-width:160px;display:block;margin:8px 0;border:1px solid var(--line);border-radius:6px;padding:4px;">` : `<p class="small">Henüz logo eklenmedi.</p>`}
      <input type="file" id="ay-meblogo-input" accept="image/*" style="display:none" onchange="logoDosyaSecildi(event,'mebLogo')">
      <div class="row">
        <button class="btn" onclick="document.getElementById('ay-meblogo-input').click()">Logo Seç</button>
        ${k.mebLogo ? `<button class="btn danger" onclick="logoKaldir('mebLogo')">Logoyu Kaldır</button>` : ""}
      </div>
    </div>
  </div>
  ${renderAkademikTakvimKarti()}
  ${renderDalTanimlariKarti()}
  ${renderOdaTanimlariKarti()}
  ${renderImzaSirkuleriKarti()}
  ${renderSavedProgramsCard()}
  ${renderBackupCard()}
  ${renderCompanionImportCard()}`;
}
const DAL_SUBE_HARFLERI = ["A", "B", "C", "D", "E", "F"];
function dalChipHtml(d) {
  if (!d) return "";
  return `<span class="dal-chip dal-chip-${d.renkKey}">${escHtml(d.ad || "Dal")}</span>`;
}
const DAL_RENK_SECENEKLERI = [
  { value: "accent", label: "Mavi" },
  { value: "teal", label: "Yeşil" },
  { value: "warn", label: "Turuncu" }
];
/* Bir dalın şubelerine karşılık gelen gerçek sınıfları (S.classes) canlı
   olarak gösterir — kullanıcı hangi gerçek sınıfların bu dala dahil
   olduğunu, sınıf adlarını tek tek ezberlemeden görebilsin diye. */
function dalKapsadigiSiniflar(d) {
  return S.classes.filter(c => c.grade > 0 && !c.excludeFromDistribution && (d.subeler || []).includes(sinifAdindanSubeAyikla(c.name)))
    .map(c => c.name).sort((a, b) => a.localeCompare(b, "tr", { numeric: true }));
}
function renderDalTanimlariKarti() {
  const rows = S.dalTanimlari.map(d => {
    const kapsananSiniflar = dalKapsadigiSiniflar(d);
    return `
    <tr>
      <td>
        <input type="text" placeholder="Dal adı" value="${escHtml(d.ad)}" style="width:100%;min-width:180px;" onchange="updateDalTanimi('${d.id}','ad',this.value)">
        <div style="margin-top:4px;">${dalChipHtml(d)}</div>
      </td>
      <td>${DAL_SUBE_HARFLERI.map(h => `<label style="display:inline-flex;align-items:center;gap:3px;margin-right:10px;">
          <input type="checkbox" ${d.subeler.includes(h) ? "checked" : ""} onchange="updateDalSubeleri('${d.id}','${h}',this.checked)"> ${h}
        </label>`).join("")}</td>
      <td>
        <select style="width:100%;min-width:100px;" onchange="updateDalTanimi('${d.id}','renkKey',this.value)">
          ${DAL_RENK_SECENEKLERI.map(r => `<option value="${r.value}" ${d.renkKey === r.value ? "selected" : ""}>${r.label}</option>`).join("")}
        </select>
      </td>
      <td class="small" style="min-width:160px;">${kapsananSiniflar.length ? escHtml(kapsananSiniflar.join(", ")) : "<span style=\"color:var(--muted,#888);\">Henüz eşleşen sınıf yok</span>"}</td>
      <td><button class="btn danger" onclick="deleteDalTanimi('${d.id}')">Sil</button></td>
    </tr>`;
  }).join("");
  return `
  <div class="card">
    <h2>Dallar</h2>
    <p class="small">Alanınız birden fazla dala ayrılıyorsa (örn. Makine Bakım Onarım / Bilgisayarlı Makine İmalatı) burada tanımlayın ve hangi şube harflerinin hangi dala ait olduğunu işaretleyin. Bir dal kapandığında şubelerini kaldırmanız, yeni bir dal açıldığında ise buradan eklemeniz yeterli — Öğrenci Listesi, Performans, Norm Kadro, Yıllık/Günlük Plan ve sol menüdeki Dal süzgeci otomatik güncellenir. Bir şube harfi zaten başka bir dala işaretliyse, yeni dala işaretlediğinizde oradan otomatik kaldırılır (bir şube aynı anda sadece bir dala ait olabilir). Bir dalı silmek, ona ait öğrenci/plan kayıtlarını silmez — sadece süzgeçten kaldırır.</p>
    <table><thead><tr><th>Dal Adı</th><th>Şubeler</th><th>Renk</th><th>Kapsadığı Sınıflar</th><th></th></tr></thead>
    <tbody>${rows || `<tr><td colspan="5" class="small">Henüz dal tanımlanmadı.</td></tr>`}</tbody></table>
    <div class="row"><button class="btn" onclick="addDalTanimi()">Dal Ekle</button></div>
  </div>`;
}
function addDalTanimi() {
  const renkler = ["accent", "teal", "warn"];
  const renkKey = renkler[S.dalTanimlari.length % renkler.length];
  S.dalTanimlari.push({ id: uid("dal"), ad: "", subeler: [], renkKey });
  save(); renderMain(); renderDalFiltresiWidget();
}
function updateDalTanimi(id, field, value) {
  const d = S.dalTanimlari.find(x => x.id === id);
  if (d) d[field] = value;
  save(); renderMain(); renderDalFiltresiWidget();
}
function updateDalSubeleri(id, harf, checked) {
  const eskiSahip = S.dalTanimlari.find(d => d.id !== id && d.subeler.includes(harf));
  S.dalTanimlari.forEach(d => { d.subeler = d.subeler.filter(s => s !== harf); });
  const d = S.dalTanimlari.find(x => x.id === id);
  if (d && checked) d.subeler.push(harf);
  save(); renderMain(); renderDalFiltresiWidget();
  if (checked && eskiSahip && d) alert(`"${harf}" şubesi daha önce "${eskiSahip.ad || "(adsız dal)"}" dalına işaretliydi — artık "${d.ad || "(adsız dal)"}" dalına taşındı.`);
}
function deleteDalTanimi(id) {
  if (!confirm("Bu dal silinsin mi? Bu dala atanmış sınıflar/kayıtlar silinmez, sadece dal süzgecinde artık ayrı gösterilmez.")) return;
  S.dalTanimlari = S.dalTanimlari.filter(x => x.id !== id);
  if (dalFiltresi !== "ALL" && !S.dalTanimlari.some(d => d.id === dalFiltresi)) dalFiltresi = "ALL";
  save(); renderMain(); renderDalFiltresiWidget();
}
function renderOdaTanimlariKarti() {
  const rows = S.rooms.map(r => `
    <tr>
      <td><input type="text" placeholder="örn. B3 - İmalat İşlemleri Atölyesi" value="${escHtml(r.name)}" style="width:100%;min-width:260px;" onchange="updateOdaAdi('${r.id}',this.value)"></td>
      <td><button class="btn danger" onclick="deleteOda('${r.id}')">Sil</button></td>
    </tr>`).join("");
  return `
  <div class="card">
    <h2>Laboratuvar / Atölye Listesi</h2>
    <p class="small">Makine Envanteri ve Durum Tespit Formu'ndaki "Laboratuvar/Atölye" alanları bu listeden seçilir — elle yazarken oluşan küçük farklılıklar (ör. "B3" / "B-3") yüzünden aynı atölyenin iki farklı isimle görünmesini önler. Ders Programı'ndaki mekan/çakışma kontrolü de bu listeyi kullanır.</p>
    <table><thead><tr><th>Laboratuvar / Atölye Adı</th><th></th></tr></thead>
    <tbody>${rows || `<tr><td colspan="2" class="small">Henüz tanımlanmadı.</td></tr>`}</tbody></table>
    <div class="row"><button class="btn" onclick="addOda()">Laboratuvar/Atölye Ekle</button></div>
  </div>`;
}
function addOda() {
  S.rooms.push({ id: uid("r"), name: "" });
  save(); renderMain();
}
function updateOdaAdi(id, value) {
  const r = roomById(id);
  if (r) r.name = value.trim();
  save(); renderMain();
}
function deleteOda(id) {
  if (!confirm("Bu laboratuvar/atölye silinsin mi? Makine/Durum Tespit kayıtlarındaki isim etkilenmez (orada ad olarak saklanır). Ancak bu mekan Ders Programı'nda bir derse seçiliyse, o seçim de kaldırılır.")) return;
  S.rooms = S.rooms.filter(x => x.id !== id);
  S.classes.forEach(cls => {
    (cls.assignments || []).forEach(a => {
      if (Array.isArray(a.roomIds)) a.roomIds = a.roomIds.filter(rid => rid !== id);
    });
  });
  Object.values(S.schedule).forEach(cell => {
    if (Array.isArray(cell.roomIds)) cell.roomIds = cell.roomIds.filter(rid => rid !== id);
  });
  save(); renderMain();
}
function renderImzaSirkuleriKarti() {
  const rows = S.imzaSirkuleri.map(k => `
    <tr>
      <td><input type="text" placeholder="Ad Soyad" value="${escHtml(k.adSoyad)}" style="width:100%" onchange="updateImzaSirku('${k.id}','adSoyad',this.value)"></td>
      <td><input type="text" placeholder="Unvan" value="${escHtml(k.unvan)}" style="width:100%" onchange="updateImzaSirku('${k.id}','unvan',this.value)"></td>
      <td><button class="btn danger" onclick="deleteImzaSirku('${k.id}')">Sil</button></td>
    </tr>`).join("");
  return `
  <div class="card">
    <h2>İmza Sirküsü</h2>
    <p class="small">Belgelerde imza bloklarına ve katılımcı listelerine hızlıca eklemek için sık kullandığınız imza sahiplerini (okul müdürü, müdür yardımcısı, alan şefi, atölye şefi, zümre başkanı vb.) burada tutun.</p>
    <table><thead><tr><th>Ad Soyad</th><th>Unvan</th><th></th></tr></thead>
    <tbody>${rows || `<tr><td colspan="3" class="small">Henüz imza sahibi eklenmedi.</td></tr>`}</tbody></table>
    <div class="row"><button class="btn" onclick="addImzaSirku()">İmza Sahibi Ekle</button></div>
  </div>`;
}
function addImzaSirku() {
  S.imzaSirkuleri.push({ id: uid("imza"), adSoyad: "", unvan: "" });
  save(); renderMain();
}
function updateImzaSirku(id, field, value) {
  const k = S.imzaSirkuleri.find(x => x.id === id);
  if (k) k[field] = value;
  save();
}
function deleteImzaSirku(id) {
  if (!confirm("Bu imza sahibi silinsin mi?")) return;
  S.imzaSirkuleri = S.imzaSirkuleri.filter(x => x.id !== id);
  save(); renderMain();
}

/* ---- Dönem Arşivi ----
   S.donemArsivi veri modelde ({id, etiket, tarih, veri}) hazır duruyordu
   ama hiçbir ekran onu doldurmuyor/okumuyordu. Yeni dönem/yıla geçerken
   üzerine yazılan dört ana kayıt kümesini (Öğrenci Listesi, Sınav
   Notları, Performans Notları, Performans Kayıtları) olduğu haliyle
   (deep copy) dondurup etiketli bir arşive kaydeder — arşiv salt
   okunurdur, sadece görüntülenir/silinir, düzenlenemez. */
function donemArsiviOzet(veri) {
  const ogrenciSiniflar = {};
  (veri.ogrenciListesi || []).forEach(o => { ogrenciSiniflar[o.sinif] = (ogrenciSiniflar[o.sinif] || 0) + 1; });
  return {
    toplamOgrenci: (veri.ogrenciListesi || []).length,
    ogrenciSiniflar,
    sinavNotuSayisi: (veri.sinavNotlari || []).length,
    performansNotuSayisi: (veri.performansNotlari || []).length,
    performansKaydiSayisi: (veri.performansKayitlari || []).length
  };
}
/* Arşiv kaydının "veri" alanı artık S'in TAMAMININ derin kopyası (eskiden
   sadece 4 koleksiyon tutuluyordu) — böylece hem "Yedek Al" ile dışa
   aktarılan dosyaya dahil olur (eski "Farklı Kaydet" sürümleri sadece
   localStorage'da kalıp yedeğe girmiyordu), hem de Yeni Öğretim Yılına
   Geç gibi sınıf/öğrenci/staj verisini de değiştiren işlemler öncesi
   eksiksiz bir geri dönüş noktası sağlar. donemArsiviOzet() aynı anahtarları
   (ogrenciListesi vb.) okuduğu için eski 4-koleksiyonlu arşivlerle de,
   yeni tam-kopya arşivlerle de sorunsuz çalışır. */
function donemArsiviKaydet(etiket) {
  // Arşivlenen kopyanın İÇİNE önceki arşivleri de almıyoruz — yoksa her yeni
  // arşiv, kendinden önceki TÜM arşivleri iç içe taşır (1. arşiv 0 kopya
  // içerir, 2. arşiv 1. arşivi içerir, 3. arşiv hem 1.'yi hem 2.'yi içerir...)
  // ve depolama yıllar içinde üstel olarak büyür. Her arşiv sadece KENDİ
  // anındaki canlı veriyi temsil etsin yeterli.
  const veriKopyasi = JSON.parse(JSON.stringify(S));
  veriKopyasi.donemArsivi = [];
  const arsiv = { id: uid("da"), etiket: etiket.trim(), tarih: new Date().toLocaleDateString("tr-TR"), veri: veriKopyasi };
  S.donemArsivi.push(arsiv);
  arsivKaydetIDB(arsiv); // IndexedDB'ye kalıcı yazım (fire-and-forget)
  return arsiv;
}
function donemArsiviOlustur() {
  const varsayilan = (S.akademikTakvim && S.akademikTakvim.ogretimYili ? S.akademikTakvim.ogretimYili + " " : "") + "Dönem Sonu";
  promptModal("Bu arşive hangi etiketi vermek istersiniz? (örn. \"2025-2026 2. Dönem Sonu\")\n\nŞu anki çalışmanızın tamamı bu etiketle dondurulup arşivlenecek — ileride değiştirseniz/sıfırlasanız da buradaki arşiv kopyası aynen kalır.", varsayilan, (etiket) => {
    if (!etiket || !etiket.trim()) return;
    const arsiv = donemArsiviKaydet(etiket);
    save(); renderMain();
    alert(`"${arsiv.etiket}" arşivlendi.`);
  });
}
function donemArsiviSil(id) {
  if (!confirm("Bu arşiv silinsin mi? Bu işlem geri alınamaz — arşivlenen kayıtlar bir daha geri gelmez.")) return;
  S.donemArsivi = S.donemArsivi.filter(x => x.id !== id);
  arsivSilIDB(id);
  save(); renderMain();
}
function donemArsiviGoster(id) {
  const arsiv = S.donemArsivi.find(x => x.id === id);
  if (!arsiv) return;
  const ozet = donemArsiviOzet(arsiv.veri);
  const sinifSatirlari = Object.keys(ozet.ogrenciSiniflar).sort((a, b) => a.localeCompare(b, "tr", { numeric: true }))
    .map(s => `<tr><td>${escHtml(s)}</td><td>${ozet.ogrenciSiniflar[s]}</td></tr>`).join("");
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:440px;">
        <h3>${escHtml(arsiv.etiket)}</h3>
        <p class="small">Arşivlendiği tarih: ${escHtml(arsiv.tarih)}</p>
        <p class="small" style="margin-top:10px;">Bu, o anki kayıtların salt okunur bir dondurulmuş kopyasıdır — buradan düzenlenemez. Güncel kayıtlara dokunmaz.</p>
        <table style="margin-top:10px;"><thead><tr><th>Sınıf</th><th>Öğrenci Sayısı</th></tr></thead>
        <tbody>${sinifSatirlari || `<tr><td colspan="2" class="small">Öğrenci kaydı yok.</td></tr>`}</tbody></table>
        <p class="small" style="margin-top:10px;">
          <b>Toplam Öğrenci:</b> ${ozet.toplamOgrenci} ·
          <b>Sınav Notu Kaydı:</b> ${ozet.sinavNotuSayisi} ·
          <b>Performans Notu Kaydı:</b> ${ozet.performansNotuSayisi} ·
          <b>Performans Kaydı:</b> ${ozet.performansKaydiSayisi}
        </p>
        <div class="row" style="margin-top:14px;"><button class="btn" onclick="closeModal()">Kapat</button></div>
      </div>
    </div>`;
}
/* "Yeni Öğretim Yılına Geç" yanlışlıkla tıklanıp geri alınmak istendiğinde
   (kullanıcı isteği, 2026 Aralık) — Dönem Arşivi'nden bir kaydı CANLI
   çalışmanın yerine koyar. Arşiv Görüntüleme'nin (arsivGoruntulemeyeGir)
   aksine burada değişim GEÇİCİ değil, save() ile kalıcı hale getiriliyor.
   Veri kaybı riskine karşı: geri yüklemeden önce şu anki canlı hâl de
   ayrıca arşivlenir (donemArsiviKaydet) — yani her durumda her iki hâl de
   (geri yüklenen VE geri yüklenmeden önceki) Dönem Arşivi'nde saklı kalır. */
function arsivCanliyaGeriYukle(id) {
  if (arsivGoruntulemeId) { alert("Önce yukarıdaki \"Canlı Çalışmaya Dön\" ile arşiv görüntülemeden çıkın, sonra tekrar deneyin."); return; }
  const arsiv = S.donemArsivi.find(x => x.id === id);
  if (!arsiv) { alert("Arşiv kaydı bulunamadı."); return; }
  confirmDestructive(
    `"${arsiv.etiket}" arşivi, GÜNCEL/CANLI çalışmanızın YERİNE geri yüklenecek — sınıflar, Öğrenci Listesi, Staj, Performans kayıtları ve öğretim yılı dahil tüm veri bu arşivdeki hâline dönecek.\n\n` +
    `Güvenlik için: şu anki (geri yüklemeden önceki) hâlinizin TAMAMI önce otomatik olarak AYRI bir arşive kaydedilecek — hiçbir veri kaybolmaz, isterseniz az sonra o kaydı da aynı şekilde geri yükleyebilirsiniz.\n\n` +
    `Devam edilsin mi?`,
    () => {
      const simdikiYil = S.akademikTakvim && S.akademikTakvim.ogretimYili ? S.akademikTakvim.ogretimYili : "Geri Yüklemeden Önceki";
      donemArsiviKaydet(simdikiYil + " (Geri Yüklemeden Önceki Hâl)");
      const guncelArsivListesi = S.donemArsivi;
      S = normalizeState(JSON.parse(JSON.stringify(arsiv.veri)));
      S.donemArsivi = guncelArsivListesi;
      save();
      activeModule = "ana";
      renderTabbar(); renderMain(); renderYilWidget();
      alert(`"${arsiv.etiket}" canlı çalışma olarak geri yüklendi.`);
    }
  );
}
function renderDonemArsiviKarti() {
  const rows = S.donemArsivi.slice().sort((a, b) => b.tarih.localeCompare(a.tarih)).map(a => {
    const ozet = donemArsiviOzet(a.veri);
    return `
    <tr>
      <td>${escHtml(a.etiket)}</td>
      <td class="small">${escHtml(a.tarih)}</td>
      <td class="small">${ozet.toplamOgrenci} öğrenci</td>
      <td>
        <button class="btn" onclick="donemArsiviGoster('${a.id}')">Özet Görüntüle</button>
        <button class="btn" onclick="arsivGoruntulemeyeGir('${a.id}')" title="Sol menüdeki tüm modülleri (Öğrenci Listesi, Staj, Programlar vb.) bu yılın haliyle salt okunur gezin">Tüm Modüllerde Gez</button>
        <button class="btn primary" onclick="arsivCanliyaGeriYukle('${a.id}')" title="Bu arşivi, güncel/canlı çalışmanızın YERİNE kalıcı olarak geri yükler">Canlıya Geri Yükle</button>
        <button class="btn danger" onclick="donemArsiviSil('${a.id}')">Sil</button>
      </td>
    </tr>`;
  }).join("");
  return `
  <div class="card">
    <h2>Dönem Arşivi</h2>
    <p class="small">Dönem veya yıl sonunda, şu anki çalışmanızın tamamını etiketli bir arşive dondurun — sonradan değiştirseniz veya sıfırlasanız bile, buradaki kopya aynen kalır ve istediğinizde görüntüleyebilirsiniz. Arşivlenen kayıtlar düzenlenemez, sadece görüntülenir veya silinir. ("Yeni Öğretim Yılına Geç" aşağıda kendi arşivini otomatik oluşturur, burayı ayrıca kullanmanıza gerek yok.)</p>
    <table><thead><tr><th>Etiket</th><th>Tarih</th><th>Özet</th><th></th></tr></thead>
    <tbody>${rows || `<tr><td colspan="4" class="small">Henüz arşiv oluşturulmadı.</td></tr>`}</tbody></table>
    <div class="row"><button class="btn primary" onclick="donemArsiviOlustur()">Şu Anki Durumu Arşivle</button></div>
  </div>
  ${renderYeniOgretimYiliKarti()}`;
}

/* ---- Yeni Öğretim Yılına Geç ----
   (2026 Aralık, kullanıcı isteği — DÖRDÜNCÜ ve KESİN tur: "Hiçbir şeyi
   değiştirmeden sen bir sonraki döneme geçir... 9'lar aynı 9 kalsın,
   10'lar aynı 10 kalsın, 11'ler aynı 11 kalsın. Hiçbir şeyi değiştirmeden
   geçir... aynı bilgilerin hepsi aynı olduğu şekilde öteki tarafa da
   geçsin. Bu kadar.") Önceki üç turda sırasıyla ders atamaları, Öğrenci
   Listesi, sonra TÜM diğer listeler "korunsun" yapılmıştı; kullanıcı şimdi
   SINIFLARIN KENDİSİNİN DE bir üst seviyeye taşınmasını (bump/isim-grade
   artışı) istemiyor — o adımı da kaldırıyoruz. Bu fonksiyon artık SADECE
   iki şey yapıyor: (1) şu anki hâlin TAMAMI Dönem Arşivi'ne otomatik
   kaydediliyor (bkz. donemArsiviKaydet) — hiçbir şey asla kaybolmaz;
   (2) öğretim yılı etiketi güncelleniyor (updateTakvimYili — haftaların
   gerçek tarihlerini de yeni yıla göre yeniden kurar). S.classes,
   S.ogrenciListesi, S.students, S.stajdakiOgrenciler, S.performansKayitlari,
   S.dalYerlestirmeOgrencileri, S.schedule — HİÇBİRİNE DOKUNULMUYOR; 9.
   sınıf 9, 10. sınıf 10, 11. sınıf 11, 12. sınıf 12 olarak AYNEN kalıyor.
   Kullanıcı yeni yılda hangi sınıfın bir üst seviyeye geçtiğini, hangisinin
   mezun olduğunu "Sınıflar ve Ders Atama"dan kendisi düzenleyecek. */
function yeniOgretimYiliOnerisi() {
  const simdiki = S.akademikTakvim && S.akademikTakvim.ogretimYili ? S.akademikTakvim.ogretimYili : "";
  const m = String(simdiki).match(/^(\d{4})-(\d{4})$/);
  return m ? (parseInt(m[1], 10) + 1) + "-" + (parseInt(m[2], 10) + 1) : "";
}
function yeniOgretimYilinaGec() {
  const simdikiYil = S.akademikTakvim && S.akademikTakvim.ogretimYili ? S.akademikTakvim.ogretimYili : "";
  promptModal("Yeni öğretim yılını girin (örn. 2027-2028):", yeniOgretimYiliOnerisi(), (yeniYil) => {
    if (!yeniYil || !yeniYil.trim()) return;
    confirmDestructive(
      `"${yeniYil.trim()}" öğretim yılına geçilecek. Şunlar olacak:\n\n` +
      `• Şu anki çalışmanızın TAMAMI "${simdikiYil || "Önceki Yıl"} Eğitim-Öğretim Yılı" adıyla Dönem Arşivi'ne otomatik kaydedilecek (Ayarlar'dan her zaman geri açıp görüntüleyebilirsiniz, hiçbir şey kaybolmaz).\n` +
      `• Öğretim yılı etiketi "${yeniYil.trim()}" olarak güncellenecek (takvim haftaları da yeni yılın gerçek tarihlerine göre yeniden kurulacak).\n` +
      `• BUNUN DIŞINDA HİÇBİR ŞEY değişmez: sınıflar (9. sınıf 9, 10. sınıf 10, 11. sınıf 11, 12. sınıf 12 olarak), ders atamaları, Öğrenci Listesi, Staj Yerleştirme, Stajda Olan Öğrenciler, Performans Kayıtları, Dal Yerleştirme, Ders Programı — hepsi AYNEN olduğu gibi kalır. Sınıfları bir üst seviyeye taşımak, mezun sınıfları çıkarmak gibi düzenlemeleri siz "Sınıflar ve Ders Atama"dan kendiniz yaparsınız.\n\n` +
      `Devam edilsin mi?`,
      () => gerceklestirYeniOgretimYiliGecisi(yeniYil.trim())
    );
  });
}
function gerceklestirYeniOgretimYiliGecisi(yeniYil) {
  const eskiYilAdi = (S.akademikTakvim && S.akademikTakvim.ogretimYili ? S.akademikTakvim.ogretimYili : "Önceki Yıl") + " Eğitim-Öğretim Yılı";
  donemArsiviKaydet(eskiYilAdi);

  // Önceden burada sadece S.akademikTakvim.ogretimYili ham atamayla
  // değiştiriliyordu — bu, Çalışma Yılı ekranındaki asıl mekanizmayı
  // (updateTakvimYili) ATLADIĞI için haftalar DİZİSİ (her haftanın GERÇEK
  // tarih aralığı/pazartesi'si) eski öğretim yılının tarihleriyle AYNEN
  // kalıyordu — ekranda "2027-2028" yazarken haftalar hâlâ 2026'nın gerçek
  // tarihlerini (ör. "14-18 Eylül" → 14.09.2026) taşıyordu (denetimde
  // bulundu, gerçek geçişle doğrulandı). updateTakvimYili zaten tam bunun
  // için var: öğretim yılı GERÇEKTEN değiştiğinde haftaları yeni yılın
  // gerçek başlangıç pazartesine göre yeniden kurup sadece tatil
  // bayraklarını (tatilMi/tatilAdi) koruyor — o mekanizma burada da
  // kullanılıyor, ikinci bir (hatalı) yol icat etmek yerine.
  updateTakvimYili(yeniYil);

  save();
  activeModule = "ana";
  renderTabbar();
  renderMain();
  renderYilWidget();
  alert(`"${yeniYil}" öğretim yılına geçildi. Öğretim yılı etiketi dışında hiçbir şey değiştirilmedi — sınıflar, ders atamaları ve tüm listeler olduğu gibi aktarıldı. Önceki yılınız Dönem Arşivi'nde "${eskiYilAdi}" adıyla ayrıca saklanıyor.`);
}
function renderYeniOgretimYiliKarti() {
  const yil = S.akademikTakvim && S.akademikTakvim.ogretimYili ? S.akademikTakvim.ogretimYili : "Belirlenmedi";
  return `
  <div class="card" id="yeni-ogretim-yili-karti">
    <h2>Yeni Öğretim Yılına Geç</h2>
    <p class="small">Şu anki öğretim yılı: <b>${escHtml(yil)}</b></p>
    <p class="small">Öğretim yılı etiketini (ve takvim haftalarının gerçek tarihlerini) günceller. Sınıflar, ders atamaları, Öğrenci Listesi ve diğer tüm listeler DOKUNULMADAN olduğu gibi kalır — sınıfları bir üst seviyeye taşımak, mezun sınıfları çıkarmak gibi düzenlemeleri "Sınıflar ve Ders Atama"dan siz yaparsınız. Geçiş öncesi şu anki hâlin tamamı otomatik olarak Dönem Arşivi'ne kaydedilir — hiçbir şey kaybolmaz, istediğinizde geri açıp bakabilirsiniz.</p>
    <div class="row"><button class="btn primary" onclick="yeniOgretimYilinaGec()">Yeni Öğretim Yılına Geç</button></div>
  </div>`;
}

/* ---- Ana Sayfa ---- */
/* Ana Sayfa'nın gösterdiği "Dikkat Gerektirenler" listesi — her zaman
   S'teki GERÇEK veriden hesaplanır, sol menüdeki Aktif Dal süzgecinden
   bağımsızdır (dashboard her zaman alan genelini göstermeli, Excel'e
   aktarma ile aynı ilkeyle). Spekülatif/varsayımsal bir uyarı yok, sadece
   doğrudan hesaplanabilen somut durumlar listelenir. */
function anaSayfaUyarilari() {
  const uyarilar = [];

  if (S.akademikTakvim && S.akademikTakvim.sinavTarihleri) {
    const etiketler = { d1s1: "1. Dönem 1. Yazılı Sınavlar", d1s2: "1. Dönem 2. Yazılı Sınavlar", d2s1: "2. Dönem 1. Yazılı Sınavlar", d2s2: "2. Dönem 2. Yazılı Sınavlar" };
    const bugun = new Date(); bugun.setHours(0, 0, 0, 0);
    let enYakin = null;
    Object.keys(etiketler).forEach(key => {
      const d = parseTrTarih((S.akademikTakvim.sinavTarihleri || {})[key]);
      if (!d) return;
      const gun = Math.round((d - bugun) / 86400000);
      if (gun >= 0 && (!enYakin || gun < enYakin.gun)) enYakin = { etiket: etiketler[key], gun, tarihStr: formatTrTarih(d) };
    });
    if (enYakin && enYakin.gun <= 30) {
      uyarilar.push({ metin: `${escHtml(enYakin.etiket)}: ${enYakin.gun === 0 ? "bugün" : enYakin.gun + " gün sonra"} (${enYakin.tarihStr})`, action: "setModule('sinav-havuzu')" });
    }
  }

  const ncIlgiliSiniflar = S.classes.filter(c => c.id !== "cl-idari" && (c.assignments || []).length > 0 && !c.id.startsWith("isletme-"));
  const ncEksik = ncIlgiliSiniflar.filter(cls => S.normKadro.ogrenciSayilari[cls.id] === undefined);
  if (ncEksik.length) {
    // Diğer "Dikkat Gerektirenler" maddeleri (atamasizSiniflar,
    // dagitimEksik) gibi HANGİ sınıf(lar) olduğunu doğrudan gösteriyoruz —
    // sadece sayı yazmak kullanıcıyı Norm Kadro ekranını açıp tek tek
    // kontrol etmeye zorluyordu.
    uyarilar.push({ metin: `Norm Kadro'da ${ncEksik.length} sınıfın öğrenci sayısı henüz girilmedi: ${ncEksik.map(c => c.name).join(", ")}`, action: "setModule('norm-kadro')" });
  }

  const dagitimEksik = S.classes.filter(c => c.grade > 0 && !c.excludeFromDistribution && c.id !== "cl-idari").filter(cls => {
    const totalHours = (cls.assignments || []).reduce((s, a) => { const crs = courseById(a.courseId); return s + (crs ? crs.hours : 0); }, 0);
    const dagitilmis = Object.values(S.schedule).filter(x => x.classId === cls.id).length;
    return totalHours > 0 && dagitilmis !== totalHours;
  });
  if (dagitimEksik.length) {
    // Sadece "tam değil" demek kullanıcıyı "ben zaten atadım" diye yanlış
    // bir izlenimde bırakabiliyordu (denetimde bulundu: öğretmen havuzu
    // GERÇEKTEN seçilmiş ama o öğretmenlerin hiçbirinin uygun bir boş zaman
    // dilimi kalmamış — gerçek bir çakışma, scheduler hatası değil). Her
    // eksik sınıf için HANGİ ders/HANGİ blok eksik ve NEDEN yerleştirilemedi
    // (diagnoseFailure, scheduler.js) burada doğrudan gösterilir — kullanıcı
    // bunu görmek için "Programı Yenile"yi tekrar çalıştırmak zorunda
    // kalmasın.
    const detay = dagitimEksik.map(cls => {
      const eksikDersler = (cls.assignments || []).map(a => {
        const course = courseById(a.courseId);
        if (!course) return null;
        const placed = Object.values(S.schedule).filter(x => x.classId === cls.id && x.assignmentId === a.id).length;
        if (placed >= course.hours) return null;
        // Rehberlik (ve Koordinatörlük gibi) otomatik dağıtıma hiç dahil
        // edilmiyor (kullanıcı isteği: elle boş hücreye eklenir) — bu
        // yüzden diagnoseFailure'ın "neden yerleştirilemedi" araması
        // burada anlamsız/yanıltıcı olurdu, ayrı net bir mesaj gösteriliyor.
        if (course.name === "Rehberlik") return `${course.name} (${placed}/${course.hours} saat — otomatik dağıtıma dahil değil, Programlar ekranından boş bir hücreye elle eklenmesi gerekiyor)`;
        const blocks = (course.blocks && course.blocks.length) ? course.blocks : [course.hours];
        const neden = diagnoseFailure(cls, a, blocks[0]);
        return `${course.name} (${placed}/${course.hours} saat — ${neden})`;
      }).filter(Boolean);
      return `${cls.name}: ${eksikDersler.join("; ")}`;
    }).join(" | ");
    uyarilar.push({ metin: `${dagitimEksik.length} sınıfın ders dağıtımı tam değil — ${detay}`, action: `setModule('ders-programi'); setTab('sinif'); activeClassId='${jsq(dagitimEksik[0].id)}';` });
  }

  // "Yeni Öğretim Yılına Geç" terfi eden sınıfların ders atamalarını
  // (c.assignments) bilerek sıfırlıyor (yeni yılın müfredatı farklı
  // olabileceği için) — ama bu durumda yukarıdaki "dagitimEksik" uyarısı
  // hiç tetiklenmiyordu: totalHours=0 olduğu için koşul (totalHours>0)
  // false dönüyor, sınıf sessizce atlanıyordu (denetimde bulundu). Geçiş
  // sonrası en kritik durum görünmez kalmasın diye ayrı bir uyarı.
  const atamasizSiniflar = S.classes.filter(c => c.grade > 0 && !c.excludeFromDistribution && c.id !== "cl-idari" && (c.assignments || []).length === 0);
  if (atamasizSiniflar.length) {
    uyarilar.push({ metin: `${atamasizSiniflar.length} sınıfın hiç ders ataması yok (yeni öğretim yılına geçişten sonra olabilir): ${atamasizSiniflar.map(c => c.name).join(", ")}`, action: `setModule('ders-programi'); setTab('sinif'); activeClassId='${jsq(atamasizSiniflar[0].id)}';` });
  }

  if (!S.donemArsivi.length) {
    uyarilar.push({ metin: "Henüz bir Dönem Arşivi oluşturulmadı (Ayarlar'dan dönem/yıl sonunda kayıtları dondurabilirsiniz)", action: "setModule('ayarlar')" });
  }

  const arizaliMakineler = S.envanter.makineler.filter(m => /ar[ıi]z/i.test(m.durum || ""));
  if (arizaliMakineler.length) {
    uyarilar.push({ metin: `${arizaliMakineler.length} makine "Arızalı" durumda`, action: "setModule('atolye-envanter')" });
  }

  // Staj Yerleştirme'de otomatik/elle yerleştirme hiç çalıştırılmamışsa ya
  // da bazı öğrenciler atlanmışsa, işletmesi boş kalan öğrenci kimse fark
  // etmeden duruyor olabilir.
  const isletmesiBosOgrenci = S.students.filter(s => !s.isletme).length;
  if (isletmesiBosOgrenci) {
    uyarilar.push({ metin: `${isletmesiBosOgrenci} staj öğrencisinin işletmesi henüz atanmadı`, action: "setModule('staj-yerlestirme')" });
  }

  const devamsizlikEsikAsan = stajTakipDevamsizlikEsikAsanOgrenciler();
  if (devamsizlikEsikAsan.length) {
    uyarilar.push({ metin: `${devamsizlikEsikAsan.length} staj öğrencisi devamsızlık uyarı eşiğini aştı`, action: "setModule('staj-takip'); activeStajTakipTab='devamsizlik';" });
  }

  // Bakım kartı açıldıktan sonra hiç işlenmeden unutulabiliyor — her
  // makine+tür için en son açılan kartı (eskiler "Dönemi Tamamla" ile
  // kapatılmış arşiv kartlarıdır) kontrol ediyoruz; altı aylık kartlar
  // doğası gereği seyrek işaretlendiği için bu uyarıya dahil edilmiyor.
  const BAKIM_GECIKME_ESIK_GUN = { gunluk: 10, haftalik: 20 };
  const enSonBakimKartlari = {};
  S.bakimKartlari.forEach(k => {
    if (!BAKIM_GECIKME_ESIK_GUN[k.tur]) return;
    const key = k.makineId + "|" + k.tur;
    const kTarih = parseTrTarih(k.olusturmaTarihi);
    const mevcutTarih = enSonBakimKartlari[key] ? parseTrTarih(enSonBakimKartlari[key].olusturmaTarihi) : null;
    if (!enSonBakimKartlari[key] || (kTarih && (!mevcutTarih || kTarih > mevcutTarih))) enSonBakimKartlari[key] = k;
  });
  const bugunGun = new Date(); bugunGun.setHours(0, 0, 0, 0);
  const gecikenBakimKartlari = Object.values(enSonBakimKartlari).filter(k => {
    const isaretliTarihler = Object.values(k.tarihler || {}).map(parseTrTarih).filter(Boolean);
    const enSon = isaretliTarihler.length ? new Date(Math.max(...isaretliTarihler)) : parseTrTarih(k.olusturmaTarihi);
    if (!enSon) return false;
    return Math.round((bugunGun - enSon) / 86400000) > BAKIM_GECIKME_ESIK_GUN[k.tur];
  });
  if (gecikenBakimKartlari.length) {
    uyarilar.push({ metin: `${gecikenBakimKartlari.length} bakım kartı uzun süredir güncellenmedi`, action: "setModule('atolye-envanter')" });
  }

  return uyarilar;
}
function viewAna() {
  const k = S.kurumBilgileri;
  const uyarilar = anaSayfaUyarilari();
  const uyariHtml = uyarilar.length
    ? `<div class="card no-print">
        <h2>Dikkat Gerektirenler</h2>
        ${uyarilar.map(u => `<div class="list-item" style="cursor:pointer;" onclick="${u.action}">${escHtml(u.metin)}</div>`).join("")}
      </div>`
    : `<div class="card no-print"><p class="small">Şu an dikkat gerektiren bir şey görünmüyor.</p></div>`;
  return `
  <div class="hero-card">
    <h2>Makine ve Tasarım Teknolojisi Alanı Yönetim Sistemi</h2>
    <p class="small">${escHtml(k.okulAdi)} · ${escHtml(k.alanAdi)}</p>
  </div>
  ${uyariHtml}`;
}
function openSavedProgramsModal() {
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:520px;">
        ${renderSavedProgramsCard()}
        <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
      </div>
    </div>`;
}

/* ---- Ders Havuzu ---- */
/* Zamanlayıcının sabit 5 kategorisi (ORTAK9/MBO/BMI/SERT/HERDAL) aynı
   kalır (course.dal'ın değer kümesi değişmiyor, zamanlayıcı etkilenmiyor)
   — sadece MBO/BMI gibi gerçek bir dala karşılık gelenlerin GÖRÜNEN adı
   Ayarlar > Dallar'dan (S.dalTanimlari) geliyorsa onunla gösterilir,
   yoksa eski sabit etikete düşer. */
function eskiDalKoduEtiketi(kod) {
  for (const dt of S.dalTanimlari) {
    if (dalTanimindanEskiDalKodu(dt.id) === kod) return dt.ad;
  }
  return DAL_LABELS[kod] || kod;
}
function havuzDalSecenekleri() {
  return ["ORTAK9", "MBO", "BMI", "SERT", "HERDAL"].map(kod => ({ value: kod, label: eskiDalKoduEtiketi(kod) }));
}
/* Sınıf Dal alanı course.dal'ın aksine serbest metin kalmıştı — geçmişte
   tam bu yüzden "BMİ" (noktalı İ) gibi bir yazım hatası gerçekten
   yaşanmış ve kalıcı bir migrasyon (model.js) gerektirmişti. İdari
   Görevler sınıfı (dal:"IDARI") dahil, sınıflarda görülebilen TÜM
   DAL_LABELS kategorilerini kapsar (KOORD hariç — o sadece otomatik
   oluşturulan işletme satırlarında kullanılır, sınıf listesinde hiç
   görünmez). */
function sinifDalSecenekleri() {
  return Object.keys(DAL_LABELS).map(kod => ({ value: kod, label: eskiDalKoduEtiketi(kod) }));
}
function viewHavuz() {
  const rows = S.courses.filter(c => c.id !== KOORD_COURSE_ID).map(c => `
    <tr>
      <td class="no-print"><input type="text" value="${escHtml(c.code)}" style="width:70px;" onchange="updateCourseCode('${c.id}', this.value)"></td>
      <td class="print-only-cell">${escHtml(c.code)}</td>
      <td>${c.name}</td>
      <td>${escHtml(eskiDalKoduEtiketi(c.dal))}</td>
      <td>${c.grade}</td>
      <td>${c.hours}</td>
      <td>${(c.blocks || []).join("+")}</td>
      <td class="no-print"><div class="row" style="margin:0;"><button class="btn" onclick="editCourse('${c.id}')">Düzenle</button><button class="btn danger" onclick="deleteCourse('${c.id}')">Sil</button></div></td>
    </tr>`).join("");
  return `
  <div class="card no-print">
    <h2>Ders Havuzu</h2>
    ${belgeAracCubugu("Ders Havuzu")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Ders Havuzu")}
    <div class="card">
      <table><tr><th>Kod</th><th>Ders Adı</th><th>Dal</th><th>Sınıf</th><th>Haftalık Saat</th><th>Bloklar</th><th class="no-print"></th></tr>${rows}</table>
    </div>
  </div>
  <div class="card no-print">
    <h2>Yeni Ders Ekle</h2>
    <div class="grid3">
      <div><label class="small">Kod</label><input type="text" id="nc-code" style="width:100%"></div>
      <div><label class="small">Ders Adı</label><input type="text" id="nc-name" style="width:100%"></div>
      <div><label class="small">Dal</label>
        <select id="nc-dal" style="width:100%">
          ${havuzDalSecenekleri().map(d => `<option value="${d.value}">${escHtml(d.label)}</option>`).join("")}
        </select>
      </div>
      <div><label class="small">Sınıf Seviyesi</label>
        <select id="nc-grade" style="width:100%"><option>9</option><option>10</option><option selected>11</option><option>12</option></select>
      </div>
      <div><label class="small">Haftalık Saat</label><input type="number" id="nc-hours" value="2" style="width:100%"></div>
      <div><label class="small">Bloklar (örn. 3,3)</label><input type="text" id="nc-blocks" placeholder="örn: 3,3" style="width:100%"></div>
    </div>
    <div class="row" style="max-width:200px"><button class="btn primary" onclick="addCourse()">Ekle</button></div>
  </div>`;
}
function addCourse() {
  const code = document.getElementById("nc-code").value.trim();
  const name = document.getElementById("nc-name").value.trim();
  const dal = document.getElementById("nc-dal").value;
  const grade = parseInt(document.getElementById("nc-grade").value);
  const hours = parseInt(document.getElementById("nc-hours").value) || 1;
  const blocksRaw = document.getElementById("nc-blocks").value.trim();
  const blocks = blocksRaw ? blocksRaw.split(",").map(x => parseInt(x.trim())).filter(x => x > 0) : [hours];
  if (!name) { alert("Ders adı girin."); return; }
  S.courses.push({ id: uid("c"), code: code || name.slice(0, 3).toUpperCase(), name, dal, grade, hours, blocks });
  save(); renderMain();
}
function updateCourseCode(id, value) {
  const c = courseById(id);
  if (!c) return;
  c.code = value.trim();
  save();
}
function deleteCourse(id) {
  if (!confirm("Bu dersi ders havuzundan silmek istiyor musunuz? (Sınıflara yapılmış atamalar ve bu derse ait, programa zaten dağıtılmış saatler de kaldırılır)")) return;
  S.courses = S.courses.filter(c => c.id !== id);
  S.classes.forEach(cl => { cl.assignments = cl.assignments.filter(a => a.courseId !== id); });
  Object.keys(S.schedule).forEach(k => { if (S.schedule[k].courseId === id) delete S.schedule[k]; });
  save(); renderMain();
}
function editCourse(id) {
  const c = courseById(id);
  if (!c) return;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:420px;">
        <h3>Dersi Düzenle</h3>
        <label class="small">Kod</label><input type="text" id="ec-code" value="${escHtml(c.code)}" style="width:100%">
        <label class="small">Ders Adı</label><input type="text" id="ec-name" value="${escHtml(c.name)}" style="width:100%">
        <label class="small">Dal</label>
        <select id="ec-dal" style="width:100%">
          ${havuzDalSecenekleri().map(d => `<option value="${d.value}" ${c.dal === d.value ? 'selected' : ''}>${escHtml(d.label)}</option>`).join("")}
        </select>
        <label class="small">Sınıf Seviyesi</label>
        <select id="ec-grade" style="width:100%">${[9,10,11,12].map(g => `<option ${c.grade === g ? 'selected' : ''}>${g}</option>`).join("")}</select>
        <label class="small">Haftalık Saat</label><input type="number" id="ec-hours" value="${c.hours}" style="width:100%">
        <label class="small">Bloklar (örn. 3,3)</label><input type="text" id="ec-blocks" value="${(c.blocks || []).join(",")}" style="width:100%">
        <div class="row">
          <button class="btn primary" onclick="saveCourseEdit('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveCourseEdit(id) {
  const c = courseById(id);
  if (!c) return;
  const name = document.getElementById("ec-name").value.trim();
  if (!name) { alert("Ders adı girin."); return; }
  c.code = document.getElementById("ec-code").value.trim() || name.slice(0, 3).toUpperCase();
  c.name = name;
  c.dal = document.getElementById("ec-dal").value;
  c.grade = parseInt(document.getElementById("ec-grade").value);
  c.hours = parseInt(document.getElementById("ec-hours").value) || 1;
  const blocksRaw = document.getElementById("ec-blocks").value.trim();
  c.blocks = blocksRaw ? blocksRaw.split(",").map(x => parseInt(x.trim())).filter(x => x > 0) : [c.hours];
  save(); closeModal(); renderMain();
}

/* ---- Öğretmenler ---- */
function teacherTitleLabel(teacherId) {
  const idari = classById("cl-idari");
  if (!idari) return "Öğretmen";
  const a = idari.assignments.find(x => (x.eligibleTeacherIds || []).includes(teacherId));
  if (!a) return "Öğretmen";
  const course = courseById(a.courseId);
  if (!course) return "Öğretmen";
  if (course.id === "pbo-10") return "Alan Şefi";
  if (course.id === "pbo-6") return "Atölye Şefi";
  return "Öğretmen";
}
function viewOgretmen() {
  const rows = S.teachers.map(t => {
    const hrs = teacherTotalHours(t.id);
    const dersSaat = hrs - teacherCoordHours(t.id);
    const target = (typeof t.hoursTarget === "number") ? t.hoursTarget : "";
    const mode = t.hoursMode || "min";
    const modeLabel = mode === 'exact' ? 'Tam bu kadar (sabit)' : 'En az (asgari)';
    return `<tr>
      <td>${t.name}
        ${t.unvan ? `<div style="margin-top:4px;"><span class="pill info">${escHtml(t.unvan)}</span></div>` : ''}
      </td>
      <td>${dersSaat}</td>
      <td class="no-print"><input type="number" min="0" placeholder="—" value="${target}" style="width:70px" onchange="setTeacherHoursTarget('${t.id}',this.value)"></td>
      <td class="print-only-cell">${target !== "" ? target : "—"}</td>
      <td class="no-print"><select onchange="setTeacherHoursMode('${t.id}',this.value)">
            <option value="min" ${mode === 'min' ? 'selected' : ''}>En az (asgari)</option>
            <option value="exact" ${mode === 'exact' ? 'selected' : ''}>Tam bu kadar (sabit)</option>
          </select></td>
      <td class="print-only-cell">${modeLabel}</td>
      <td class="no-print"><input type="number" min="0" placeholder="sınırsız" title="Otomatik dağıtımın bu öğretmene (koordinatörlük hariç) en fazla kaç ders saati verebileceği — boş bırakılırsa sınır yok" value="${typeof t.hoursMax === 'number' ? t.hoursMax : ''}" style="width:70px" onchange="setTeacherHoursMax('${t.id}',this.value)"></td>
      <td class="print-only-cell">${typeof t.hoursMax === 'number' ? t.hoursMax : '—'}</td>
      <td class="no-print"><input type="text" placeholder="örn. Alan Şefi" value="${escHtml(t.unvan || '')}" style="width:100%" onchange="setTeacherUnvan('${t.id}',this.value)"></td>
      <td class="print-only-cell">${escHtml(t.unvan || '—')}</td>
      <td class="no-print"><div class="row" style="margin:0;"><button class="btn" onclick="editTeacher('${t.id}')">Düzenle</button><button class="btn danger" onclick="deleteTeacher('${t.id}')">Sil</button></div></td>
    </tr>`;
  }).join("");

  return `
  <div class="card no-print">
    <div class="row" style="max-width:400px">
      <input type="text" id="new-teacher" placeholder="Yeni öğretmen adı">
      <button class="btn primary" onclick="addTeacher()">Ekle</button>
    </div>
    ${belgeAracCubugu("Öğretmenler")}
  </div>
  <div class="print-area">
    ${belgeYazdirmaBasligi("Öğretmenler")}
    <div class="card">
      <p class="small no-print">"Ünvan" sütunu Yıllık Plan'ın imza bloğunda kullanılır (ör. Alan Şefi, Atölye Şefi, Laboratuvar Şefi) — istediğiniz zaman değiştirebilirsiniz.</p>
      <table><tr><th>Ad Soyad</th><th>Ders Saati</th><th>Saat Hedefi</th><th>Tür</th><th title="Dağıtım algoritmasının uygulayacağı azami ders saati">Azami Saat</th><th>Ünvan (İmza)</th><th class="no-print"></th></tr>${rows}</table>
    </div>
  </div>`;
}
function setTeacherUnvan(teacherId, value) {
  const t = teacherById(teacherId);
  t.unvan = value.trim();
  save(); renderMain();
}
function setActiveOffTeacher(id) { activeOffTeacherId = id; selectedTeacherCells.clear(); renderMain(); }
function setTeacherHoursTarget(teacherId, value) {
  const t = teacherById(teacherId);
  if (value === "") { t.hoursTarget = null; }
  else { t.hoursTarget = Math.max(0, parseInt(value) || 0); }
  save(); renderMain();
}
function setTeacherHoursMode(teacherId, mode) {
  const t = teacherById(teacherId);
  t.hoursMode = mode;
  save(); renderMain();
}
function setTeacherHoursMax(teacherId, value) {
  const t = teacherById(teacherId);
  t.hoursMax = value === "" ? null : Math.max(0, parseInt(value) || 0);
  save(); renderMain();
}
function setTeacherTimeOff(teacherId, day, value) {
  const t = teacherById(teacherId);
  if (!t.timeOff) t.timeOff = {};
  t.timeOff[day] = value;
  save(); renderMain();
}

function findTeacherCell(teacherId, day, hour) {
  for (const key in S.schedule) {
    const cell = S.schedule[key];
    if (cell.day === day && cell.hour === hour && cell.teacherIds.includes(teacherId)) return cell;
  }
  return null;
}

function openOffCellModal(teacherId, day, hour) {
  const t = teacherById(teacherId);
  const cell = findTeacherCell(teacherId, day, hour);
  const dayOff = isTeacherOffAt(teacherId, day, hour);
  const hourBlocked = S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)];
  const root = document.getElementById("modal-root");

  if (cell && cell.courseId === KOORD_COURSE_ID) {
    root.innerHTML = `
      <div class="modal-bg" onclick="if(event.target===this) closeModal()">
        <div class="modal">
          <h3>${t.name} · ${DAYS[day]} · ${hour + 1}. saat</h3>
          <p class="small">Bu gün <b>Koordinatörlük</b> günü (${cell.isletme || 'işletme belirlenmedi'}). Değiştirmek veya kaldırmak için <b>Programlar</b> ekranındaki öğretmen tablosunu kullanın.</p>
          <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
        </div>
      </div>`;
    return;
  }
  if (cell) {
    const course = courseById(cell.courseId);
    const cls = classById(cell.classId);
    root.innerHTML = `
      <div class="modal-bg" onclick="if(event.target===this) closeModal()">
        <div class="modal">
          <h3>${t.name} · ${DAYS[day]} · ${hour + 1}. saat</h3>
          <p class="small">Bu saatte <b>${course ? course.name : '?'}</b> dersi var (${cls ? cls.name : '?'}). İzin işaretlemek için önce Programlar ekranından bu dersi kaldırın.</p>
          <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
        </div>
      </div>`;
    return;
  }
  if (dayOff) {
    root.innerHTML = `
      <div class="modal-bg" onclick="if(event.target===this) closeModal()">
        <div class="modal">
          <h3>${t.name} · ${DAYS[day]} · ${hour + 1}. saat</h3>
          <p class="small">Bu saat, gün bazlı izin ayarı (Sabah/Öğleden sonra/Tüm gün) nedeniyle kapalı. Değiştirmek için soldaki gün butonlarını kullanın.</p>
          <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
        </div>
      </div>`;
    return;
  }
  if (hourBlocked) {
    root.innerHTML = `
      <div class="modal-bg" onclick="if(event.target===this) closeModal()">
        <div class="modal">
          <h3>${t.name} · ${DAYS[day]} · ${hour + 1}. saat</h3>
          <p class="small">Bu saat şu anda <b>izinli</b> olarak işaretli.</p>
          <div class="row"><button class="btn primary" onclick="teacherUnblockSlot('${teacherId}',${day},${hour})">Müsait Yap</button></div>
          <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
        </div>
      </div>`;
    return;
  }
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal">
        <h3>${t.name} · ${DAYS[day]} · ${hour + 1}. saat</h3>
        <p class="small">Bu saat şu anda müsait.</p>
        <div class="row"><button class="btn primary" onclick="teacherBlockSlot('${teacherId}',${day},${hour})">İzinli Yap</button></div>
        <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
      </div>
    </div>`;
}

function openOffBulkModal(teacherId) {
  const t = teacherById(teacherId);
  const cells = selectedDayHours();
  const available = cells.filter(({ day, hour }) => !findTeacherCell(teacherId, day, hour) && !isTeacherOffAt(teacherId, day, hour) && !S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)]);
  const hourOff = cells.filter(({ day, hour }) => !!S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)]);
  const filled = cells.filter(({ day, hour }) => !!findTeacherCell(teacherId, day, hour));
  const dayOff = cells.filter(({ day, hour }) => isTeacherOffAt(teacherId, day, hour) && !S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)]);
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal">
        <h3>${t.name} · ${cells.length} saat seçili</h3>
        <p class="small">Müsait: ${available.length} · İzinli (saat bazlı): ${hourOff.length} · İzinli (gün bazlı): ${dayOff.length} · Ders var: ${filled.length}</p>
        ${available.length > 0 ? `<div class="row"><button class="btn primary" onclick="bulkBlockEmpty('${teacherId}'); closeModal();">Seçilenleri İzinli Yap (${available.length})</button></div>` : ``}
        ${hourOff.length > 0 ? `<div class="row"><button class="btn" onclick="bulkUnblock('${teacherId}'); closeModal();">Seçilenleri Müsait Yap (${hourOff.length})</button></div>` : ``}
        <div class="row"><button class="btn" onclick="closeModal()">Kapat (seçim kalsın)</button></div>
      </div>
    </div>`;
}
function addTeacher() {
  const name = document.getElementById("new-teacher").value.trim();
  if (!name) return;
  S.teachers.push({ id: uid("t"), name, timeOff: {} });
  save(); renderMain();
}
function editTeacher(id) {
  const t = S.teachers.find(x => x.id === id);
  if (!t) return;
  const root = document.getElementById("modal-root");
  // Kullanıcı isteği: belirli öğretmen çiftleri aynı derse (takıma) birlikte
  // atanmasın — ör. "beni Şerif Yetim ve Arzu Kırıcı ile aynı derse denk
  // getirme". Tek yönlü saklanıyor (t.kacinilacakOgretmenler) ama
  // scheduler.js'teki kontrol HER İKİ yönü de kontrol ediyor (A, B'yi
  // kaçınılacaklar listesine koymuşsa, B'nin listesinde A olmasa da ikisi
  // birbiriyle uyumsuz sayılır) — kullanıcı sadece KENDİ kartından tek
  // taraflı işaretleyebilsin diye.
  const digerOgretmenler = S.teachers.filter(x => x.id !== id);
  const kacinilacaklar = t.kacinilacakOgretmenler || [];
  const kacinmaChecks = digerOgretmenler.length ? digerOgretmenler.map(o => `
    <label style="display:block;margin:3px 0;font-size:12.5px;">
      <input type="checkbox" ${kacinilacaklar.includes(o.id) ? 'checked' : ''} onchange="toggleIncompatibleTeacher('${id}','${o.id}')"> ${escHtml(o.name)}
    </label>`).join("") : `<p class="small">Başka öğretmen yok.</p>`;
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:360px;">
        <h3>Öğretmeni Düzenle</h3>
        <label class="small">Ad Soyad</label><input type="text" id="et-name" value="${escHtml(t.name)}" style="width:100%">
        <label class="small" style="margin-top:10px;display:block;">Ünvan (İmza)</label>
        <textarea id="et-unvan" placeholder="örn. Alan Şefi" style="width:100%;min-height:54px;resize:vertical;">${escHtml(t.unvan || '')}</textarea>
        <p class="small" style="margin-top:2px;">Yıllık Plan'ın imza bloğunda bu metin kullanılır — serbestçe yazıp düzenleyebilirsiniz.</p>
        <div class="row">
          <button class="btn primary" onclick="saveTeacherEdit('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
        <details style="margin-top:14px;" ${kacinilacaklar.length ? 'open' : ''}>
          <summary class="small" style="cursor:pointer;color:var(--ink-soft);">Birlikte aynı derse (takıma) girilmeyecek öğretmenler ${kacinilacaklar.length ? `<span class="pill warn">${kacinilacaklar.length}</span>` : ''}</summary>
          <p class="small" style="margin-top:6px;">İşaretlenen öğretmenlerle bu öğretmen, "Programı Yenile" sırasında ASLA aynı dersin takımına birlikte atanmaz (ör. 2 öğretmen gerektiren bir ders).</p>
          <div style="margin-top:4px;">${kacinmaChecks}</div>
        </details>
      </div>
    </div>`;
}
function toggleIncompatibleTeacher(teacherId, otherId) {
  const t = S.teachers.find(x => x.id === teacherId);
  if (!t) return;
  if (!Array.isArray(t.kacinilacakOgretmenler)) t.kacinilacakOgretmenler = [];
  const idx = t.kacinilacakOgretmenler.indexOf(otherId);
  if (idx === -1) t.kacinilacakOgretmenler.push(otherId);
  else t.kacinilacakOgretmenler.splice(idx, 1);
  save(); editTeacher(teacherId);
}
function saveTeacherEdit(id) {
  const t = S.teachers.find(x => x.id === id);
  if (!t) return;
  const name = document.getElementById("et-name").value.trim();
  if (!name) { alert("Ad soyad girin."); return; }
  const unvanEl = document.getElementById("et-unvan");
  if (unvanEl) t.unvan = unvanEl.value.trim();
  const eskiAd = t.name;
  t.name = name;
  // Makine Envanteri'ndeki "Sorumlu Personel" alanı öğretmen id'si değil,
  // isim metni tutuyor (ogretmenSecenekleriHtml) — isim değişince bu
  // kayıtlar güncellenmezse artık var olmayan bir isme işaret eder.
  if (eskiAd !== name) {
    S.envanter.makineler.forEach(m => { if (m.sorumluPersonel === eskiAd) m.sorumluPersonel = name; });
  }
  save(); closeModal(); renderMain();
}
function deleteTeacher(id) {
  if (!confirm("Bu öğretmeni silmek istiyor musunuz?")) return;
  const t = teacherById(id);
  // Bu öğretmen bazı derslerde TEK yetkili öğretmen olarak kilitlenmişse,
  // silme sonrası o dersin öğretmen havuzu sessizce boşalır ve kullanıcı
  // "Programı Dağıt" yapınca nedenini asla anlamaz — önceden tespit edip
  // açıkça bildiriyoruz.
  const etkilenenDersler = [];
  S.classes.forEach(cl => cl.assignments.forEach(a => {
    if ((a.eligibleTeacherIds || []).length === 1 && a.eligibleTeacherIds[0] === id) {
      const course = courseById(a.courseId);
      etkilenenDersler.push(cl.name + " — " + (course ? course.name : "?"));
    }
  }));
  // Makine Envanteri'ndeki "Sorumlu Personel" alanı (isim metni) bu
  // öğretmenin silindiğinden haberdar olmaz — artık var olmayan birine
  // ait görünse de kimse fark etmez. Silmeden önce tespit edip bildiriyoruz.
  const etkilenenMakineler = t ? S.envanter.makineler.filter(m => m.sorumluPersonel === t.name).map(m => m.ad) : [];
  S.teachers = S.teachers.filter(x => x.id !== id);
  S.teachers.forEach(x => { if (Array.isArray(x.kacinilacakOgretmenler)) x.kacinilacakOgretmenler = x.kacinilacakOgretmenler.filter(y => y !== id); });
  S.classes.forEach(cl => cl.assignments.forEach(a => { if (a.eligibleTeacherIds) a.eligibleTeacherIds = a.eligibleTeacherIds.filter(x => x !== id); }));
  Object.keys(S.schedule).forEach(k => { S.schedule[k].teacherIds = S.schedule[k].teacherIds.filter(x => x !== id); });
  save(); renderMain();
  if (etkilenenDersler.length) {
    alert(`"${t ? t.name : 'Öğretmen'}" silindi.\n\nŞu ders(ler) bu öğretmene özel kilitliydi, artık hiçbir öğretmene atanmamış durumda — Sınıflar ve Ders Atama'dan yeniden öğretmen seçmeniz gerekiyor, yoksa dağıtımda bu dersler atlanır:\n\n` + etkilenenDersler.join("\n"));
  }
  if (etkilenenMakineler.length) {
    alert(`"${t ? t.name : 'Öğretmen'}" silindi.\n\nŞu makine(ler)de "Sorumlu Personel" olarak bu öğretmen yazılıydı, artık var olmayan bir isme işaret ediyor — Atölye/Envanter'den yeni bir sorumlu seçmeniz gerekiyor:\n\n` + etkilenenMakineler.join("\n"));
  }
}

/* ---- Sınıflar ve Ders Atama ---- */
// Kullanıcı bulgusu (2026 Aralık): Norm Kadro ekranında (viewNormKadro,
// aynı sayfada BİRDEN FAZLA sınıf aynı anda listeleniyor) "Ders Havuzundan
// Ekle" butonu çoğu sınıf için hiçbir şey yapmıyormuş gibi görünüyordu.
// Sebep: groupId her zaman sabit "sinif-ders-havuzu" idi — aynı sayfada
// aynı id'li ("tabdd-sinif-ders-havuzu") birden fazla <div> oluşuyor
// (geçersiz, tekrarlı HTML id), toggleTabDropdown()'daki
// document.getElementById() ise HER ZAMAN belgedeki İLK eşleşmeyi
// döndürüyor — yani hangi sınıfın butonuna tıklanırsa tıklansın, sadece
// sayfadaki İLK sınıfın (genelde görünür alanın dışında kalan) menüsü
// açılıp kapanıyordu, diğer sınıflarda hiçbir şey olmuyormuş gibi
// görünüyordu. Bu buton Sınıflar ve Ders Atama'da (viewSinif) tek
// seferde SADECE bir sınıf gösterildiği için hiç fark edilmemişti.
// Düzeltme: groupId artık clsId'yi içeriyor, her sınıfın kendi benzersiz
// dropdown'u oluyor. NOT: bu buton gereksiz/kopya bir ekleme yolu DEĞİL —
// addAssignment() AYNI fonksiyon, cls.assignments AYNI veri; Ders
// Atama'da zaten atanmış dersler buraya otomatik yansıyor (dersRows
// cls.assignments'tan türüyor), bu buton SADECE henüz atanmamış bir
// dersi Norm Kadro'dan ayrılmadan eklemek için ikinci bir erişim noktası.
function sinifDersHavuzuDropdown(clsId, available) {
  const groupId = "sinif-ders-havuzu-" + clsId;
  const items = available.map(c => `
    <div class="tab-dropdown-item" onclick="addAssignment('${jsq(clsId)}','${jsq(c.id)}'); toggleTabDropdown('${jsq(groupId)}');">${escHtml(c.name)} <span class="small">(${c.hours} sa)</span></div>`).join("")
    || `<div class="tab-dropdown-item small">Eklenebilecek başka ders yok.</div>`;
  return `<div class="tab-dropdown no-print">
    <button class="btn primary" onclick="toggleTabDropdown('${jsq(groupId)}')">▴ Ders Havuzundan Ekle</button>
    <div id="${jsq('tabdd-' + groupId)}" class="tab-dropdown-menu" style="top:auto;bottom:calc(100% + 4px);">${items}</div>
  </div>`;
}
// İdari Görevler'de normal "Ders Havuzundan Ekle" (ekip halinde tek bloğu
// paylaşan öğretmen mantığı) yerine BUNU kullanıyoruz: seçtiğin her
// öğretmen, dersin toplam saatini PAYLAŞMAZ — her biri kendi ayrı, TAM
// (6 saatlik) Planlama Bakım Onarım (Atölye Şefi) bloğunu alır.
function idariOgretmenEkleWidget(clsId) {
  const cls = classById(clsId);
  if (!cls) return "";
  const mevcutOgretmenIds = new Set();
  cls.assignments.forEach(a => { if (a.courseId === "pbo-6") (a.eligibleTeacherIds || []).forEach(id => mevcutOgretmenIds.add(id)); });
  const secilebilecekler = S.teachers.filter(t => !mevcutOgretmenIds.has(t.id));
  const items = secilebilecekler.map(t => `
    <div class="tab-dropdown-item" onclick="idariOgretmenEkle('${jsq(clsId)}','${jsq(t.id)}'); toggleTabDropdown('idari-ogretmen-ekle');">${escHtml(t.name)}</div>`).join("")
    || `<div class="tab-dropdown-item small">Eklenebilecek başka öğretmen yok.</div>`;
  return `<div class="tab-dropdown no-print">
    <button class="btn primary" onclick="toggleTabDropdown('idari-ogretmen-ekle')">▴ Öğretmen Ekle (Planlama Bakım Onarım — Atölye Şefi, 6 saat, kendine ayrı)</button>
    <div id="tabdd-idari-ogretmen-ekle" class="tab-dropdown-menu" style="top:auto;bottom:calc(100% + 4px);">${items}</div>
  </div>`;
}
function idariOgretmenEkle(clsId, teacherId) {
  const cls = classById(clsId);
  if (!cls) return;
  cls.assignments.push({ id: uid("a"), courseId: "pbo-6", eligibleTeacherIds: [teacherId], teacherCount: 1, roomIds: [] });
  save(); renderMain();
}
/* Sınıflar ve Ders Atama listesini de Aktif Dal süzgecine göre daraltır —
   zamanlayıcının kendi c.dal/DAL_LABELS kategorisine ve dağıtım mantığına
   dokunmadan, sadece bu listede gösterilen sınıfları filtreler. İdari
   Görevler satırı (şube harfi ayrıştırılamaz) her zaman gösterilir. */
function sinifListesiDalaGore() {
  const liste = S.classes.filter(c => !c.id.startsWith("isletme-"));
  if (dalFiltresi === "ALL") return liste;
  return liste.filter(c => {
    if (DAL_OZEL_KATEGORILER.includes(c.dal)) return true;
    const dal = dalTanimiForSinifAdi(c.name);
    return !dal || dal.id === dalFiltresi;
  });
}
function viewSinif() {
  const gorunenSiniflar = sinifListesiDalaGore();
  if (!gorunenSiniflar.some(c => c.id === activeClassId)) activeClassId = gorunenSiniflar[0] ? gorunenSiniflar[0].id : null;
  const listHtml = gorunenSiniflar.map(c => `
    <div class="list-item ${c.id === activeClassId ? 'active' : ''}" onclick="setActiveClass('${c.id}')">
      <span>${c.name} <span class="small">(${escHtml(eskiDalKoduEtiketi(c.dal))})</span> ${c.excludeFromDistribution ? '<span class="pill warn">Dahil değil</span>' : ''}</span>
      <span style="display:flex;gap:8px;flex-shrink:0;margin-left:6px;">
        <span onclick="event.stopPropagation(); editClass('${c.id}');" style="cursor:pointer;" title="Sınıfı düzenle">✎</span>
        <span onclick="event.stopPropagation(); deleteClass('${c.id}');" style="cursor:pointer;" title="Sınıfı sil">✕</span>
      </span>
    </div>`).join("");

  const cls = classById(activeClassId);
  let detail = `<p class="small">Soldan bir sınıf seçin.</p>`;
  if (cls) {
    const available = S.courses.filter(c => c.id !== KOORD_COURSE_ID && !cls.assignments.some(a => a.courseId === c.id));
    const dersHavuzuDropdown = cls.id === "cl-idari" ? idariOgretmenEkleWidget(cls.id) : sinifDersHavuzuDropdown(cls.id, available);

    const assignedRows = cls.assignments.map(a => {
      const course = courseById(a.courseId);
      if (!course) return "";
      const allTeacherIds = S.teachers.map(t => t.id);
      const isRestricted = (a.eligibleTeacherIds || []).length < allTeacherIds.length;
      const teacherChecks = S.teachers.map(t => `
        <label style="margin-right:10px;font-size:12px;">
          <input type="checkbox" ${(a.eligibleTeacherIds || []).includes(t.id) ? 'checked' : ''} onchange="toggleEligibleTeacher('${cls.id}','${a.id}','${t.id}')"> ${t.name}
        </label>`).join("");
      const locked = isAssignmentLocked(cls.id, a.id);
      const placement = assignmentPlacementSummary(cls.id, a.id);
      const seciliOdalar = S.rooms.filter(r => (a.roomIds || []).includes(r.id));
      const odaChecks = S.rooms.map(r => `
        <label style="margin-right:10px;font-size:12px;">
          <input type="checkbox" ${(a.roomIds || []).includes(r.id) ? 'checked' : ''} onchange="toggleAssignmentRoom('${cls.id}','${a.id}','${r.id}')"> ${escHtml(r.name)}
        </label>`).join("");
      const odaBlogu = S.rooms.length === 0
        ? `<summary class="small" style="color:var(--ink-soft);">Mekan/Atölye (henüz tanımlı laboratuvar/atölye yok — Ayarlar'dan ekleyebilirsiniz)</summary>`
        : `<summary class="small" style="cursor:pointer;color:var(--ink-soft);">Mekan/Atölye (opsiyonel — seçerseniz aynı saatte aynı mekanı kullanan başka bir ders olup olmadığı kontrol edilir) ${seciliOdalar.length ? `<span class="pill info">${escHtml(seciliOdalar.map(r => r.name).join(", "))}</span>` : ''}</summary>
           <div style="margin-top:6px;">${odaChecks}</div>`;
      return `
        <div class="card" style="padding:10px 14px;margin-bottom:8px;${locked ? 'border-color:var(--teal);background:var(--teal-card-bg);' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <span><strong>${course.name}</strong> <span class="small">— ${course.hours} saat/hafta · bloklar: ${(course.blocks || []).join("+")}</span></span>
            <div style="display:flex;align-items:center;gap:8px;">
              ${course.name === "Rehberlik"
                ? `<span class="pill info" title="Rehberlik sonradan elle eklenen, tek öğretmenli ayrı bir görev — Norm Kadro formülüne göre ölçeklenmez">Öğretmen: 1 (sabit)</span>`
                : `<label class="small">Öğretmen sayısı:</label>
              <input type="number" min="${otomatikOgretmenSayisi(cls) || 1}" max="6" value="${a.teacherCount || 1}" style="width:60px" onchange="setAssignmentTeacherCount('${cls.id}','${a.id}',this.value)" ${locked ? 'disabled' : ''} title="Norm Kadro formülüne göre en az ${otomatikOgretmenSayisi(cls) || 1} — Sınıf Mevcudu arttıkça bu da otomatik yükselir. Daha fazla öğretmene (ör. iş yükünü dengelemek için) ihtiyacınız varsa buradan arttırabilirsiniz, ama formülün altına inemezsiniz.">`}
              <button class="btn danger" onclick="removeAssignment('${cls.id}','${a.id}')">Kaldır</button>
            </div>
          </div>
          <div class="small" style="margin-top:6px;">
            <b>Yerleşim:</b> ${placement}
            ${locked
              ? `<span class="pill ok">Kilitli</span> <button class="btn" style="padding:3px 8px;font-size:11px;" onclick="unlockAssignment('${cls.id}','${a.id}')">Kilidi Kaldır</button>`
              : `<button class="btn" style="padding:3px 8px;font-size:11px;" onclick="lockAssignment('${cls.id}','${a.id}')" ${placement === 'Henüz dağıtılmadı' ? 'disabled' : ''}>Bu dersi burada kilitle</button>`}
          </div>
          <details style="margin-top:8px;" ${isRestricted ? 'open' : ''}>
            <summary class="small" style="cursor:pointer;color:var(--ink-soft);">Bu derse özel öğretmen kilitle (opsiyonel — açmazsanız herkes girebilir) ${isRestricted ? '<span class="pill info">Kısıtlı</span>' : ''}</summary>
            <div style="margin-top:6px;">
              <button class="btn" style="padding:4px 9px;font-size:11.5px;" onclick="setAllEligible('${cls.id}','${a.id}',true)">Herkese Aç</button>
              <button class="btn" style="padding:4px 9px;font-size:11.5px;" onclick="setAllEligible('${cls.id}','${a.id}',false)">Hepsini Kaldır (tek tek seç)</button>
              <div style="margin-top:6px;">${teacherChecks}</div>
            </div>
          </details>
          <details style="margin-top:6px;" ${seciliOdalar.length ? 'open' : ''}>
            ${odaBlogu}
          </details>
        </div>`;
    }).join("");

    const totalHours = cls.assignments.reduce((s, a) => { const c = courseById(a.courseId); return s + (c ? c.hours : 0); }, 0);
    const dagitilmis = Object.values(S.schedule).filter(x => x.classId === cls.id).length;
    const schoolDays = cls.schoolDays || [0, 1, 2, 3, 4];
    const dayChecks = DAYS.map((d, i) => `
      <label style="margin-right:10px;font-size:12.5px;">
        <input type="checkbox" ${schoolDays.includes(i) ? 'checked' : ''} onchange="toggleSchoolDay('${cls.id}',${i})"> ${d}
      </label>`).join("");
    const isIdari = cls.id === "cl-idari";
    const kapaliSaatSatirlari = (() => {
      let html = "";
      for (let h = 0; h < S.hoursPerDay; h++) {
        html += `<tr><td class="small" style="text-align:center;">${h + 1}</td>`;
        DAYS.forEach((d, day) => {
          const dolu = Object.values(S.schedule).some(c => c.classId === cls.id && c.day === day && c.hour === h);
          const kapali = !!S.blockedSlots[blockKey(cls.id, day, h)];
          html += `<td style="text-align:center;"><input type="checkbox" ${kapali ? 'checked' : ''} ${dolu && !kapali ? 'disabled title="Bu saatte zaten ders var"' : ''} onchange="sinifKapaliSaatToggle('${cls.id}',${day},${h},this.checked)"></td>`;
        });
        html += "</tr>";
      }
      return html;
    })();

    detail = `
      <div style="display:flex;gap:16px;margin-bottom:14px;align-items:center;flex-wrap:wrap;">
        <span class="pill info">Toplam: ${totalHours} sa</span>
        <span class="pill ${dagitilmis === totalHours && totalHours > 0 ? 'ok' : 'warn'}">Dağıtılmış: ${dagitilmis} sa</span>
        ${isIdari ? '' : (() => {
          const ogrenciSayisi = sinifOgrenciSayisi(cls.id);
          const grup = otomatikOgretmenSayisi(cls);
          return `
        <label class="small" style="display:flex;align-items:center;gap:5px;">
          Sınıf Mevcudu:
          <input type="number" min="0" value="${ogrenciSayisi !== undefined ? ogrenciSayisi : ''}" style="width:56px" onchange="setNormKadroOgrenciSayisi('${cls.id}',this.value)">
          <button class="btn" style="padding:2px 6px;font-size:10px;" onclick="normKadroOgrenciSayisiniListedenDoldur('${cls.id}','${jsq(cls.name)}')" title="Öğrenci Listesi modülündeki güncel sayıyla doldur">↺</button>
        </label>
        <span class="pill ${grup === null ? 'warn' : 'info'}" title="Norm Kadro'daki resmi formülle aynı: bu sınıfın derslerine kaç öğretmen birden girecek, mevcuda göre otomatik hesaplanır">
          ${grup === null ? 'Öğretmen sayısı: mevcut girilince otomatik hesaplanır' : `Öğretmen sayısı (otomatik): ${grup}`}
        </span>`;
        })()}
        <label class="small" style="display:flex;align-items:center;gap:5px;">
          <input type="checkbox" ${cls.excludeFromDistribution ? 'checked' : ''} onchange="toggleClassExclude('${cls.id}')">
          Bu sınıfı programa dahil etme (Programı Yenile bu sınıfa dokunmasın, olduğu gibi kalsın)
        </label>
      </div>
      ${cls.grade === 12 ? `
      <div class="card" style="background:var(--teal-card-bg);border-color:var(--teal);padding:12px 14px;margin-bottom:16px;">
        <strong style="color:var(--teal-ink);">Bu sınıf okula hangi gün(ler) geliyor?</strong>
        <p class="small">İşletmede mesleki eğitime giden (staj) sınıflar için sadece okula geldikleri günler işaretlenmeli — dağıtım motoru derslerini sadece bu günlere yerleştirir. Okula her gün gelen sınıflar için hepsini işaretli bırakın.</p>
        <div>${dayChecks}</div>
      </div>` : ``}
      ${isIdari ? '' : `
      <details class="card" style="margin-bottom:16px;">
        <summary style="cursor:pointer;font-weight:600;">Kapalı Saatler (tören, gezi, ortak etkinlik — bu sınıfı o saatlerde programdan hariç tut)</summary>
        <p class="small" style="margin-top:8px;">İşaretlediğiniz saatlere dağıtım motoru ("Programı Dağıt/Yenile") hiçbir ders yerleştirmez. Zaten ders olan bir saat önce o dersi kaldırmadan kapatılamaz.</p>
        <div style="overflow-x:auto;"><table style="font-size:11px;"><thead><tr><th></th>${DAYS.map(d => `<th>${d}</th>`).join("")}</tr></thead><tbody>${kapaliSaatSatirlari}</tbody></table></div>
      </details>`}
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <h2 style="margin:0;">${cls.name} — Atanmış Dersler</h2>
        ${cls.assignments.length && cls.id !== "cl-idari" ? `<button class="btn" onclick="resetAllEligibleForClass('${cls.id}')" title="Bu sınıftaki TÜM derslerin öğretmen kısıtlamasını kaldırıp herkese açar">Tüm Öğretmen Kısıtlarını Kaldır (${cls.name})</button>` : ''}
      </div>
      ${assignedRows || '<p class="small">Henüz ders atanmadı.</p>'}
      ${dersHavuzuDropdown ? `<div style="margin-top:20px;">${dersHavuzuDropdown}</div>` : ``}
    `;
  }

  return `
  <div class="two-col no-print">
    <div class="card">
      <h2>Sınıflar</h2>
      ${listHtml}
      <div class="row">
        <input type="text" id="new-class-name" placeholder="Sınıf adı (örn. 10-A)" style="width:100%">
      </div>
      <div class="row">
        <select id="new-class-dal" style="width:100%">
          <option value="">— Dal / Bölüm seçin —</option>
          ${sinifDalSecenekleri().map(d => `<option value="${d.value}">${escHtml(d.label)}</option>`).join("")}
        </select>
      </div>
      <div class="row"><button class="btn primary" onclick="addClass()">Sınıf Ekle</button></div>
    </div>
    <div class="card">${detail}</div>
  </div>`;
}
function setActiveClass(id) { activeClassId = id; renderMain(); }
function toggleClassExclude(classId) {
  const cls = classById(classId);
  cls.excludeFromDistribution = !cls.excludeFromDistribution;
  save(); renderMain();
}
function lockAssignment(classId, assignmentId) {
  Object.values(S.schedule).forEach(cell => {
    if (cell.classId === classId && cell.assignmentId === assignmentId) cell.locked = true;
  });
  save(); renderMain();
}
function unlockAssignment(classId, assignmentId) {
  Object.values(S.schedule).forEach(cell => {
    if (cell.classId === classId && cell.assignmentId === assignmentId) cell.locked = false;
  });
  save(); renderMain();
}
function isAssignmentLocked(classId, assignmentId) {
  const cells = Object.values(S.schedule).filter(c => c.classId === classId && c.assignmentId === assignmentId);
  return cells.length > 0 && cells.every(c => c.locked);
}
function assignmentPlacementSummary(classId, assignmentId) {
  const cells = Object.values(S.schedule).filter(c => c.classId === classId && c.assignmentId === assignmentId);
  if (cells.length === 0) return "Henüz dağıtılmadı";
  const byDay = {};
  cells.forEach(c => { if (!byDay[c.day]) byDay[c.day] = []; byDay[c.day].push(c.hour + 1); });
  return Object.keys(byDay).map(d => {
    const hrs = byDay[d].sort((a, b) => a - b);
    return DAYS[d] + " " + hrs.join("-") + ". saat";
  }).join(", ");
}

function toggleSchoolDay(classId, day) {
  const cls = classById(classId);
  if (!cls.schoolDays) cls.schoolDays = [0, 1, 2, 3, 4];
  if (cls.schoolDays.includes(day)) cls.schoolDays = cls.schoolDays.filter(d => d !== day);
  else { cls.schoolDays.push(day); cls.schoolDays.sort(); }
  save(); renderMain();
}
/* Dağıtım motoru (scheduler.js: isClassFree) S.blockedSlots'u hep okuyordu,
   ama bu satırı işaretleyecek bir ekran yoktu. Zaten ders olan bir saat
   kapatılamaz — önce dersin kaldırılması gerekir. */
function sinifKapaliSaatToggle(classId, day, hour, checked) {
  if (checked) {
    const dolu = Object.values(S.schedule).some(c => c.classId === classId && c.day === day && c.hour === hour);
    if (dolu) { alert("Bu saatte sınıfın zaten bir dersi var — önce o dersi kaldırın ya da başka bir saate taşıyın."); renderMain(); return; }
    S.blockedSlots[blockKey(classId, day, hour)] = true;
  } else {
    delete S.blockedSlots[blockKey(classId, day, hour)];
  }
  save(); renderMain();
}
function gradeFromClassName(name) {
  const m = /\d+/.exec(name || "");
  return m ? parseInt(m[0]) : 0;
}
function addClass() {
  const name = document.getElementById("new-class-name").value.trim();
  const dal = document.getElementById("new-class-dal").value.trim();
  if (!name) { alert("Sınıf adı girin."); return; }
  const id = uid("cl");
  S.classes.push({ id, name, grade: gradeFromClassName(name), dal, assignments: [] });
  activeClassId = id;
  save(); renderMain();
}
function deleteClass(id) {
  if (!confirm("Bu sınıfı silmek istiyor musunuz?")) return;
  S.classes = S.classes.filter(c => c.id !== id);
  clearClassSchedule(id);
  activeClassId = S.classes[0] ? S.classes[0].id : null;
  save(); renderMain();
}
function editClass(id) {
  const cls = classById(id);
  if (!cls) return;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:360px;">
        <h3>Sınıfı Düzenle</h3>
        <label class="small">Sınıf Adı</label><input type="text" id="ecl-name" value="${escHtml(cls.name)}" style="width:100%">
        <label class="small">Dal</label>
        <select id="ecl-dal" style="width:100%">
          <option value="" ${!cls.dal ? 'selected' : ''}>— Dal / Bölüm seçin —</option>
          ${sinifDalSecenekleri().map(d => `<option value="${d.value}" ${cls.dal === d.value ? 'selected' : ''}>${escHtml(d.label)}</option>`).join("")}
        </select>
        <div class="row">
          <button class="btn primary" onclick="saveClassEdit('${id}')">Kaydet</button>
          <button class="btn" onclick="closeModal()">İptal</button>
        </div>
      </div>
    </div>`;
}
function saveClassEdit(id) {
  const cls = classById(id);
  if (!cls) return;
  const name = document.getElementById("ecl-name").value.trim();
  if (!name) { alert("Sınıf adı girin."); return; }
  cls.name = name;
  cls.grade = gradeFromClassName(name);
  cls.dal = document.getElementById("ecl-dal").value.trim();
  save(); closeModal(); renderMain();
}
function addAssignment(classId, courseId) {
  const cls = classById(classId);
  const allTeacherIds = S.teachers.map(t => t.id);
  const n = cls.id === "cl-idari" ? 1 : (otomatikOgretmenSayisi(cls) || 1);
  cls.assignments.push({ id: uid("a"), courseId, eligibleTeacherIds: cls.id === "cl-idari" ? [] : allTeacherIds.slice(), teacherCount: n, roomIds: [] });
  save(); renderMain();
}
function removeAssignment(classId, assignmentId) {
  if (!confirm("Bu ders ataması sınıftan kaldırılsın mı? (Bu derse ait dağıtılmış saatler de silinir)")) return;
  const cls = classById(classId);
  cls.assignments = cls.assignments.filter(a => a.id !== assignmentId);
  Object.keys(S.schedule).forEach(k => { if (S.schedule[k].classId === classId && S.schedule[k].assignmentId === assignmentId) delete S.schedule[k]; });
  save(); renderMain();
}
// Norm Kadro formülü (otomatikOgretmenSayisi) bir TABAN — kullanıcı isteği
// (2026 Aralık): bazı derslere formülün gerektirdiğinden fazla öğretmen
// vermek (boşta kapasitesi olan bir öğretmeni ek koymak, toplam ders
// saatini arttırıp adaleti kolaylaştırmak için) isteniyor, bu yüzden
// tabanın ÜZERİNE elle çıkmaya izin veriliyor, ALTINA asla inilemiyor.
function setAssignmentTeacherCount(classId, assignmentId, value) {
  const cls = classById(classId);
  const a = cls.assignments.find(x => x.id === assignmentId);
  if (!a) return;
  const course = courseById(a.courseId);
  const taban = (cls.id === "cl-idari" || (course && course.name === "Rehberlik")) ? 1 : (otomatikOgretmenSayisi(cls) || 1);
  a.teacherCount = Math.max(taban, parseInt(value) || taban);
  // Formülün ÜZERİNE bilinçli çıkarılmışsa işaretlenir (uygulaOtomatikOgretmenSayisi
  // bunu daha sonra geri düşürmesin diye) — tam tabana denk geliyorsa (ya da
  // tabanın altına yazmaya çalışılıp kırpıldıysa) bayrak kaldırılır, böylece
  // sonraki bir mevcut değişikliğinde yine otomatik takip eder.
  a.manualTeacherCount = a.teacherCount > taban;
  if (!a.eligibleTeacherIds || a.eligibleTeacherIds.length === 0) {
    a.eligibleTeacherIds = S.teachers.map(t => t.id);
  }
  save(); renderMain();
}
function toggleEligibleTeacher(classId, assignmentId, teacherId) {
  const cls = classById(classId);
  const a = cls.assignments.find(x => x.id === assignmentId);
  if (!a.eligibleTeacherIds) a.eligibleTeacherIds = [];
  if (a.eligibleTeacherIds.includes(teacherId)) a.eligibleTeacherIds = a.eligibleTeacherIds.filter(x => x !== teacherId);
  else a.eligibleTeacherIds.push(teacherId);
  save(); renderMain();
}
function setAllEligible(classId, assignmentId, on) {
  const cls = classById(classId);
  const a = cls.assignments.find(x => x.id === assignmentId);
  a.eligibleTeacherIds = on ? S.teachers.map(t => t.id) : [];
  save(); renderMain();
}
// Kullanıcı isteği: her dönem ders kısıtlamaları aynı kalmayacak, her
// dersin "Herkese Aç"ını tek tek tıklamak yerine bir sınıfın TÜM
// derslerini tek seferde sıfırlayabilecek bir buton — dar/kısıtlı bir
// öğretmen havuzu dağıtımı tıkıyorsa, önce burada tamamen açıp (dağıtım
// motoruna en geniş seçeneği verip) sonra gerekiyorsa tekrar daraltmak
// için.
function resetAllEligibleForClass(classId) {
  const cls = classById(classId);
  if (!cls) return;
  if (!confirm(`${cls.name} sınıfındaki TÜM derslerin öğretmen kısıtlaması kaldırılıp herkese açılsın mı?`)) return;
  const allTeacherIds = S.teachers.map(t => t.id);
  cls.assignments.forEach(a => { a.eligibleTeacherIds = allTeacherIds.slice(); });
  save(); renderMain();
}
/* Bir derse mekan/atölye seçmek, zaten dağıtılmış (S.schedule'a yerleşmiş)
   saatleri geriye dönük değiştirmez — öğretmen sayısı/kilit değişiklikleri
   gibi, ancak bir sonraki "Programı Dağıt/Yenile"de etkili olur. */
function toggleAssignmentRoom(classId, assignmentId, roomId) {
  const cls = classById(classId);
  const a = cls && cls.assignments.find(x => x.id === assignmentId);
  if (!a) return;
  if (!Array.isArray(a.roomIds)) a.roomIds = [];
  if (a.roomIds.includes(roomId)) a.roomIds = a.roomIds.filter(x => x !== roomId);
  else a.roomIds.push(roomId);
  save(); renderMain();
}

/* ---- Ders Dağıtım ---- */

let koordGrupFiltresi = "ALL";
function setKoordGrupFiltresi(g) { koordGrupFiltresi = g; renderMain(); }
const KOORD_GRUP_KISA_ETIKET = { psc: "P-S-Ç", cpc: "Ç-P-C", mesem: "MESEM" };
function viewKoordinatorluk() {
  const filtreSekmeler = [
    { id: "ALL", label: "Tümü (" + S.isletmeler.length + ")" },
    { id: "psc", label: "Pazartesi-Salı-Çarşamba" },
    { id: "cpc", label: "Çarşamba-Perşembe-Cuma" },
    { id: "mesem", label: "MESEM" }
  ];
  const filtreBar = `<div class="row no-print" style="flex-wrap:wrap;">${filtreSekmeler.map(f => `<button class="btn ${f.id === koordGrupFiltresi ? 'primary' : ''}" onclick="setKoordGrupFiltresi('${f.id}')">${escHtml(f.label)}</button>`).join("")}</div>`;

  const gosterilecek = (koordGrupFiltresi === "ALL" ? S.isletmeler : S.isletmeler.filter(i => i.groups.includes(koordGrupFiltresi)))
    .slice().sort((a, b) => a.name.localeCompare(b.name, "tr"));

  const grupCheckbox = (isl, key) => `<label class="small" style="display:inline-flex;align-items:center;gap:3px;margin-right:12px;white-space:nowrap;">
    <input type="checkbox" ${isl.groups.includes(key) ? "checked" : ""} onchange="toggleIsletmeGrubu('${isl.id}','${key}',this.checked)"> ${KOORD_GRUP_KISA_ETIKET[key]}
  </label>`;

  // İşletme silmeden/düzenlemeden önce kaç öğrencinin ona atanmış olduğunu
  // görmek (silIsletmeTamamen zaten uyarıyor, ama burada önceden görünmesi
  // yanlışlıkla silmeyi engeller) — isim eşleşmesi her iki staj listesini
  // de kapsıyor. Bir öğrenci (okulNo ile) HER İKİ listede birden bulunabiliyor
  // (eski bir geçiş, 12. sınıf olmayan ama işletmesi atanmış öğrencileri
  // S.students'tan hiç silmeden Stajda Olan Öğrenciler'e de kopyalamıştı) —
  // okulNo'ya göre tekilleştirmeden toplamak aynı öğrenciyi iki kez sayıyordu.
  const isletmeOgrenciSayisi = isl => {
    const okulNolar = new Set();
    let sayisizSayac = 0;
    [...S.students, ...S.stajdakiOgrenciler].forEach(s => {
      if (s.isletme !== isl.name) return;
      if (s.okulNo) okulNolar.add(s.okulNo); else sayisizSayac++;
    });
    return okulNolar.size + sayisizSayac;
  };
  const rows = gosterilecek.map(isl => `
    <tr>
      <td>${escHtml(isl.name)}</td>
      <td>${grupCheckbox(isl, "psc")}${grupCheckbox(isl, "cpc")}${grupCheckbox(isl, "mesem")}</td>
      <td style="text-align:center;"><input type="number" min="1" placeholder="${KOORD_BLOCK_LEN}" value="${isl.koordSaat !== undefined ? isl.koordSaat : ''}" style="width:56px;text-align:center;" onchange="updateIsletmeSaat('${isl.id}',this.value)" title="Bu işletmeye ders programında kaç saat koordinatörlük yazılacağı (boş bırakılırsa varsayılan ${KOORD_BLOCK_LEN} saat kullanılır)"></td>
      <td style="text-align:center;">${isletmeOgrenciSayisi(isl) || "—"}</td>
      <td><button class="btn" onclick="editIsletme('${isl.id}')">Düzenle</button> <button class="btn danger" onclick="silIsletmeTamamen('${isl.id}')">Sil</button></td>
    </tr>`).join("");

  return `
  <div class="card no-print" style="background:var(--teal-card-bg);border-color:var(--teal);">
    <div class="row" style="justify-content:space-between;align-items:center;">
      <h2 style="color:var(--teal-ink);margin:0;">Koordinatörlük / İşletme Listesi</h2>
      ${S.isletmeler.length ? `<button class="btn danger" onclick="tumIsletmeleriSil()">Tüm İşletmeleri Sil</button>` : ''}
    </div>
    <p class="small">MESEM öğrencileri Pazartesi, Salı, Perşembe ve Cuma günleri işletmededir; okula sadece Çarşamba günü gelirler. Koordinatör öğretmen bu 4 günden birinde ziyaret eder. Bir işletme birden fazla gün grubuna ait olabilir — ilgili kutucukları işaretleyin.</p>
    <div class="row" style="max-width:520px;align-items:flex-end;">
      <div style="flex:1;"><label class="small">Yeni İşletme Adı</label><input type="text" id="isl-yeni-name" style="width:100%"></div>
      <div><label class="small">Gün Grubu</label>
        <select id="isl-yeni-grup" style="width:100%">
          <option value="psc" ${koordGrupFiltresi === "psc" ? "selected" : ""}>Pazartesi-Salı-Çarşamba</option>
          <option value="cpc" ${koordGrupFiltresi === "cpc" ? "selected" : ""}>Çarşamba-Perşembe-Cuma</option>
          <option value="mesem" ${koordGrupFiltresi === "mesem" ? "selected" : ""}>MESEM</option>
        </select>
      </div>
      <button class="btn primary" onclick="addIsletme(document.getElementById('isl-yeni-grup').value, document.getElementById('isl-yeni-name').value); document.getElementById('isl-yeni-name').value='';">Ekle</button>
    </div>
  </div>
  <div class="card no-print">
    ${filtreBar}
    <div style="overflow-x:auto;margin-top:10px;">
    <table><thead><tr><th>İşletme Adı</th><th>Gün Grupları</th><th>Koord. Saati</th><th title="Staj Yerleştirme + Staj Takip toplamı">Öğrenci</th><th></th></tr></thead>
    <tbody>${rows || `<tr><td colspan="5" class="small">${koordGrupFiltresi === "ALL" ? "Henüz işletme eklenmedi." : "Bu grupta işletme yok."}</td></tr>`}</tbody></table>
    </div>
  </div>
  <div class="card no-print" style="background:var(--panel-2);">
    <h2>Koordinatörlük ziyaretleri artık elle atanır</h2>
    <p class="small">"Programı Yenile" sadece ders saatlerini dağıtır, işletme ziyaretlerine hiç dokunmaz. Bir öğretmenin işletme ziyaretini yazmak için <b>Programlar</b> ekranından ilgili öğretmenin haftalık tablosunu açın, boş bir hücreye tıklayın ve açılan pencereden işletmeyi ve kaç saat yazılacağını seçin.</p>
  </div>
  `;
}

function showWorkingOverlay(text) {
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg">
      <div class="modal" style="text-align:center;width:320px;">
        <div class="spinner"></div>
        <p id="working-text" style="font-weight:600;margin:0 0 4px;">${text}</p>
        <p class="small" id="working-sub">Başlıyor…</p>
      </div>
    </div>`;
}
function updateWorkingOverlay(sub) {
  const s = document.getElementById("working-sub");
  if (s) s.textContent = sub;
}
function hideWorkingOverlay() { closeModal(); }

function refreshProgram() {
  showPreDistributionWarnings(() => {
    showWorkingOverlay("Program hesaplanıyor…");
    setTimeout(() => {
      distributeAllBestAsync(3000,
        (r) => {
          hideWorkingOverlay();
          activeTab = "programlar";
          renderTabbar();
          renderMain();
          showDistributionIssuesModal(r);
        },
        (done, total, bestScore) => { updateWorkingOverlay(`Deneme ${done} / ${total} — en iyi kombinasyon aranıyor${bestScore != null ? ` (en iyi skor: ${bestScore})` : ''}`); }
      );
    }, 20);
  });
}
function resetAll() {
  if (!confirm("Tüm haftalık dağıtım silinsin mi?")) return;
  S.schedule = {};
  save(); renderMain();
}

/* ============ KAYDEDİLMİŞ SÜRÜMLER ============ */
function deleteVersion(id) {
  if (!confirm("Bu kayıtlı sürüm kalıcı olarak silinsin mi?")) return;
  saveVersionsList(loadVersions().filter(x => x.id !== id));
  renderMain();
}
function surumAdiniDuzenle(id) {
  const versions = loadVersions();
  const v = versions.find(x => x.id === id);
  if (!v) return;
  promptModal("Bu kaydın adını ne olarak değiştireyim?", v.name, (yeniAd) => {
    if (!yeniAd || !yeniAd.trim()) return;
    v.name = yeniAd.trim();
    saveVersionsList(versions);
    renderMain();
  });
}

/* ---- Sol menüdeki Eğitim-Öğretim Yılı göstergesi ----
   Burası artık bir "sürüm/kayıt" seçici değil — doğrudan Akademik
   Takvim'deki güncel öğretim yılını gösterir; tıklanınca Ayarlar'daki
   "Yeni Öğretim Yılına Geç" kartına götürür. "Farklı Kaydet" (isimli
   tam-kopya yedekleme) özelliği kaldırılmadı, sadece Ayarlar'daki
   "Kayıtlı Programlarım" kartına taşındı — bkz. farkliKaydetSurum(). */
function farkliKaydetSurum() {
  const varsayilan = S.akademikTakvim && S.akademikTakvim.ogretimYili ? S.akademikTakvim.ogretimYili + " Eğitim-Öğretim Yılı" : "";
  promptModal("Şu anki hâlin tamamını (bütün modülleriyle) hangi isimle kaydedeyim?\n\nÇalışma alanınız silinmez — bu isimle ayrı bir kopya saklanır.", varsayilan, (name) => {
    if (!name || !name.trim()) return;
    const versions = loadVersions();
    // Dönem Arşivi bu kopyanın içine alınmıyor — o zaten hangi isimli
    // kopyada olduğunuzdan bağımsız, kalıcı ve tek bir kayıt (IndexedDB'de);
    // her "Farklı Kaydet"te onu da tekrar tekrar kopyalamaya gerek yok.
    const yeni = { id: uid("ver"), name: name.trim(), savedAt: new Date().toISOString(), data: Object.assign({}, S, { donemArsivi: [] }) };
    versions.push(yeni);
    saveVersionsList(versions);
    save();
    renderMain();
  });
}
function yilWidgetTiklandi() {
  setModule("ayarlar");
  setTimeout(() => {
    const el = document.getElementById("yeni-ogretim-yili-karti");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 50);
}
/* ---- Arşiv Görüntüleme (kullanıcı isteği, 2026 Aralık) ----
   "Yeni Öğretim Yılına Geç" ile Dönem Arşivi'ne düşen eski yıllar artık
   sadece Ayarlar'daki küçük bir özet modalinden değil, SOL MENÜDEKİ
   BÜTÜN MODÜLLER üzerinden (Öğrenci Listesi, Staj, Programlar, vs.)
   gezilebiliyor — "eskiden neler yaptığımı, öğrenci listelerini, staj
   yerlerini vs. gene sol taraftaki modüllerin hepsinden görebileyim"
   isteği. Mekanizma: S geçici olarak seçilen arşiv kaydının (derin kopya,
   normalizeState'ten geçirilmiş) verisiyle değiştiriliyor, gerçek S bir
   kenarda (arsivGercekS) saklanıyor; "Canlı Çalışmaya Dön" ile geri
   dönülüyor. Ders Dağılım Çizelgesi'ndeki S.schedule geçici değişimiyle
   AYNI prensip, ama burada S'in TAMAMI değişiyor çünkü kullanıcı TÜM
   modülleri gezecek. Tek ve en kritik güvence: save() (model.js) bu mod
   açıkken BAŞTAN ÇIKIYOR — hiçbir tıklama/düzenleme ne localStorage'a ne
   buluta/Firestore'a yazılmıyor; "Canlı Çalışmaya Dön" ile arşiv modunda
   yapılan HERHANGİ bir değişiklik (yanlışlıkla da olsa) sessizce
   atılıyor, gerçek veri hiç etkilenmiyor (bkz. model.js save(),
   bulutSenkronunuKontrolEt(), bulut.js bulutaFirestoreSenkronEt() ve
   bulutDinlemeyeBasla() — hepsine aynı koruma eklendi). */
let arsivGoruntulemeId = null;
let arsivGercekS = null;
function arsivGoruntulemeyeGir(id) {
  const kaynakS = arsivGoruntulemeId ? arsivGercekS : S;
  const arsiv = (kaynakS.donemArsivi || []).find(a => a.id === id);
  if (!arsiv) { alert("Arşiv kaydı bulunamadı."); return; }
  if (!arsivGoruntulemeId) arsivGercekS = S;
  arsivGoruntulemeId = id;
  S = normalizeState(JSON.parse(JSON.stringify(arsiv.veri)));
  activeModule = "ana";
  closeModal();
  renderTabbar();
  renderMain();
  renderYilWidget();
}
function arsivGoruntulemedenCik() {
  if (!arsivGoruntulemeId) return;
  S = arsivGercekS;
  arsivGercekS = null;
  arsivGoruntulemeId = null;
  activeModule = "ana";
  closeModal();
  renderTabbar();
  renderMain();
  renderYilWidget();
}
function renderArsivBanner() {
  const el = document.getElementById("arsiv-banner");
  if (!el) return;
  if (!arsivGoruntulemeId) { el.innerHTML = ""; return; }
  const arsiv = (arsivGercekS && arsivGercekS.donemArsivi || []).find(a => a.id === arsivGoruntulemeId);
  el.innerHTML = `<div class="arsiv-banner no-print">
    <span>📁 <b>Arşiv Görüntüleme — Salt Okunur:</b> ${escHtml(arsiv ? arsiv.etiket : "")}${arsiv ? ` <span class="small">(${escHtml(arsiv.tarih)})</span>` : ""} — burada yaptığınız hiçbir değişiklik kaydedilmez.</span>
    <button class="btn" onclick="arsivGoruntulemedenCik()">Canlı Çalışmaya Dön</button>
  </div>`;
}
// Dropdown yerine MODAL kullanılıyor — sidebar'ın kendisi overflow-y:auto
// (uzun menüde kaydırma için), bu da içine absolute konumlanmış bir
// .tab-dropdown-menu'yü kırpıp bir kısmını görünmez yapıyordu (gerçek
// tarayıcıda doğrulandı). Modal #modal-root'a (sidebar'ın tamamen dışına)
// render olduğu için bu sorun hiç yaşanmıyor — aynı zamanda "Kayıtlı
// Programlarım"daki openSavedProgramsModal ile tutarlı bir desen.
function openYilSeciciModal() {
  const gercekS = arsivGoruntulemeId ? arsivGercekS : S;
  const canliYil = gercekS.akademikTakvim && gercekS.akademikTakvim.ogretimYili ? gercekS.akademikTakvim.ogretimYili : "Öğretim Yılı Belirlenmedi";
  const arsivler = (gercekS.donemArsivi || []).slice().sort((a, b) => b.tarih.localeCompare(a.tarih, "tr"));
  const satirlar = `
    <tr>
      <td>${!arsivGoruntulemeId ? "✓ " : ""}${escHtml(canliYil)}</td>
      <td class="small">Canlı</td>
      <td>${arsivGoruntulemeId ? `<button class="btn primary" onclick="arsivGoruntulemedenCik()">Canlıya Dön</button>` : `<span class="small">Şu an buradasınız</span>`}</td>
    </tr>
    ${arsivler.map(a => `
    <tr>
      <td>${arsivGoruntulemeId === a.id ? "✓ " : ""}📁 ${escHtml(a.etiket)}</td>
      <td class="small">${escHtml(a.tarih)}</td>
      <td>${arsivGoruntulemeId === a.id ? `<span class="small">Şu an görüntüleniyor</span>` : `<button class="btn" onclick="arsivGoruntulemeyeGir('${jsq(a.id)}')">Görüntüle</button> <button class="btn primary" onclick="closeModal(); arsivCanliyaGeriYukle('${jsq(a.id)}')" title="Bu arşivi, güncel/canlı çalışmanızın YERİNE kalıcı olarak geri yükler">Canlıya Geri Yükle</button>`}</td>
    </tr>`).join("")}
  `;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:520px;">
        <h3>Öğretim Yılları</h3>
        <p class="small">Geçmiş bir öğretim yılını seçip "Görüntüle" dediğinizde, sol menüdeki TÜM modülleri (Öğrenci Listesi, Staj, Programlar vb.) o yılın dondurulmuş haliyle gezebilirsiniz — salt okunur, orada yapacağınız hiçbir şey kaydedilmez. "Canlıya Dön" ile anında güncel çalışmanıza geri dönersiniz.</p>
        <table style="margin-top:10px;"><thead><tr><th>Öğretim Yılı</th><th>Tarih</th><th></th></tr></thead><tbody>${satirlar}</tbody></table>
        ${!arsivGoruntulemeId ? `<div class="row" style="margin-top:12px;"><button class="btn" onclick="closeModal(); yilWidgetTiklandi();">+ Yeni Öğretim Yılına Geç</button></div>` : ""}
        <div class="row" style="margin-top:10px;"><button class="btn" onclick="closeModal()">Kapat</button></div>
      </div>
    </div>`;
}
function renderYilWidget() {
  const el = document.getElementById("yil-widget");
  if (!el) return;
  const gercekS = arsivGoruntulemeId ? arsivGercekS : S;
  const canliYil = gercekS.akademikTakvim && gercekS.akademikTakvim.ogretimYili ? gercekS.akademikTakvim.ogretimYili : "Öğretim Yılı Belirlenmedi";
  const arsivler = gercekS.donemArsivi || [];
  const aktifArsiv = arsivGoruntulemeId ? arsivler.find(a => a.id === arsivGoruntulemeId) : null;
  const gosterilenEtiket = aktifArsiv ? "📁 " + aktifArsiv.etiket : canliYil;
  el.innerHTML = `
    <button class="yil-chip" onclick="openYilSeciciModal()" title="Öğretim yılları arasında geçin ya da bir arşivi görüntüleyin">
      <span class="yil-chip-ad">${escHtml(gosterilenEtiket)}</span>
      ${icon("chevron")}
    </button>`;
}
function preDistributionChecks() {
  const warnings = [];
  S.classes.forEach(cls => {
    if (cls.excludeFromDistribution) return;
    cls.assignments.forEach(a => {
      const course = courseById(a.courseId);
      if (!course || course.name === "Rehberlik") return;
      const poolSize = (a.eligibleTeacherIds || []).length;
      if ((a.teacherCount || 0) > 0 && poolSize === 0) {
        warnings.push({
          text: `${cls.name} — ${course.name}: hiç öğretmen seçilmemiş, bu ders kesinlikle yerleşemeyecek.`,
          buttonLabel: "Sınıflar ve Ders Atama'ya git, şimdi seç",
          buttonAction: `setModule('ders-programi'); setTab('sinif'); activeClassId='${cls.id}'; closeModal();`
        });
      } else if ((a.teacherCount || 0) > poolSize) {
        warnings.push({
          text: `${cls.name} — ${course.name}: ${a.teacherCount} öğretmen gerekiyor ama havuzda sadece ${poolSize} kişi var.`,
          buttonLabel: "Sınıflar ve Ders Atama'ya git, havuzu genişlet",
          buttonAction: `setModule('ders-programi'); setTab('sinif'); activeClassId='${cls.id}'; closeModal();`
        });
      }
    });
  });
  return warnings;
}
function showPreDistributionWarnings(onProceed) {
  const warnings = preDistributionChecks();
  if (warnings.length === 0) { onProceed(); return; }
  window._pendingDistribute = onProceed;
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg">
      <div class="modal" style="width:440px;">
        <h3 style="color:var(--warn);">Dağıtmadan önce ${warnings.length} uyarı var</h3>
        <p class="small">Bunlar dağıtımı çalıştırmadan önce fark ettiğim, muhtemelen sorun çıkaracak noktalar:</p>
        <ul style="max-height:240px;overflow:auto;padding-left:18px;">${warnings.map(w => `<li class="small" style="margin-bottom:8px;">${w.text}${w.buttonAction ? `<div style="margin-top:4px;"><button class="btn primary" onclick="${w.buttonAction}">${w.buttonLabel}</button></div>` : ``}</li>`).join("")}</ul>
        <div class="row">
          <button class="btn" onclick="closeModal()">Vazgeç, düzelteyim</button>
          <button class="btn primary" onclick="window._pendingDistribute();">Yine de Devam Et</button>
        </div>
      </div>
    </div>`;
}

function findRescueTeacherCandidate(cls, assignment, blockLen) {
  const schoolDays = (cls.schoolDays && cls.schoolDays.length) ? cls.schoolDays : [0, 1, 2, 3, 4];
  const currentPool = new Set(assignment.eligibleTeacherIds || []);
  // "exact"/"min" hedefi olan (teacherMaxHours) bir öğretmeni, o hedefi zaten
  // AŞACAĞI halde "boş görünüyor" diye önermek yanıltıcıydı — kullanıcı
  // önerilen butona tıkladığında findBestTeamForAssignment'taki AYNI kapak
  // kontrolü (teacherDersLoad+blockLen<=max) o öğretmeni havuzdan zaten
  // eleyip hiçbir şey değişmeden aynı hata tekrar çıkıyordu (denetimde
  // bulundu — bkz. CLAUDE.md'deki "gerçek dosyayla doğrula" kuralı, burada
  // gerçek bir distribute çalıştırmasıyla doğrulandı). Rescue adayı artık
  // SADECE o saatlerde boş olanlar arasından DEĞİL, gerçekten yerleştirilmiş
  // olsa bile kendi saat hedefini aşmayacak olanlar arasından seçiliyor.
  const candidates = S.teachers.filter(t => {
    if (currentPool.has(t.id)) return false;
    const max = teacherMaxHours(t.id);
    if (max === null) return true;
    return teacherDersLoad(t.id) + blockLen <= max;
  });
  for (const t of candidates) {
    for (const day of schoolDays) {
      for (let hour = 0; hour <= S.hoursPerDay - blockLen; hour++) {
        let ok = true;
        for (let h = hour; h < hour + blockLen; h++) { if (!isTeacherFreeAt(t.id, day, h)) { ok = false; break; } }
        if (ok) return t;
      }
    }
  }
  return null;
}
function addTeacherToAssignmentPool(classId, assignmentId, teacherId) {
  const cls = classById(classId);
  if (!cls) return;
  const a = cls.assignments.find(x => x.id === assignmentId);
  if (!a) return;
  if (!a.eligibleTeacherIds) a.eligibleTeacherIds = [];
  if (!a.eligibleTeacherIds.includes(teacherId)) a.eligibleTeacherIds.push(teacherId);
  save();
  closeModal();
  refreshProgram();
}
function clearAssignmentRooms(classId, assignmentId) {
  const cls = classById(classId);
  if (!cls) return;
  const a = cls.assignments.find(x => x.id === assignmentId);
  if (!a) return;
  a.roomIds = [];
  save();
  closeModal();
  refreshProgram();
}
function diagnoseAndSuggest(fail) {
  if (fail.isletmeName) {
    return {
      text: `Koordinatörlük — ${fail.isletmeName}: o günlerde tam gün boş, uygun (sabit hedefi olmayan) bir öğretmen bulunamadı.`,
      buttonLabel: "Koordinatörlük ekranına git (öğretmen atamasını gözden geçirin)",
      buttonAction: "setModule('ders-programi'); setTab('koordinatorluk'); closeModal();"
    };
  }
  const cls = classById(fail.classId);
  const a = cls ? cls.assignments.find(x => x.id === fail.assignmentId) : null;
  const course = a ? courseById(a.courseId) : null;
  const label = `${cls ? cls.name : '?'} — ${course ? course.name : '?'} (${fail.blockLen} saatlik blok)`;
  if (!a) {
    return { text: `${label}: ders artık mevcut değil (silinmiş olabilir).` };
  }
  if ((a.teacherCount || 0) > 0 && (!a.eligibleTeacherIds || a.eligibleTeacherIds.length === 0)) {
    return {
      text: `${label}: bu derse henüz hiç öğretmen seçilmemiş.`,
      buttonLabel: "Sınıflar ve Ders Atama'ya git, şimdi seç",
      buttonAction: `setModule('ders-programi'); setTab('sinif'); activeClassId='${cls.id}'; closeModal();`
    };
  }
  const schoolDays = (cls.schoolDays && cls.schoolDays.length) ? cls.schoolDays : [0, 1, 2, 3, 4];
  if (schoolDays.length === 0) {
    return {
      text: `${label}: sınıfın okula geldiği günler henüz belirlenmedi.`,
      buttonLabel: "Sınıflar ve Ders Atama'ya git, günleri seç",
      buttonAction: `setModule('ders-programi'); setTab('sinif'); activeClassId='${cls.id}'; closeModal();`
    };
  }
  const text = diagnoseFailure(cls, a, fail.blockLen);
  const rescue = findRescueTeacherCandidate(cls, a, fail.blockLen);
  if (rescue) {
    return {
      text: `${label}: ${text}.`,
      buttonLabel: `Çözüm önerisi: ${rescue.name} bu derse eklensin (o saatlerde uygun görünüyor) ve program yeniden dağıtılsın`,
      buttonAction: `addTeacherToAssignmentPool('${cls.id}','${a.id}','${rescue.id}')`
    };
  }
  if ((a.roomIds || []).length > 0) {
    return {
      text: `${label}: ${text}.`,
      buttonLabel: "Çözüm önerisi: bu dersteki mekan şartını kaldır ve yeniden dağıt",
      buttonAction: `clearAssignmentRooms('${cls.id}','${a.id}')`
    };
  }
  return { text: `${label}: ${text}. Şu an otomatik bir çözüm bulamadım — öğretmen havuzunu genişletmeniz ya da elle yerleştirmeniz gerekebilir.` };
}

function showDistributionIssuesModal(r) {
  if (!r || !r.failed || r.failed === 0) return;
  const root = document.getElementById("modal-root");
  const items = (r.failedList || []).map(f => {
    const s = diagnoseAndSuggest(f);
    return `<li class="small" style="margin-bottom:8px;">${s.text}${s.buttonAction ? `<div style="margin-top:4px;"><button class="btn primary" onclick="${s.buttonAction}">${s.buttonLabel}</button></div>` : ``}</li>`;
  }).join("");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal" style="width:440px;">
        <h3 style="color:var(--warn);">Program tamamlandı ama ${r.failed} yer yerleştirilemedi</h3>
        <ul style="max-height:340px;overflow:auto;padding-left:18px;">${items}</ul>
        <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
      </div>
    </div>`;
}

/* ---- Programlar (Çıktılar) ---- */
let activeProgramlarOgretmenId = "__ALL__";
function selectProgramlarOgretmen(id) { activeProgramlarOgretmenId = id; renderMain(); }

/* ---- Birden fazla "Program" (ders dağıtım denemesi) ----
   Öğretmen/sınıf/ders havuzu/koordinatörlük hep ORTAK kalır — sadece
   S.schedule'ın kendisi, S.schedulePrograms içinde program başına ayrı
   saklanır. save() her seferinde S.schedule'ı aktif programa senkronize
   eder (bkz. model.js scheduleProgramSenkronizeEt), yani program
   değiştirmeden önce elle bir şey kaydetmeye gerek yoktur. */
function yeniProgramEkle() {
  const varsayilan = "Program " + (S.schedulePrograms.length + 1);
  promptModal("Yeni programın adı ne olsun? (Ders atamaları sıfırdan, boş başlar — öğretmenler, sınıflar, ders havuzu ve koordinatörlük ortak kalır.)", varsayilan, (name) => {
    if (!name || !name.trim()) return;
    const id = uid("prog");
    S.schedulePrograms.push({ id, name: name.trim(), schedule: {} });
    S.activeScheduleProgramId = id;
    S.schedule = {};
    save();
    renderMain();
  });
}
function programaGec(id) {
  if (id === S.activeScheduleProgramId) { toggleTabDropdown("program-secici"); return; }
  const p = S.schedulePrograms.find(x => x.id === id);
  if (!p) return;
  const aktif = S.schedulePrograms.find(x => x.id === S.activeScheduleProgramId);
  confirmDestructive(`"${p.name}" programına geçilsin mi? Şu anki çalışmanız zaten "${aktif ? aktif.name : '?'}" programına kaydedilmiş durumda, kaybolmaz.`, () => {
    S.activeScheduleProgramId = id;
    S.schedule = JSON.parse(JSON.stringify(p.schedule || {}));
    save();
    renderTabbar();
    renderMain();
  });
}
function programAdiniDuzenle(id) {
  const p = S.schedulePrograms.find(x => x.id === id);
  if (!p) return;
  promptModal("Programın adını değiştir:", p.name, (name) => {
    if (!name || !name.trim()) return;
    p.name = name.trim();
    save();
    renderMain();
  });
}
function programSil(id) {
  if (S.schedulePrograms.length <= 1) { alert("En az bir program kalmalı, bu son program silinemez."); return; }
  const p = S.schedulePrograms.find(x => x.id === id);
  if (!p) return;
  if (!confirm(`"${p.name}" programı kalıcı olarak silinsin mi? Bu işlem geri alınamaz.`)) return;
  S.schedulePrograms = S.schedulePrograms.filter(x => x.id !== id);
  if (S.activeScheduleProgramId === id) {
    const yeniAktif = S.schedulePrograms[0];
    S.activeScheduleProgramId = yeniAktif.id;
    S.schedule = JSON.parse(JSON.stringify(yeniAktif.schedule || {}));
  }
  save();
  renderMain();
}
function programSeciciWidget() {
  const aktif = S.schedulePrograms.find(x => x.id === S.activeScheduleProgramId);
  const items = S.schedulePrograms.map(p => `
    <div class="tab-dropdown-item" style="display:flex;align-items:center;gap:6px;">
      <span onclick="programaGec('${jsq(p.id)}')" style="flex:1;cursor:pointer;">${p.id === S.activeScheduleProgramId ? "✓ " : ""}${escHtml(p.name)}</span>
      <span onclick="event.stopPropagation(); programAdiniDuzenle('${jsq(p.id)}');" style="cursor:pointer;" title="Adını düzenle">✎</span>
      <span onclick="event.stopPropagation(); programSil('${jsq(p.id)}');" style="cursor:pointer;" title="Bu programı sil">✕</span>
    </div>`).join("");
  return `<div class="row no-print" style="align-items:center;flex-wrap:wrap;margin-bottom:10px;">
    <div class="tab-dropdown">
      <button class="btn" onclick="toggleTabDropdown('program-secici')" title="Kaydedilmiş programlar arasında geçiş yapın">
        📋 ${aktif ? escHtml(aktif.name) : "Program"} ▾
      </button>
      <div id="tabdd-program-secici" class="tab-dropdown-menu">${items}</div>
    </div>
    <button class="btn" onclick="yeniProgramEkle()">+ Yeni Program Ekle</button>
  </div>`;
}
// Kullanıcı isteği (2026 Aralık): "hangi derse kaç öğretmen yerleştirildiğine
// dair bir bilgi notu olsun ki hangi derslerde eksik kalmış, hangi derslerde
// ne atamamış bunu göreyim" — kompakt, tek tablolu bir özet. Rehberlik
// (zaten otomatik dağıtıma dahil değil, elle eklenir) ve cl-idari/isletme-*
// (gerçek sınıf değil) hariç tutulur.
function viewDersDoluluk() {
  const rows = [];
  // excludeFromDistribution:true sınıflar (henüz öğrencisi/şubesi olmayan,
  // ileride kullanılmak üzere arşivde tutulan dersler) hariç tutuluyor —
  // kullanıcı isteği: "ben bu dersleri hiç seçmedim... dağıtıma
  // katılmayan dersleri gösterme, böyle bir dalda öğrenci yok."
  S.classes.filter(c => c.id !== "cl-idari" && !c.id.startsWith("isletme-") && !c.excludeFromDistribution).forEach(cls => {
    cls.assignments.forEach(a => {
      const course = courseById(a.courseId);
      if (!course || course.name === "Rehberlik") return;
      const gerekli = a.teacherCount || 1;
      const havuz = (a.eligibleTeacherIds || []).length;
      const yerlesenIds = new Set();
      Object.values(S.schedule).forEach(c2 => {
        if (c2.classId === cls.id && c2.assignmentId === a.id) (c2.teacherIds || []).forEach(id => yerlesenIds.add(id));
      });
      const yerlesen = yerlesenIds.size;
      let durum, pillClass;
      if (yerlesen === 0) { durum = "Henüz yerleşmedi"; pillClass = "warn"; }
      else if (yerlesen < gerekli) { durum = `Eksik (${yerlesen}/${gerekli})`; pillClass = "warn"; }
      else if (yerlesen > gerekli) {
        const kilitli = isAssignmentLocked(cls.id, a.id);
        durum = `Fazla (${yerlesen}/${gerekli})` + (kilitli ? ' — kilitli, önce kilidi kaldırıp yeniden dağıtmanız gerekir' : ' — "Programı Yenile" ile düzelir');
        pillClass = "info";
      }
      else { durum = "Tamam"; pillClass = "ok"; }
      rows.push({ sinif: cls.name, ders: course.name, gerekli, havuz, yerlesen, durum, pillClass, potansiyel: havuz > gerekli });
    });
  });
  // Eksik/henüz yerleşmemiş olanlar üstte, sonra havuzu gerekliden büyük
  // (isterseniz öğretmen sayısını arttırabileceğiniz) dersler, sonra tamamlar.
  rows.sort((a, b) => {
    const rank = r => r.pillClass === "warn" ? 0 : (r.pillClass === "info" || r.potansiyel ? 1 : 2);
    return rank(a) - rank(b);
  });
  const body = rows.map(r => `<tr>
    <td>${escHtml(r.sinif)}</td>
    <td>${escHtml(r.ders)}</td>
    <td style="text-align:center;">${r.gerekli}</td>
    <td style="text-align:center;">${r.havuz}</td>
    <td style="text-align:center;">${r.yerlesen}</td>
    <td><span class="pill ${r.pillClass}">${r.durum}</span>${r.potansiyel ? ' <span class="pill info" title="Havuzda gerekli sayıdan fazla uygun öğretmen var — Sınıflar ve Ders Atama ekranından öğretmen sayısını arttırabilirsiniz">+ havuzda yer var</span>' : ''}</td>
  </tr>`).join("") || `<tr><td colspan="6" class="small">Henüz ders ataması yok.</td></tr>`;
  return `
  <div class="card no-print">
    <h2>Ders Doluluk</h2>
    <p class="small">Her dersin kaç öğretmen gerektirdiği (<b>Gerekli</b> — Norm Kadro formülü, bir taban), havuzda kaç öğretmenin bu derse uygun olduğu (<b>Havuz</b>) ve şu an fiilen kaç öğretmenin yerleştiği (<b>Yerleşen</b>) özetlenir. "+ havuzda yer var" etiketi, o derse formülün üzerinde ek bir öğretmen daha eklemenin (ör. iş yükünü dengelemek için) mümkün olduğunu gösterir — Sınıflar ve Ders Atama ekranından "Öğretmen sayısı"nı arttırabilirsiniz.</p>
    <table><tr><th>Sınıf</th><th>Ders</th><th>Gerekli</th><th>Havuz</th><th>Yerleşen</th><th>Durum</th></tr>${body}</table>
  </div>`;
}
function viewProgramlar() {
  if (activeProgramlarOgretmenId !== "__ALL__" && !S.teachers.some(t => t.id === activeProgramlarOgretmenId)) activeProgramlarOgretmenId = "__ALL__";
  const hoursSummary = S.teachers.map(t => {
    const h = teacherTotalHours(t.id);
    // Uygun/Hedefte-değil rengi SADECE fiili ders saatine (teacherDersLoad —
    // Koordinatörlük ve idari/şeflik hariç) bakarak belirleniyor, pill'de
    // yine de genel toplam saat gösteriliyor — bkz. aşağıdaki teacherRows
    // tablosundaki aynı düzeltmenin gerekçesi.
    const dersH = teacherDersLoad(t.id);
    const mode = t.hoursMode || "min";
    const target = t.hoursTarget;
    let ok;
    if (mode === "exact") ok = (dersH === target);
    else ok = (typeof target !== "number") || (dersH >= target);
    return `<span class="pill ${ok ? 'ok' : 'warn'}" style="margin-right:6px;">${t.name}: ${h} sa</span>`;
  }).join("");
  const secilenOgretmen = teacherById(activeProgramlarOgretmenId);
  const gosterilecekOgretmenler = secilenOgretmen ? [secilenOgretmen] : S.teachers;
  const secenekler = [{ value: "__ALL__", label: "Tümü (" + S.teachers.length + " öğretmen)" }].concat(S.teachers.map(t => ({ value: t.id, label: t.name })));
  const body = gosterilecekOgretmenler.map((t, i) => `<div class="card sched-print-page${i > 0 ? ' print-page-break' : ''}">${renderEditableTeacherGrid(t.id)}</div>`).join('<hr class="no-print" style="margin:22px 0;border:none;border-top:1px solid var(--line);">');
  const dosyaAdi = secilenOgretmen ? "Öğretmen Programı - " + secilenOgretmen.name : "Öğretmen Programları";
  const teacherRows = S.teachers.map(t => {
    const hrs = teacherTotalHours(t.id);
    const koordH = teacherCoordHours(t.id);
    const idariH = teacherIdariSaat(t.id);
    const rehberlikH = teacherRehberlikSaat(t.id);
    // "Ders Saati" artık SADECE fiili (gerçek sınıfa anlatılan) ders —
    // Koordinatörlük, idari/şeflik (Planlama Bakım Onarım) VE Rehberlik
    // hariç. Hedef/Durum da bu sayıya bakıyor: önceden "Genel Toplam" (hrs,
    // idari dahil) kullanılıyordu, bu yüzden ör. 10 saat idari görevi
    // olan bir öğretmen sadece 19 saat GERÇEKTEN derse girse bile
    // toplamı (19+10=29) hedefi (20) geçtiği için "Uygun" görünüyordu —
    // oysa yönetmelikteki asgari haftalık ders yükü sadece fiili dersi
    // kapsar, idari görev ayrıca ücretlendirilir ama bu sayıma girmez
    // (kullanıcı bulgusu). Rehberlik de aynı şekilde: sonradan elle
    // eklenen ayrı bir ders, asgari hedefe sayılmaz (kullanıcı isteği).
    const dersH = teacherDersLoad(t.id);
    const mode = t.hoursMode || "min";
    const target = t.hoursTarget;
    let ok;
    if (mode === "exact") ok = (dersH === target);
    else ok = (typeof target !== "number") || (dersH >= target);
    const modeLabel = mode === "exact" ? "tam " + target + " saat hedefi" : (typeof target === "number" ? "en az " + target + " saat" : "hedef yok");
    // "Hedefte değil" tek başına "sistem tembellik etti" izlenimi veriyordu
    // (kullanıcı bulgusu) — gerçek neden (ör. havuzu dar olduğu için bu
    // öğretmenin atanabileceği derslerin toplamı zaten hedefin altında, ya
    // da bir çakışma bazı saatleri engelliyor) artık pill'in title
    // ipucunda (fare üzerine gelince) gösteriliyor, diagnoseTeacherShortfall
    // ile hesaplanıyor.
    const nedenMetni = !ok ? diagnoseTeacherShortfall(t.id) : "";
    return `<tr><td>${t.name}</td><td>${dersH}</td><td>${koordH}</td><td>${idariH}</td><td>${rehberlikH}</td><td><b>${hrs}</b></td><td>${modeLabel}</td><td><span class="pill ${ok ? 'ok' : 'warn'}" ${nedenMetni ? `title="${escHtml(nedenMetni)}"` : ''}>${ok ? 'Uygun' : 'Hedefte değil'}</span>${nedenMetni ? `<div class="small" style="margin-top:2px;color:var(--ink-soft);">${escHtml(nedenMetni)}</div>` : ''}</td></tr>`;
  }).join("");
  // Öğretmenler arası "adalet" gösterge amaçlı bu özette de SADECE esnek
  // (sabit hedefi olmayan) öğretmenler üzerinden, ama Genel Toplam'a göre
  // hesaplanıyor — bkz. scheduler.js scheduleQualityScore içindeki aynı
  // mantığın (ve gerekçesinin, kullanıcı bulgusu: şeflik görevi olmayan bir
  // öğretmen sadece ders saati eşitlenince bile Genel Toplamda geride
  // kalıyordu) ayrıntılı açıklaması.
  const fairnessHoursNow = S.teachers.filter(t => t.hoursMode !== "exact").map(t => teacherTotalHours(t.id));
  const spreadNow = fairnessHoursNow.length ? Math.max(...fairnessHoursNow) - Math.min(...fairnessHoursNow) : 0;
  return `
  <div class="card no-print">
    <h2>Programlar</h2>
    ${programSeciciWidget()}
    <p class="small">Sistem tek denemeyle yetinmiyor — onlarca farklı sıralama/kombinasyon deneyip <b>en az boşta ders bırakan, en dengeli saat dağıtan</b> sonucu seçiyor. Bu birkaç saniye sürebilir. 12. sınıflar için önce "Sınıflar ve Ders Atama" ekranından okula geldikleri günleri seçmeniz gerekir. Koordinatörlük saatleri de bu dağıtıma dahildir — bkz. <b>Koordinatörlük</b> sekmesi.</p>
    <p class="small"><b>"Programı Yenile"</b> artık dersliği/atölyeyi de AYNI ANDA, ayrı bir adım gerekmeden otomatik atıyor: Temel İmalat İşlemleri/İmalat Yöntemleri kendi atölyesine, diğer dersler dersliklere, bilgisayar atölyesi sadece yer kalmayınca — hepsi gün/saat aramasının bir parçası olduğu için aynı mekan aynı saatte iki derse asla verilmiyor. ("Sınıflar ve Ders Atama"daki Mekan/Atölye kutucuklarından bir dersi ELLE belirli bir mekana sabitlerseniz, o seçime dokunulmaz.) Sonucu <b>Derslik Dağılım Çizelgesi</b>'nden görüp yazdırabilirsiniz. (Not: kilitlediğiniz hücreler "Programı Yenile" ile hiç değişmediği için yeni derslik ataması da onlara işlemez — yeni mekanın uygulanması için önce o hücrenin kilidini açmanız gerekir.)</p>
    <div class="row" style="max-width:620px"><button class="btn primary" onclick="refreshProgram()">Programı Yenile (baştan farklı kombinasyonla dağıt)</button>
    <button class="btn danger" onclick="resetAll()">Tüm Dağıtımı Sıfırla</button></div>
    <p class="small" style="margin-top:14px;">Boş bir hücreye tıklayın: ders ekleyin ya da o saati boşta kilitleyin. Dolu bir hücreye tıklayın: dersi kilitleyin ya da kaldırın. Bir öğretmenin programında birden fazla hücrede aynı anda işlem yapmak için o öğretmenin başlığındaki <b>Çoklu Seçim</b>'i açın: ardışık olmayan saatleri (ör. 2. ve 5.) tek tek tıklayarak seçime ekleyip <b>Uygula</b> ile toplu işleyin, ya da basılı tutup sürükleyerek bitişik bir aralığı (ör. 2-3-4-5) tek hamlede seçin — aralığı bırakınca işlem penceresi otomatik açılır.</p>
    <div style="margin-bottom:10px;">${hoursSummary}</div>
    <div class="row" style="flex-wrap:wrap;margin-bottom:6px;">
      <span class="small" style="align-self:center;font-weight:600;">Ekranda göster:</span>
      ${sekmeDropdown("programlar-ogretmen", secenekler, activeProgramlarOgretmenId, "selectProgramlarOgretmen('{v}')")}
    </div>
  </div>
  <div class="card no-print">
    <h2>Öğretmen Haftalık Saat Kontrolü (Genel Toplam, adalet hedefi: en fazla 2 saat fark)</h2>
    <p class="small">"Ders Saati" SADECE gerçek sınıflara anlatılan dersleri sayar — Koordinatörlük, idari/şeflik (Planlama Bakım Onarım) ve Rehberlik ayrı sütunlarda gösterilip Genel Toplam'a eklenir. Asgari hedef/Durum SADECE ders saatine bakar (yönetmelik zorunluluğu — idari/Rehberlik buraya sayılmaz), ama öğretmenler arası <b>adalet karşılaştırması Genel Toplam'a</b> bakar (Rehberlik ayrıca otomatik dağıtıma hiç dahil edilmez, boş bir hücreye elle eklenir): şeflik görevi olmayan bir öğretmenin bu farkı kapatmasının tek yolu daha fazla ders saati olduğu için, motor otomatik olarak buna yönelir. Alan/Atölye Şefliği gibi sabit ("tam X saat") bir hedefi olan öğretmenler bu adalet karşılaştırmasına hiç dahil edilmez. Esnek (sabit hedefi olmayan) öğretmenler arasında en yüksek ile en düşük Genel Toplam arasındaki fark şu an: <b>${spreadNow} saat</b> ${spreadNow <= 2 ? '(uygun)' : '(hedefin üzerinde — "Programı Yenile" ile yeniden dengelenebilir)'}${spreadNow > 2 ? `<br><span style="color:var(--warn);">${escHtml(diagnoseSpreadBlock())}</span>` : ''}</p>
    <table><tr><th>Öğretmen</th><th>Ders Saati (fiili)</th><th>Koordinatörlük Saati</th><th>İdari/Şeflik Saati</th><th>Rehberlik Saati</th><th>Genel Toplam</th><th>Hedef</th><th>Durum</th></tr>${teacherRows}</table>
  </div>
  <div class="card no-print">${belgeAracCubugu(dosyaAdi, true, "indirProgramlarScheduleExcel")}</div>
  <div class="print-area">${body}</div>`;
}
function toggleMultiSelectFor(teacherId) {
  if (multiSelectMode && activeTeacherId === teacherId) {
    multiSelectMode = false;
  } else {
    activeTeacherId = teacherId;
    multiSelectMode = true;
  }
  selectedTeacherCells.clear();
  renderMain();
}

/* ---- Öğretmen programı — doğrudan düzenleme (hücreye tıklayınca) ---- */
function renderEditableTeacherGrid(teacherId) {
  const t = teacherById(teacherId);
  if (!t) return `<p class="small">Öğretmen seçin.</p>`;
  const grid = teacherWeeklySchedule(teacherId);
  const legend = Object.keys(GRADE_COLORS).map(grade =>
    `<span style="display:inline-flex;align-items:center;gap:5px;margin-right:12px;font-size:11.5px;">
      <span class="grade-swatch grade-cell-${grade}"></span>${GRADE_COLORS[grade].label}
    </span>`
  ).join("");
  const gridMultiSelect = multiSelectMode && activeTeacherId === teacherId;
  let html = `<div class="no-print" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
    <h2 style="margin:0;">${t.name} Haftalık Programı</h2>
    <div style="display:flex;gap:6px;align-items:center;">
      <button class="btn ${gridMultiSelect ? 'primary' : ''}" style="padding:4px 9px;font-size:11px;" onclick="toggleMultiSelectFor('${teacherId}')">${gridMultiSelect ? '✓ Çoklu Seçim Açık' : 'Çoklu Seçim'}</button>
      ${gridMultiSelect && selectedTeacherCells.size > 0 ? `<button class="btn primary" style="padding:4px 9px;font-size:11px;" onclick="applySelectedCells('${teacherId}')">Uygula (${selectedTeacherCells.size})</button><button class="btn" style="padding:4px 9px;font-size:11px;" onclick="clearSelection()">Seçimi Temizle</button>` : ``}
    </div>
  </div>
  <div class="print-only" style="text-align:center;margin-bottom:22px;">
    <div style="font-size:24px;font-weight:700;letter-spacing:.3px;">${escHtml(t.name.toLocaleUpperCase("tr-TR"))}</div>
    <div style="font-size:14px;color:#333;margin-top:10px;">Haftalık Ders Programı</div>
  </div>
  <div class="no-print" style="margin:8px 0 10px;">${legend}</div>`;
  html += `<table class="sched-table"><tr><th>Saat</th>${DAYS.map(d => `<th>${d}</th>`).join("")}</tr>`;
  for (let h = 0; h < S.hoursPerDay; h++) {
    html += `<tr><td class="small" style="text-align:center;">${h + 1}</td>`;
    DAYS.forEach((d, day) => {
      const cell = grid[day + "_" + h];
      const blocked = S.teacherBlockedSlots[teacherBlockKey(teacherId, day, h)];
      const off = isTeacherOffAt(teacherId, day, h);
      const selKey = day + "_" + h;
      const selected = gridMultiSelect && selectedTeacherCells.has(selKey);
      const selStyle = selected ? "outline:2px solid var(--navy);outline-offset:-2px;" : "";
      const eventAttrs = gridMultiSelect
        ? `onmousedown="startCellDrag(event,${day},${h})" onmouseenter="continueCellDrag(${day},${h})" ondragstart="return false"`
        : `onclick="openTeacherCellModal('${teacherId}',${day},${h})"`;
      if (cell) {
        const course = courseById(cell.courseId);
        const cls = classById(cell.classId);
        const isKoord = cell.courseId === KOORD_COURSE_ID;
        const gradeCls = isKoord ? "grade-cell-koord" : "grade-cell-" + (cls ? cls.grade : 0);
        const odaAdlari = (cell.roomIds || []).map(rid => { const r = roomById(rid); return r ? r.name : null; }).filter(Boolean);
        html += `<td><div class="sched-cell filled ${gradeCls}" style="${selStyle}" ${eventAttrs}>
          <div class="c1">${isKoord ? 'Koordinatörlük' : (course ? course.name : '?')}${cell.locked ? ' 🔒' : ''}</div>
          <div class="c2">${isKoord ? (cell.isletme || 'İşletme belirlenmedi') : (cls ? cls.name : '')}</div>
          ${odaAdlari.length ? `<div class="c2" style="font-size:9.5px;opacity:.75;">${escHtml(odaAdlari.join(", "))}</div>` : ''}
        </div></td>`;
      } else if (off) {
        html += `<td><div class="sched-cell" style="background:var(--panel-2);">
          <div class="c2" style="text-align:center;">İzinli</div>
        </div></td>`;
      } else if (blocked) {
        html += `<td><div class="sched-cell" style="background:var(--panel-3);${selStyle}" ${eventAttrs}>
          <div class="c2" style="text-align:center;">Kilitli · Boş</div>
        </div></td>`;
      } else {
        html += `<td><div class="sched-cell" style="${selStyle}" ${eventAttrs}></div></td>`;
      }
    });
    html += "</tr>";
  }
  html += `</table>`;
  return html;
}

/* ---- Çoklu seçim (öğretmen programı) ---- */
function toggleMultiSelect() {
  multiSelectMode = !multiSelectMode;
  selectedTeacherCells.clear();
  renderMain();
}
function clearSelection() {
  selectedTeacherCells.clear();
  renderMain();
}
// Önceden her tek tıklama (sürüklemeden, sadece bas-bırak) seçimi TAMAMEN
// SIFIRLAYIP o tek hücreyle hemen toplu işlem penceresini açıyordu —
// birbirini takip etmeyen birkaç saati (ör. 2. ve 5.) teker teker
// tıklayarak biriktirmek mümkün değildi, her tıklama "tek tek" işlem
// açtırıyordu (kullanıcı bulgusu). Artık GERÇEK bir sürükleme (basılı
// tutup başka hücreye geçmek) hâlâ o aralığı seçip bırakınca otomatik
// pencereyi açıyor (hızlı/bitişik seçim için) — ama sürüklemeden yapılan
// tek bir tıklama artık sadece o hücreyi MEVCUT seçime ekliyor/çıkarıyor,
// pencereyi hemen açmıyor; biriktirilen seçim üstteki "Uygula" butonuyla
// (applySelectedCells) işleme alınıyor.
let isDragging = false;
let dragAnchorKey = null;
let dragMoved = false;
let dragAdding = true;
function startCellDrag(e, day, hour) {
  if (e && e.preventDefault) e.preventDefault();
  isDragging = true;
  dragMoved = false;
  dragAnchorKey = day + "_" + hour;
  dragAdding = !selectedTeacherCells.has(dragAnchorKey);
}
function continueCellDrag(day, hour) {
  if (!isDragging) return;
  dragMoved = true;
  const key = day + "_" + hour;
  if (dragAdding) { selectedTeacherCells.add(dragAnchorKey); selectedTeacherCells.add(key); }
  else { selectedTeacherCells.delete(dragAnchorKey); selectedTeacherCells.delete(key); }
  renderMain();
}
function endCellDrag() {
  if (!isDragging) return;
  isDragging = false;
  if (!multiSelectMode) { dragAnchorKey = null; return; }
  if (!dragMoved) {
    if (dragAdding) selectedTeacherCells.add(dragAnchorKey); else selectedTeacherCells.delete(dragAnchorKey);
    dragAnchorKey = null;
    renderMain();
    return;
  }
  dragAnchorKey = null;
  if (selectedTeacherCells.size === 0) return;
  if (activeTab === "ogretmen") {
    openOffBulkModal(activeOffTeacherId);
  } else if (activeTab === "programlar") {
    openBulkActionModal(activeTeacherId);
  }
}
function applySelectedCells(teacherId) {
  if (selectedTeacherCells.size === 0) return;
  if (activeTab === "ogretmen") openOffBulkModal(activeOffTeacherId);
  else openBulkActionModal(teacherId);
}
function selectedDayHours() {
  return Array.from(selectedTeacherCells).map(k => {
    const [day, hour] = k.split("_").map(Number);
    return { day, hour };
  });
}
function bulkBlockEmpty(teacherId) {
  selectedDayHours().forEach(({ day, hour }) => {
    if (isTeacherOffAt(teacherId, day, hour)) return;
    const cell = findTeacherCell(teacherId, day, hour);
    if (cell) return;
    S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)] = true;
  });
  selectedTeacherCells.clear();
  save(); renderMain();
}
function bulkUnblock(teacherId) {
  selectedDayHours().forEach(({ day, hour }) => {
    delete S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)];
  });
  selectedTeacherCells.clear();
  save(); renderMain();
}
function bulkLockFilled(teacherId) {
  selectedDayHours().forEach(({ day, hour }) => {
    const cell = findTeacherCell(teacherId, day, hour);
    if (cell) cell.locked = true;
  });
  selectedTeacherCells.clear();
  save(); renderMain();
}
function bulkUnlockFilled(teacherId) {
  selectedDayHours().forEach(({ day, hour }) => {
    const cell = findTeacherCell(teacherId, day, hour);
    if (cell) cell.locked = false;
  });
  selectedTeacherCells.clear();
  save(); renderMain();
}
function bulkRemoveFilled(teacherId) {
  if (!confirm("Seçili dolu hücrelerdeki dersler kaldırılsın mı?")) return;
  selectedDayHours().forEach(({ day, hour }) => {
    const cell = findTeacherCell(teacherId, day, hour);
    if (cell) delete S.schedule[scheduleKey(cell.classId, day, hour)];
  });
  selectedTeacherCells.clear();
  save(); renderMain();
}
function bulkAddCourseToSelected(teacherId) {
  const sel = document.getElementById('bulk-assignment');
  if (!sel || !sel.value) { alert("Geçerli bir ders seçin."); return; }
  const [classId, assignmentId] = sel.value.split("|");
  const cls = classById(classId);
  const a = cls.assignments.find(x => x.id === assignmentId);
  if (!a) { alert("Geçerli bir ders seçin."); return; }
  let placed = 0;
  const skipped = [];
  selectedDayHours().forEach(({ day, hour }) => {
    if (findTeacherCell(teacherId, day, hour)) { skipped.push(`${DAYS[day]} ${hour + 1}. saat (dolu)`); return; }
    if (isTeacherOffAt(teacherId, day, hour)) { skipped.push(`${DAYS[day]} ${hour + 1}. saat (izinli)`); return; }
    if (S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)]) { skipped.push(`${DAYS[day]} ${hour + 1}. saat (kilitli-boş)`); return; }
    if (!isClassFree(classId, day, hour)) { skipped.push(`${DAYS[day]} ${hour + 1}. saat (sınıfın başka dersi var)`); return; }
    const key = scheduleWriteKey(classId, a.id, day, hour);
    if (!areRoomsFree(a.roomIds, day, hour, key)) { skipped.push(`${DAYS[day]} ${hour + 1}. saat (mekan dolu)`); return; }
    S.schedule[key] = { day, hour, classId, assignmentId: a.id, courseId: a.courseId, teacherIds: [teacherId], roomIds: (a.roomIds || []).slice() };
    placed++;
  });
  selectedTeacherCells.clear();
  save(); closeModal(); renderMain();
  if (skipped.length > 0) { alert(`${placed} hücreye eklendi. ${skipped.length} hücre atlandı:\n` + skipped.join("\n")); }
}

function eligibleOpenAssignmentsForTeacher(teacherId) {
  const list = [];
  S.classes.forEach(cls => {
    cls.assignments.forEach(a => {
      if (!(a.eligibleTeacherIds || []).includes(teacherId)) return;
      const course = courseById(a.courseId);
      if (!course) return;
      const placed = Object.values(S.schedule).filter(c => c.classId === cls.id && c.assignmentId === a.id).length;
      if (placed >= course.hours) return;
      list.push({ cls, assignment: a, course });
    });
  });
  return list;
}

function openBulkActionModal(teacherId) {
  const t = teacherById(teacherId);
  const cells = selectedDayHours();
  const emptyCells = cells.filter(({ day, hour }) => !findTeacherCell(teacherId, day, hour) && !S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)] && !isTeacherOffAt(teacherId, day, hour));
  const filledCells = cells.filter(({ day, hour }) => !!findTeacherCell(teacherId, day, hour));
  const blockedCells = cells.filter(({ day, hour }) => !!S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)]);
  const openList = eligibleOpenAssignmentsForTeacher(teacherId);
  const courseOptions = openList.map(({ cls, assignment, course }) =>
    `<option value="${cls.id}|${assignment.id}">${cls.name} — ${course.name}</option>`
  ).join("");
  const root = document.getElementById("modal-root");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this){ closeModal(); }">
      <div class="modal" style="width:420px;">
        <h3>${t.name} · ${cells.length} hücre seçili</h3>
        <p class="small">Boş: ${emptyCells.length} · Dolu: ${filledCells.length} · Kilitli-boş: ${blockedCells.length}</p>
        ${emptyCells.length > 0 ? `
        <div style="border-top:1px solid var(--line);padding-top:8px;margin-top:8px;">
          <label>Seçili boş hücrelere ders ekle (${emptyCells.length} hücre)</label>
          <select id="bulk-assignment" style="width:100%">${courseOptions || '<option value="">Bu öğretmen için açık ders yok</option>'}</select>
          <div class="row"><button class="btn primary" onclick="bulkAddCourseToSelected('${teacherId}')">Seçili Boşlara Ekle</button></div>
          <div class="row"><button class="btn" onclick="bulkBlockEmpty('${teacherId}'); closeModal();">Seçili Boşları Kilitle</button></div>
        </div>` : ``}
        ${blockedCells.length > 0 ? `
        <div style="border-top:1px solid var(--line);padding-top:8px;margin-top:8px;">
          <div class="row"><button class="btn" onclick="bulkUnblock('${teacherId}'); closeModal();">Kilitli-Boşların Kilidini Kaldır (${blockedCells.length})</button></div>
        </div>` : ``}
        ${filledCells.length > 0 ? `
        <div style="border-top:1px solid var(--line);padding-top:8px;margin-top:8px;">
          <div class="row"><button class="btn" onclick="bulkLockFilled('${teacherId}'); closeModal();">Dolu Olanları Kilitle (${filledCells.length})</button></div>
          <div class="row"><button class="btn" onclick="bulkUnlockFilled('${teacherId}'); closeModal();">Dolu Olanların Kilidini Kaldır</button></div>
          <div class="row"><button class="btn danger" onclick="bulkRemoveFilled('${teacherId}'); closeModal();">Dolu Olanları Kaldır</button></div>
        </div>` : ``}
        <div class="row"><button class="btn" onclick="closeModal()">Kapat (seçim kalsın)</button></div>
      </div>
    </div>`;
}

function openTeacherCellModal(teacherId, day, hour) {
  const t = teacherById(teacherId);
  const bKey = teacherBlockKey(teacherId, day, hour);
  const cell = findTeacherCell(teacherId, day, hour);
  const blocked = S.teacherBlockedSlots[bKey];
  const root = document.getElementById("modal-root");

  if (cell && cell.courseId === KOORD_COURSE_ID) {
    // İşletme henüz belirlenmemiş bir koordinatörlük bloğu varsa, işletme
    // belli olduğunda burada ELLE EKLENİP ÇIKARILMADAN doğrudan bu hücreden
    // atanabilsin diye bir seçici gösteriliyor (kullanıcı isteği).
    const isletmeDuzenleHtml = S.isletmeler.length ? `
          <div style="border-top:1px solid var(--line);padding-top:8px;margin-top:8px;">
            <label>${cell.isletme ? "İşletmeyi değiştir" : "İşletmeyi belirle"}</label>
            <select id="tgrid-isletme-duzenle" style="width:100%">
              <option value="">İşletme seçin</option>
              ${S.isletmeler.map(isl => `<option value="${isl.id}">${escHtml(isl.name)}</option>`).join("")}
            </select>
            <div class="row"><button class="btn primary" onclick="teacherGridSetKoordIsletme('${cell.classId}','${cell.assignmentId}')">Kaydet</button></div>
          </div>` : ``;
    root.innerHTML = `
      <div class="modal-bg" onclick="if(event.target===this) closeModal()">
        <div class="modal">
          <h3>${t.name} · ${DAYS[day]} · ${hour + 1}. saat</h3>
          <p class="small"><b>Koordinatörlük</b> — ${escHtml(cell.isletme || 'işletme belirlenmedi')}</p>
          ${isletmeDuzenleHtml}
          <div class="row">
            ${cell.locked
              ? `<button class="btn" onclick="teacherGridToggleKoordLock('${cell.classId}','${cell.assignmentId}')">Kilidi Kaldır</button>`
              : `<button class="btn" onclick="teacherGridToggleKoordLock('${cell.classId}','${cell.assignmentId}')">Kilitle</button>`}
            <button class="btn danger" onclick="teacherGridRemoveCell('${cell.classId}',${day},${hour},'${cell.assignmentId}')">Kaldır</button>
          </div>
          <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
        </div>
      </div>`;
    return;
  }

  if (cell) {
    const course = courseById(cell.courseId);
    const cls = classById(cell.classId);
    root.innerHTML = `
      <div class="modal-bg" onclick="if(event.target===this) closeModal()">
        <div class="modal">
          <h3>${t.name} · ${DAYS[day]} · ${hour + 1}. saat</h3>
          <p class="small"><b>${course ? course.name : '?'}</b> — ${cls ? cls.name : '?'}<br>${cell.teacherIds.map(id => { const tt = teacherById(id); return tt ? tt.name : '?'; }).join(", ")}</p>
          <div class="row">
            ${cell.locked
              ? `<button class="btn" onclick="unlockAssignment('${cell.classId}','${cell.assignmentId}'); closeModal();">Kilidi Kaldır</button>`
              : `<button class="btn" onclick="lockAssignment('${cell.classId}','${cell.assignmentId}'); closeModal();">Kilitle</button>`}
            <button class="btn danger" onclick="teacherGridRemoveCell('${cell.classId}',${day},${hour},'${cell.assignmentId}')">Kaldır</button>
          </div>
          <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
        </div>
      </div>`;
    return;
  }

  if (blocked) {
    root.innerHTML = `
      <div class="modal-bg" onclick="if(event.target===this) closeModal()">
        <div class="modal">
          <h3>${t.name} · ${DAYS[day]} · ${hour + 1}. saat</h3>
          <p class="small">Bu saat şu anda <b>boşta kilitli</b> — dağıtım bu saate ${t.name} için hiç ders koymaz.</p>
          <div class="row"><button class="btn primary" onclick="teacherUnblockSlot('${teacherId}',${day},${hour})">Kilidi Kaldır</button></div>
          <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
        </div>
      </div>`;
    return;
  }

  const openList = eligibleOpenAssignmentsForTeacher(teacherId);
  const options = openList.map(({ cls, assignment, course }) =>
    `<option value="${cls.id}|${assignment.id}">${cls.name} — ${course.name}</option>`
  ).join("");
  const maxKoordSaat = S.hoursPerDay - hour;
  const isletmeOptions = S.isletmeler.map(isl =>
    `<option value="${isl.id}">${escHtml(isl.name)}</option>`
  ).join("");
  root.innerHTML = `
    <div class="modal-bg" onclick="if(event.target===this) closeModal()">
      <div class="modal">
        <h3>${t.name} · ${DAYS[day]} · ${hour + 1}. saat (boş)</h3>
        <label>Buraya ders ekle</label>
        <select id="tgrid-assignment" style="width:100%" onchange="renderTeacherGridPicker('${teacherId}',${day},${hour})">${options || '<option value="">Bu öğretmen için açık ders yok</option>'}</select>
        <div id="tgrid-teacher-picker"></div>
        <div class="row"><button class="btn primary" onclick="teacherGridAddCell('${teacherId}',${day},${hour})">Ekle</button></div>
        <div style="border-top:1px solid var(--line);padding-top:8px;margin-top:8px;">
          <label>Buraya koordinatörlük (işletme ziyareti) ekle</label>
          <select id="tgrid-isletme" style="width:100%">
            <option value="">İşletme seçin (henüz belli değilse boş bırakın)</option>
            ${isletmeOptions}
          </select>
          <label class="small" style="display:flex;align-items:center;gap:4px;margin-top:6px;">Kaç saat:
            <input type="number" id="tgrid-koord-saat" min="1" max="${maxKoordSaat}" value="${Math.min(KOORD_BLOCK_LEN, maxKoordSaat)}" style="width:60px">
          </label>
          <div class="row"><button class="btn primary" onclick="teacherGridAddKoordCell('${teacherId}',${day},${hour})">Koordinatörlük Ekle</button></div>
        </div>
        <div class="row"><button class="btn danger" onclick="teacherBlockSlot('${teacherId}',${day},${hour})">Bu saati boşta kilitle</button></div>
        <div class="row"><button class="btn" onclick="closeModal()">Kapat</button></div>
      </div>
    </div>`;
  renderTeacherGridPicker(teacherId, day, hour);
}
function teacherGridAddKoordCell(teacherId, day, hour) {
  const sel = document.getElementById("tgrid-isletme");
  const saatInput = document.getElementById("tgrid-koord-saat");
  let saat = parseInt(saatInput ? saatInput.value : "", 10);
  if (!Number.isFinite(saat) || saat < 1) saat = 1;
  // Kullanıcı isteği: işletme yıl başında henüz netleşmemişken de
  // Koordinatörlük eklenebilsin — işletme seçimi ZORUNLU değil, sadece
  // "Koordinatörlük" olarak eklenir, işletme belli olunca aynı hücreden
  // düzenlenir. Seçilmediyse engellemiyoruz, sadece bilgilendiriyoruz.
  const isletmeId = sel ? sel.value : "";
  const result = addManualKoordCell(teacherId, isletmeId, day, hour, saat);
  if (!result.ok) { alert(result.error); return; }
  save(); closeModal(); renderMain();
  if (result.isletmeBelirsiz) alert("Koordinatörlük eklendi — işletme seçilmedi, sadece \"Koordinatörlük\" olarak görünecek. İşletme belli olunca bu hücreyi tekrar açıp düzenleyebilirsiniz.");
}
// İşletmesiz eklenmiş (ya da işletmesi değişen) bir koordinatörlük bloğunu
// gerçek bir işletmeye taşır — blok birden çok saat (KOORD_BLOCK_LEN)
// kapsayabildiği için AYNI classId+assignmentId'ye sahip TÜM hücreler
// (sadece tıklanan tek saat değil) birlikte taşınır.
function teacherGridSetKoordIsletme(classId, assignmentId) {
  const sel = document.getElementById("tgrid-isletme-duzenle");
  if (!sel || !sel.value) { alert("Bir işletme seçin."); return; }
  const isl = isletmeById(sel.value);
  if (!isl) { alert("İşletme bulunamadı."); return; }
  const eskiHucreler = Object.entries(S.schedule).filter(([, c]) => c.classId === classId && c.assignmentId === assignmentId);
  if (eskiHucreler.length === 0) { alert("Hücre bulunamadı."); return; }
  const yeniClassId = "isletme-" + isl.id;
  if (yeniClassId !== classId) {
    for (const [, c] of eskiHucreler) {
      if (!isClassFree(yeniClassId, c.day, c.hour)) { alert(`${DAYS[c.day]} · ${c.hour + 1}. saat "${isl.name}" işletmesinde zaten dolu.`); return; }
    }
  }
  if (!classById(yeniClassId)) {
    S.classes.push({ id: yeniClassId, name: isl.name, grade: 0, dal: "KOORD", excludeFromDistribution: true, maxTeachersPerCourse: 1, assignments: [] });
  }
  eskiHucreler.forEach(([k, c]) => {
    delete S.schedule[k];
    S.schedule[scheduleKey(yeniClassId, c.day, c.hour)] = Object.assign({}, c, { classId: yeniClassId, isletme: isl.name });
  });
  save(); closeModal(); renderMain();
}
// Kullanıcı isteği: diğer tüm ders hücrelerinde olduğu gibi Koordinatörlük
// hücrelerinde de Kilitle/Kilidi Kaldır seçeneği bulunsun — tutarlılık için.
// (Not: Koordinatörlük zaten "excludeFromDistribution" sınıfında olduğu
// için "Programı Yenile" bu hücrelere hiç dokunmuyor, kilit durumundan
// bağımsız olarak — bkz. distributeAllBestAsync. Yani bu kilit, dağıtım
// motorunu etkilemez; sadece 🔒 işaretini ve görsel/anlamsal tutarlılığı
// kontrol eder.) Blok birden çok saat kapsayabildiği için AYNI classId+
// assignmentId'ye sahip TÜM hücreler birlikte kilitlenir/kilidi açılır.
function teacherGridToggleKoordLock(classId, assignmentId) {
  const hucreler = Object.values(S.schedule).filter(c => c.classId === classId && c.assignmentId === assignmentId);
  if (hucreler.length === 0) return;
  const yeniDurum = !hucreler[0].locked;
  hucreler.forEach(c => { c.locked = yeniDurum; });
  save(); closeModal(); renderMain();
}

function renderTeacherGridPicker(teacherId, day, hour) {
  const sel = document.getElementById("tgrid-assignment");
  const el = document.getElementById("tgrid-teacher-picker");
  if (!sel || !el) return;
  if (!sel.value) { el.innerHTML = ""; return; }
  const [classId, assignmentId] = sel.value.split("|");
  const cls = classById(classId);
  const a = cls.assignments.find(x => x.id === assignmentId);
  if (!a) return;
  const checks = (a.eligibleTeacherIds || []).map(tid => {
    const t = teacherById(tid);
    const free = (tid === teacherId) ? true : isTeacherFreeAt(tid, day, hour);
    const checked = (tid === teacherId) ? true : false;
    return `<label style="display:block;font-size:12px;margin:4px 0;${free ? '' : 'color:var(--warn);'}">
      <input type="checkbox" class="tgrid-t-check" value="${tid}" ${checked ? 'checked' : ''} ${(tid === teacherId || !free) ? 'disabled' : ''}> ${t ? t.name : '?'} ${free ? '' : ' (müsait değil)'}
    </label>`;
  }).join("") || '<p class="small">Havuzda öğretmen yok.</p>';
  el.innerHTML = `<label>Kim girecek (gerekli: ${a.teacherCount || 0})</label>${checks}<input type="hidden" id="tgrid-fixed-teacher" value="${teacherId}">`;
}

function teacherGridAddCell(teacherId, day, hour) {
  const sel = document.getElementById("tgrid-assignment");
  if (!sel || !sel.value) { alert("Geçerli bir ders seçin."); return; }
  const [classId, assignmentId] = sel.value.split("|");
  const cls = classById(classId);
  const a = cls.assignments.find(x => x.id === assignmentId);
  if (!a) { alert("Geçerli bir ders seçin."); return; }
  const checked = Array.from(document.querySelectorAll(".tgrid-t-check:checked")).map(el => el.value);
  if (!checked.includes(teacherId)) checked.push(teacherId);
  const key = scheduleWriteKey(classId, a.id, day, hour);
  if (!isClassFree(classId, day, hour)) { alert("Bu saatte sınıfın başka bir dersi var."); return; }
  if (!areRoomsFree(a.roomIds, day, hour, key)) { alert("Bu saatte seçili mekan(lar)dan biri kullanılıyor."); return; }
  S.schedule[key] = { day, hour, classId, assignmentId: a.id, courseId: a.courseId, teacherIds: checked, roomIds: (a.roomIds || []).slice(), locked: true };
  save(); closeModal(); renderMain();
}
function teacherGridRemoveCell(classId, day, hour, assignmentId) {
  delete S.schedule[scheduleWriteKey(classId, assignmentId, day, hour)];
  save(); closeModal(); renderMain();
}
function teacherBlockSlot(teacherId, day, hour) {
  S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)] = true;
  save(); closeModal(); renderMain();
}
function teacherUnblockSlot(teacherId, day, hour) {
  delete S.teacherBlockedSlots[teacherBlockKey(teacherId, day, hour)];
  save(); closeModal(); renderMain();
}
function closeModal() { document.getElementById("modal-root").innerHTML = ""; }
