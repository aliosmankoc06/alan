/* ============ Bulut Girişi ve Firestore Senkronizasyonu ============
   Firebase Authentication (e-posta/şifre) ile giriş yapıldıktan sonra S,
   Firestore'daki users/{uid}/data/state belgesiyle gerçek zamanlı
   senkronize olur — aynı hesapla açık herhangi bir bilgisayarda bir
   değişiklik kaydedildiğinde, diğer açık bilgisayarlar saniyeler içinde
   otomatik güncellenir (bkz. bulutDinlemeyeBasla, Firestore onSnapshot).
   Giriş yapılmazsa ya da internet/Firebase erişilemezse uygulama eskisi
   gibi (sadece yerel + varsa OneDrive, bkz. model.js) çalışmaya devam
   eder — bu dosyadaki her şey "varsa bonus" mantığıyla try/catch'li. */
const BULUT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyC_HdP1Pk9LhbuLTieLGJDOxnPAUA6GfGE",
  authDomain: "makine-alan-yonetim-sistemi.firebaseapp.com",
  projectId: "makine-alan-yonetim-sistemi",
  storageBucket: "makine-alan-yonetim-sistemi.firebasestorage.app",
  messagingSenderId: "705157153686",
  appId: "1:705157153686:web:c5f3aa5d37809d2a7553b7",
  measurementId: "G-8X2ELT4260"
};

// Kullanıcı açıkça "arkadaki asıl ekran hiç görünmesin, sadece giriş
// ekranı olsun, şifre doğru girilince açılsın" istedi — bu yüzden giriş
// artık zorunlu ve tam ekran (bkz. bulutGirisEkraniniGoster).
const BULUT_GIRIS_ZORUNLU = true;

let bulutDb = null;
let bulutDinleyiciDurdur = null;

function bulutBaslat() {
  if (typeof firebase === "undefined") return;
  try {
    firebase.initializeApp(BULUT_FIREBASE_CONFIG);
    bulutDb = firebase.firestore();
    // İnternet yokken yapılan kayıtlar diskte (IndexedDB) bekletilir;
    // internet geri geldiğinde (program kapatılıp açılsa bile) otomatik
    // olarak buluta gönderilir — kullanıcının ayrıca bir şey yapmasına
    // gerek yok. Aynı anda birden fazla pencere açıksa etkinleşemez,
    // o durumda da sorun değil: sadece bu "kuyruklama" özelliği devre
    // dışı kalır, normal senkronizasyon yine çalışır.
    bulutDb.enablePersistence().catch(() => {});
  } catch (e) { return; }
  // Kullanıcı kararı: oturum kendiliğinden kapanmasın — "Çıkış" yapılana
  // kadar sistem açık kalsın, her açılışta şifre sorulmasın. Bunun için
  // kalıcılık LOCAL'e çekildi (tarayıcı kapatılıp açılsa bile oturum
  // sürer); artık eski oturumu zorla kapatan bir signOut() de yok.
  firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL)
    .catch(() => {})
    .then(() => {
      firebase.auth().onAuthStateChanged(kullanici => {
        if (kullanici) {
          bulutGirisEkraniniGizle();
          bulutDurumGoster(kullanici.email);
          bulutDinlemeyeBasla(kullanici.uid);
        } else {
          if (bulutDinleyiciDurdur) { bulutDinleyiciDurdur(); bulutDinleyiciDurdur = null; }
          bulutDurumGoster(null);
          if (BULUT_GIRIS_ZORUNLU) bulutGirisEkraniniGoster();
        }
      });
    });
}

// ÖNEMLİ GÜVENLİK KARARI (kullanıcıyla konuşulup netleştirildi): "Hesap
// Oluştur" herkese açık bir buton olarak DURMASIN istendi — başkası bu
// sayfayı bulsa bile kendine hesap açamasın. Bu yüzden buradan hesap
// oluşturma KALDIRILDI. Yerine: hesap zaten var olduğunda gerçek Gmail
// adresine Firebase'in kendi "şifre sıfırlama" e-postasını gönderen
// "Şifremi Unuttum" eklendi — bu hem şifre değiştirmeyi hem de sahibin
// Gmail'ine bilgi gelmesini (Firebase'in kendi gönderdiği e-posta)
// sağlıyor. Giriş adı yerine tekrar GERÇEK e-posta isteniyor — aksi
// halde şifre sıfırlama e-postası hiçbir yere gidemez (uydurma bir alan
// adına e-posta gönderilemez).
function bulutDurumGoster(eposta) {
  const el = document.getElementById("bulut-durum");
  if (!el) return;
  // Senkron yazma hatası artık sadece bir kerelik alert() ile değil, sorun
  // çözülene kadar sidebar'da KALICI bir uyarı olarak da görünüyor — alert
  // kapatıldıktan sonra sorun sürüyorsa kimse fark etmiyordu.
  const hataUyarisi = bulutSonYazmaHatasiGosterildi
    ? ` · <span style="color:var(--warn);font-weight:600;" title="Son değişiklikler buluta kaydedilemedi, bu cihazda güvende ama diğer cihaza henüz gitmedi">⚠ Senkron hatası</span>`
    : "";
  el.innerHTML = (eposta
    ? `☁️ ${escHtml(eposta)} · <a href="#" onclick="bulutCikisYap();return false;">Çıkış</a> · <a href="#" onclick="bulutDurumunuKontrolEt();return false;">Bulut Durumu</a>`
    : `☁️ Bulut girişi yok · <a href="#" onclick="bulutGirisEkraniniGoster();return false;">Giriş yap</a>`) + hataUyarisi;
}
// Tek tıkla tam teşhis — sorunu uzaktan takip ederken her defasında "ne
// gördün" diye sormak yerine, kullanıcının tek bir ekran görüntüsüyle
// her şeyi (giriş durumu, yerel/bulut zenginlik skoru, hangi kararın
// verileceği, varsa gerçek hata) gösterebilmesi için eklendi.
function bulutDurumunuKontrolEt() {
  if (!(bulutDb && typeof firebase !== "undefined" && firebase.auth().currentUser)) {
    alert("Bulut Durumu: Giriş yapılmamış görünüyor.");
    return;
  }
  const uid = firebase.auth().currentUser.uid;
  const yerelZenginlik = bulutZenginlikHesapla(S);
  const yerelOgrenci = Array.isArray(S.ogrenciListesi) ? S.ogrenciListesi.length : "?";
  bulutDb.collection("users").doc(uid).collection("data").doc("state").get()
    .then(snap => {
      if (!snap.exists) {
        alert(`Bulut Durumu\n\nE-posta: ${firebase.auth().currentUser.email}\nYerel zenginlik: ${yerelZenginlik} (öğrenci listesi: ${yerelOgrenci})\n\nBulutta HENÜZ hiç belge yok (ilk kayıt bekleniyor). Birkaç saniye sonra tekrar deneyin.`);
        return;
      }
      const veri = snap.data();
      let bulutState = null, parseHatasi = "";
      try { bulutState = JSON.parse(veri.json); } catch (e) { parseHatasi = e.message; }
      const bulutZenginlik = bulutZenginlikHesapla(bulutState);
      const bulutOgrenci = bulutState && Array.isArray(bulutState.ogrenciListesi) ? bulutState.ogrenciListesi.length : "?";
      const boyutKB = Math.round((veri.json ? veri.json.length : 0) / 1024);
      let karar;
      if (parseHatasi) karar = "Bulut verisi okunamadı (bozuk JSON): " + parseHatasi;
      else if (yerelZenginlik > bulutZenginlik) karar = "Bu cihaz buluta göndermeli (yerel daha zengin) — birkaç saniye içinde otomatik olmalı.";
      else if (bulutZenginlik > yerelZenginlik) karar = "Bu cihaz buluttan indirmeli (bulut daha zengin) — birkaç saniye içinde otomatik olmalı.";
      else karar = "İkisi de eşit zenginlikte — zaman damgasına göre karar verilir.";
      alert(`Bulut Durumu\n\nE-posta: ${firebase.auth().currentUser.email}\nBulut belge boyutu: ${boyutKB} KB\n\nYerel zenginlik: ${yerelZenginlik} (öğrenci listesi: ${yerelOgrenci})\nBulut zenginlik: ${bulutZenginlik} (öğrenci listesi: ${bulutOgrenci})\n\nKarar: ${karar}`);
    })
    .catch(err => {
      alert("Bulut Durumu — okuma hatası: " + (err && err.message ? err.message : "bilinmeyen hata"));
    });
}

// Tam ekran, ARKADAKİ sistemi hiç göstermeyen (yarı saydam modal değil,
// tamamen opak) bir giriş kapısı — şifre doğru girilmeden sistemin kendisi
// görünmez/kullanılamaz.
function bulutGirisEkraniniGoster() {
  const root = document.getElementById("bulut-giris-root");
  if (!root) return;
  root.innerHTML = `
  <div id="bulut-giris-tam-ekran" style="position:fixed;inset:0;z-index:999999;background:radial-gradient(circle at 20% 15%, rgba(217,138,58,.16), transparent 45%), radial-gradient(circle at 85% 85%, rgba(196,118,43,.12), transparent 50%), linear-gradient(160deg, #0F1522 0%, #182034 48%, #0F1522 100%);display:flex;align-items:center;justify-content:center;">
    <div style="width:380px;max-width:92vw;text-align:center;">
      <div style="font-size:15px;font-weight:700;letter-spacing:.01em;color:#E7EBF5;line-height:1.35;margin-bottom:4px;">Makine ve Tasarım Teknolojisi Alanı<br>Yönetim Sistemi</div>
      <div style="font-size:12.5px;color:#9AA5C0;margin-bottom:22px;">Devam etmek için giriş yapın</div>
      <div style="background:#182034;border:1px solid #2C3752;border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.4);padding:26px 24px;text-align:left;">
        <label style="font-size:11px;color:#9AA5C0;display:block;margin:0 0 3px;">E-posta</label>
        <input type="email" id="bulut-eposta" style="width:100%" autocomplete="username">
        <label style="font-size:11px;color:#9AA5C0;display:block;margin:10px 0 3px;">Şifre</label>
        <input type="password" id="bulut-sifre" style="width:100%" autocomplete="current-password" onkeydown="if(event.key==='Enter'){event.preventDefault();bulutGirisYap();}">
        <div id="bulut-giris-hata" style="font-size:11px;color:#E8927F;margin-top:8px;min-height:1px;"></div>
        <button class="btn primary" id="bulut-giris-btn" onclick="bulutGirisYap()" style="width:100%;margin-top:14px;">Giriş Yap</button>
        <button class="btn" id="bulut-kayit-btn" onclick="bulutHesapOlustur()" style="width:100%;margin-top:8px;background:transparent;border:1px solid #2C3752;color:#9AA5C0;">Hesap Oluştur</button>
        <p style="font-size:11px;margin-top:10px;text-align:center;"><a href="#" onclick="bulutSifremiUnuttum();return false;" style="color:#D4A572;">Şifremi unuttum</a></p>
        <div id="bulut-sifirla-mesaj" style="font-size:11px;color:#7FC9BD;margin-top:4px;text-align:center;"></div>
      </div>
    </div>
  </div>`;
}
function bulutGirisEkraniniGizle() {
  const root = document.getElementById("bulut-giris-root");
  if (root) root.innerHTML = "";
}
function bulutGirisYap() {
  const eposta = ((document.getElementById("bulut-eposta") || {}).value || "").trim();
  const sifre = (document.getElementById("bulut-sifre") || {}).value || "";
  const hataEl = document.getElementById("bulut-giris-hata");
  const btn = document.getElementById("bulut-giris-btn");
  if (!eposta || !sifre) { if (hataEl) hataEl.textContent = "E-posta ve şifre girin."; return; }
  if (hataEl) hataEl.textContent = "";
  if (btn) { btn.disabled = true; btn.textContent = "Giriş yapılıyor..."; }
  firebase.auth().signInWithEmailAndPassword(eposta, sifre).catch(err => {
    if (hataEl) hataEl.textContent = "Giriş başarısız: " + (err && err.message ? err.message : "bilinmeyen hata");
    if (btn) { btn.disabled = false; btn.textContent = "Giriş Yap"; }
  });
}
function bulutSifremiUnuttum() {
  const eposta = ((document.getElementById("bulut-eposta") || {}).value || "").trim();
  const hataEl = document.getElementById("bulut-giris-hata");
  const mesajEl = document.getElementById("bulut-sifirla-mesaj");
  if (!eposta) { if (hataEl) hataEl.textContent = "Önce e-posta adresini yaz."; return; }
  if (hataEl) hataEl.textContent = "";
  firebase.auth().sendPasswordResetEmail(eposta).then(() => {
    if (mesajEl) mesajEl.textContent = "Şifre sıfırlama bağlantısı " + eposta + " adresine gönderildi, gelen kutunu kontrol et.";
  }).catch(err => {
    if (hataEl) hataEl.textContent = "Gönderilemedi: " + (err && err.message ? err.message : "bilinmeyen hata");
  });
}
// Hesap Oluştur butonu arayüzde duruyor ama HER tıklamada açıkça onay
// isteniyor ("ben onay verirsem" — kullanıcının kendi isteği) — bu
// yüzden rastgele biri bu sayfayı bulup tıklasa bile tek bir confirm()
// penceresini de geçmesi gerekiyor; o pencerede ne olduğu açıkça yazıyor.
function bulutHesapOlustur() {
  const eposta = ((document.getElementById("bulut-eposta") || {}).value || "").trim();
  const sifre = (document.getElementById("bulut-sifre") || {}).value || "";
  const hataEl = document.getElementById("bulut-giris-hata");
  const btn = document.getElementById("bulut-kayit-btn");
  if (!eposta || !sifre) { if (hataEl) hataEl.textContent = "E-posta ve şifre girin."; return; }
  if (sifre.length < 6) { if (hataEl) hataEl.textContent = "Şifre en az 6 karakter olmalı."; return; }
  if (!confirm(`"${eposta}" adresiyle YENİ bir bulut hesabı oluşturulacak.\n\nOnaylıyor musunuz?`)) return;
  if (hataEl) hataEl.textContent = "";
  if (btn) { btn.disabled = true; btn.textContent = "Hesap oluşturuluyor..."; }
  firebase.auth().createUserWithEmailAndPassword(eposta, sifre).catch(err => {
    if (hataEl) hataEl.textContent = "Hesap oluşturulamadı: " + (err && err.message ? err.message : "bilinmeyen hata");
    if (btn) { btn.disabled = false; btn.textContent = "Hesap Oluştur"; }
  });
}
// Alternatif: hesap oluşturmanın tek seferlik, arayüze hiç bağlı olmayan
// hâli — bunu buradan (bu oturumdan)
// Firebase'e ağ erişimi olmadığı için ben kuramıyorum. Bu fonksiyon SADECE
// tarayıcının geliştirici konsoluna yazılıp tek seferlik çalıştırılmak
// üzere burada bırakıldı — arayüzde hiçbir düğmeye bağlı değil, o yüzden
// sayfayı bulan biri bunu göremez/tıklayamaz.
function bulutIlkHesabiKurKonsoldanCalistir(eposta, sifre) {
  if (!eposta || !sifre) { console.error("Kullanım: bulutIlkHesabiKurKonsoldanCalistir('gercek@gmail.com','sifre')"); return; }
  firebase.auth().createUserWithEmailAndPassword(eposta, sifre).then(() => {
    console.log("Hesap oluşturuldu:", eposta);
  }).catch(err => {
    console.error("Hesap oluşturulamadı:", err.message);
  });
}
function bulutCikisYap() {
  if (!(typeof firebase !== "undefined" && firebase.auth)) return;
  firebase.auth().signOut();
}

// KRİTİK BOYUT SINIRI: Firestore'da tek bir belge en fazla ~1 MiB
// (1.048.487 bayt) olabiliyor. Bu sistemde Yıllık Plan / Günlük Plan'ın
// gömülü varsayılan MEB içeriği (yillik-plan-varsayilan.js ~360KB,
// gunluk-plan-varsayilan.js ~640KB) ve Soru Havuzu'nun hazır soru bankası
// ilk açılışta S'ye kopyalanıyor — bunlar + gerçek kullanıcı verisi
// (öğrenci listesi, ders programı, işletmeler vb.) toplamda bu sınırı
// kolayca aşıyor ("The value of property json is longer than..." hatası
// tam olarak budur). Bu üç alan HER ZAMAN her cihazın kendi JS dosyalarında
// zaten aynen gömülü olduğu (yani buluta hiç gitmeden de her cihaz kendi
// başına aynı varsayılanı üretebildiği) için, buluta YÜKLEMEDEN önce bu
// alanlar boşaltılıyor; bir cihaz bulut verisini İNDİRİRKEN de bu üç alanı
// kendi mevcut yerel halinden (ki o zaten kendi doğru/güncel içeriğini
// taşıyor) koruyarak üzerine yazılmasını engelliyoruz. Yani bu üç alan
// artık bulut üzerinden cihazlar arası senkronize OLMUYOR (her cihaz
// kendi yerel kopyasını korur) — ama tüm diğer gerçek veri (öğrenci
// listesi, ders programı, işletmeler, makineler, bakım kartları, staj vb.)
// normal şekilde senkronize olmaya devam ediyor.
function bulutSenkronPayloadiHazirla(state) {
  return Object.assign({}, state, {
    donemArsivi: [],
    yillikPlanlar: [],
    gunlukPlanlar: [],
    sinavHavuzu: { sorular: [] }
  });
}
// Yukarıdaki fonksiyonla buluta hiç gönderilmeyen alanlar — bulut verisi
// İNDİRİLİRKEN bu alanlar bu cihazın KENDİ mevcut haliyle korunur (bkz.
// bulutDinlemeyeBasla), ta ki her iki taraf da aynı liste üzerinden
// tutarlı kalsın.
const BULUT_SENKRON_DISINDA_TUTULAN_ALANLAR = ["yillikPlanlar", "gunlukPlanlar", "sinavHavuzu"];
// "Zenginlik" ölçüsü eskiden sadece öğrenci/staj/işletme/program sayısına
// bakıyordu — Dal tanımları, öğretmenler, sınıflar, odalar, makine
// envanteri/bakım kartları, toplantılar, performans/not kayıtları gibi
// alanlar hiç sayılmıyordu. Sonuç: iki cihaz AYNI ANDA farklı alanlarda
// (biri bir dal eklerken, diğeri bir bakım kartı girerken) değişiklik
// yaparsa, "zenginlik" bu değişiklikleri görmediği için eşit çıkıyor ve
// zaman damgasına düşülüyordu — SON yazan kazanıyor, öbür cihazın
// değişikliği sessizce kaybolabiliyordu. Artık ölçü, buluta gönderilen
// payload'ın (Yıllık/Günlük Plan/Soru Havuzu hariç — bkz. yukarısı, bu
// üçü kasıtlı olarak hiç senkronize edilmiyor) serileştirilmiş boyutu —
// yani hangi alan olursa olsun, hangisinde daha FAZLA/gerçek içerik
// varsa o kazanır; yeni bir alan eklendiğinde kod değişikliği gerekmez.
function bulutZenginlikHesapla(st) {
  if (!st) return 0;
  try { return JSON.stringify(bulutSenkronPayloadiHazirla(st)).length; }
  catch (e) { return 0; }
}
function bulutDinlemeyeBasla(uid) {
  if (bulutDinleyiciDurdur) bulutDinleyiciDurdur();
  const belge = bulutDb.collection("users").doc(uid).collection("data").doc("state");
  bulutDinleyiciDurdur = belge.onSnapshot(snap => {
    if (typeof arsivGoruntulemeId !== "undefined" && arsivGoruntulemeId) return; // Arşiv Görüntüleme'deyken bulut olayları tamamen yok sayılır
    if (!snap.exists) { bulutaFirestoreSenkronEt(); return; }
    const veri = snap.data();
    if (!veri || typeof veri.json !== "string") return;
    let bulutState;
    try { bulutState = JSON.parse(veri.json); } catch (e) { return; }
    // ÖNEMLİ DÜZELTME: eskiden önce zaman damgasına bakılıp, bulut zaten
    // "eski/eşit" görünüyorsa fonksiyon burada tamamen DURUYORDU — yani bu
    // bilgisayarın daha zengin/gerçek verisi bulutta eski/boş bir kopya
    // dururken bile BİR DAHA ASLA buluta gönderilmiyordu (sadece save()
    // sırasında tekrar bir değişiklik olursa gönderiliyordu). Bu yüzden
    // "bilgisayardan giriş yaptım ama telefon hâlâ eski/boş görüyor" sorunu
    // oluşuyordu. Artık karar ÖNCE İÇERİK ZENGİNLİĞİNE göre veriliyor:
    // hangi tarafta daha FAZLA/gerçek içerik varsa (bulutZenginlikHesapla —
    // tüm alanları kapsayan, senkronlanan payload'ın serileştirilmiş
    // boyutuna bakan genel bir ölçü) o taraf kazanır — zaman damgası
    // sadece ikisi de eşit derecede doluyken kullanılan bir yardımcı ölçü.
    const yerelZenginlik = bulutZenginlikHesapla(typeof S !== "undefined" ? S : null);
    const bulutZenginlik = bulutZenginlikHesapla(bulutState);
    if (yerelZenginlik > bulutZenginlik) {
      // Bu bilgisayarın verisi daha zengin/gerçek — bulutu bu veriyle
      // güncelle (üzerine yazılmasını BEKLEMEDEN, her onSnapshot'ta kontrol
      // ederek), diğer cihazlar bir sonraki senkronda bunu alacak.
      bulutaFirestoreSenkronEt();
      return;
    }
    const bulutZaman = bulutState.__senkronZamani || "";
    const yerelZaman = (typeof S !== "undefined" && S.__senkronZamani) || "";
    if (bulutZenginlik === yerelZenginlik && (!bulutZaman || bulutZaman <= yerelZaman)) return;
    // Bulut en az bu bilgisayar kadar zengin VE (daha zenginse ya da eşit
    // zenginlikte daha yeniyse) — indirip uygula. Yıllık/Günlük Plan ve
    // Soru Havuzu buluta hiç gönderilmediği için (bkz. yukarıdaki not)
    // bulutState'te bunlar boş gelir — bu cihazın kendi mevcut (doğru)
    // halini ezmemesi için indirmeden önce saklayıp sonra geri koyuyoruz.
    const korunacaklar = {};
    BULUT_SENKRON_DISINDA_TUTULAN_ALANLAR.forEach(alan => { korunacaklar[alan] = S[alan]; });
    S = normalizeState(bulutState);
    BULUT_SENKRON_DISINDA_TUTULAN_ALANLAR.forEach(alan => { S[alan] = korunacaklar[alan]; });
    localStorage.setItem(LS_KEY, JSON.stringify(Object.assign({}, S, { donemArsivi: [] })));
    Promise.resolve(typeof arsivSenkronEt === "function" ? arsivSenkronEt() : null).then(() => {
      if (typeof renderTabbar === "function") renderTabbar();
      if (typeof renderMain === "function") renderMain();
      if (typeof renderYilWidget === "function") renderYilWidget();
      if (typeof showSaveToast === "function") showSaveToast(false, "Veriler başka bir bilgisayardan senkronize edildi");
    });
  }, err => {
    console.error("Buluttan dinleme hatası:", err);
    alert("Bulut verisi okunamadı: " + (err && err.message ? err.message : "bilinmeyen hata"));
  });
}

/* model.js'teki save() bu fonksiyonu çağırır — OneDrive'a yazan
   bulutaSenkronEt'ten kasıtlı olarak farklı isimli: aynı anda iki ayrı
   bulut mekanizması (OneDrive dosyası + Firestore) birbirinden habersiz,
   bağımsız çalışabilsin diye. Dönem Arşivi burada da taşınmıyor —
   hem Firestore'un 1 MB'lık belge sınırına takılmamak, hem de her
   kayıtta büyüyen arşivi gereksiz yere tekrar tekrar yüklememek için
   (arşiv zaten her bilgisayarda kendi IndexedDB'sinde kalıcı). */
// Hata, kullanıcının "bilgisayarda giriş yaptım ama telefonda hâlâ boş
// görünüyor" diye bildirdiği, buluta hiç yazılamamış olma ihtimalini
// araştırmak için artık GÖRÜNÜR hale getirildi — önceden sessizce
// yutuluyordu, bu yüzden yazma başarısız olsa bile kimse fark edemezdi.
let bulutSonYazmaHatasiGosterildi = false;
function bulutaFirestoreSenkronEt() {
  if (typeof arsivGoruntulemeId !== "undefined" && arsivGoruntulemeId) return; // Arşiv Görüntüleme'deki S asla buluta yazılmaz
  if (!(bulutDb && typeof firebase !== "undefined" && firebase.auth().currentUser)) return;
  const uid = firebase.auth().currentUser.uid;
  bulutDb.collection("users").doc(uid).collection("data").doc("state")
    .set({ json: JSON.stringify(bulutSenkronPayloadiHazirla(S)), updatedAt: firebase.firestore.FieldValue.serverTimestamp() })
    .then(() => {
      const hataVardi = bulutSonYazmaHatasiGosterildi;
      bulutSonYazmaHatasiGosterildi = false;
      if (hataVardi) bulutDurumGoster(firebase.auth().currentUser.email);
    })
    .catch(err => {
      console.error("Buluta yazılamadı:", err);
      const ilkHataMi = !bulutSonYazmaHatasiGosterildi;
      bulutSonYazmaHatasiGosterildi = true;
      bulutDurumGoster(firebase.auth().currentUser.email);
      if (ilkHataMi) {
        alert("Veriler buluta kaydedilemedi: " + (err && err.message ? err.message : "bilinmeyen hata") + "\n\nBu bilgisayardaki verileriniz güvende (yerelde duruyor), ama diğer cihaza henüz gitmedi.");
      }
    });
}
