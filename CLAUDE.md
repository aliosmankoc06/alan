# Proje notları

Bu dosya, kullanıcının (Ali Osman Koç, Alan Şefi) tekrar tekrar belirttiği ve
her yeni oturumda hatırlanması gereken kalıcı kuralları tutar.

## Yazdırma / çıktı kuralları (bütün modüller için geçerli)

- **Hiçbir tablo veya bilgi bloğu sayfa sınırında bölünmesin.** Gerekirse
  sayfa sayısı artsın, ama bir kart/tablo/imza bloğu yarısı bir sayfada
  yarısı başka sayfada kalacak şekilde kesilmesin. Kısa/sınırlı
  büyüklükteki bloklara (takvimler, meta bilgi tabloları, imza blokları,
  EK kartları) `.print-no-break` (`page-break-inside:avoid`) uygulanır.
  İSTİSNA: gerçekten uzun, satır satır akması gereken veri tabloları
  (37 haftalık yıllık plan ızgarası, öğrenci listeleri vb.) buna dahil
  EDİLMEZ — onlarda satır bütünlüğü (`tr{page-break-inside:avoid}`)
  yeterlidir, tablonun tamamını tek sayfaya sıkıştırmaya çalışmak "neredeyse
  boş sayfa" hatasını geri getirir.
- **Tablo genişlikleri tahmine bırakılmaz.** `table-layout:auto` +
  `width:100%` yazdırmada güvenilir şekilde tam genişliğe ulaşmıyor —
  sütun genişlikleri `<colgroup>` ile yüzde olarak AÇIKÇA verilir
  (`table-layout:fixed` ile). Bir değişiklik yapıldığında gerçek PDF
  üretilip (Playwright `page.pdf()`) piksel ölçümüyle doğrulanmalı —
  ekrandaki `getBoundingClientRect` ölçümü veya göz kararı yeterli değil.
- **PDF, Word, Excel ve ekran görünümü birbiriyle tutarlı olmalı.** Yeni bir
  sınıf/stil eklenince hem `src/css/app.css`'teki `@media print` bloğuna
  hem de `src/js/web-belgeler.js`'teki `webBuildWordHtml()`'in kendi
  `<style>` bloğuna aynı kuralın eklenmesi gerekir (Word, uygulamanın
  `app.css`'ini okumuyor, kendi gömülü stiline bağlı).
- Bir düzeltme yapıldığında gerçek dosya üretilip (gerçek PDF render +
  piksel ölçümü, gerçek Word HTML'i tarayıcıda açıp ekran görüntüsü)
  doğrulanmadan "düzeldi" denmemeli — bu projede birkaç kez yanlışlıkla
  "zaten düzgün görünüyor" denip kullanıcıyı haklı çıkarmıştık.
- **Yazdırılan/indirilen içerikte `display:flex` ve `display:grid`
  KULLANILMAZ.** Word'ün (`webBuildWordHtml` ile üretilen `.doc` HTML'i)
  eski HTML render motoru bu iki CSS layout modunu desteklemiyor — ekranda
  ve PDF'te (Chromium) doğru görünse bile Word'de bozuk/üst üste biner.
  Yan yana/ızgara görünümü gereken her yerde (logo-başlık-logo satırı,
  iki sütunlu tablo çiftleri, imza blokları gibi) bunun yerine gerçek
  `<table>` + `<colgroup>` kullanılır — tablo hem tarayıcıda hem PDF'te
  hem Word'de aynı görünür. (Bkz. `renderYillikPlanIcerik`'teki başlık
  satırı, `renderOnemliGunlerTablosu`, `renderYillikImzaBlogu`.) Bir
  düzeltmenin gerçekten işe yaradığını doğrulamak için SADECE PDF yetmez —
  `webBuildWordHtml()` çıktısını gerçek bir sayfada açıp ekran görüntüsü
  almadan "Word'de de düzeldi" denmemeli.

## Maarif Model yıllık plan hazırlama deseni

Türkiye Yüzyılı Maarif Modeli'ne göre yeni bir dersin yıllık planını
hazırlarken (Mesleki Gelişim Atölyesi'nde kurulan desen):

1. Kullanıcının gönderdiği resmi "Ders Bilgi Formu" (çerçeve öğretim
   programı PDF'i) BAŞTAN SONA okunur — sadece ilk birkaç sayfası değil,
   her ünitenin Öğrenme Çıktıları/Süreç Bileşenleri, Öğrenme Kanıtları
   (Ölçme ve Değerlendirme) ve Farklılaştırma bölümleri dahil.
2. **(2027 Ocak'ta ÜÇÜNCÜ kez değişti — bkz. madde 3; Uygulama
   Faaliyetleri/Etkinlikler ayrıca 2026 Aralık'ta DÖRDÜNCÜ kez değişti,
   bkz. madde 8) Haftalık ızgara 12 alt sütun taşır**
   (`MAARIF_YILLIK_ALANLAR`, views.js): Hafta (gerçek tarih aralığıyla
   birlikte), Ders Saati, Öğrenme Birimi/Modül, Konu (İçerik Çerçevesi),
   **Öğrenme Çıktısı Grubu** (tek görsel sütun, içinde iki bağımsız alan:
   Öğrenme Çıktısı + Süreç Bileşenleri), **Öğrenme Kanıtları (Ölçme
   Değerlendirme)**, **Eğilimler**, Sosyal-Duygusal Öğrenme Becerileri,
   Değerler, Okuryazarlık Becerileri, **Becerilerarası İlişkiler**,
   Belirli Gün ve Haftalar. **Farklılaştırma ızgarada YOK** — ünite başına
   bir EK kartı olarak ızgaranın hemen altında (bkz. madde 3). **Uygulama
   Faaliyetleri/Etkinlikler de artık ızgara SÜTUNU DEĞİL** — ünite
   bloğunun en altına tam genişlik bir SATIR olarak ekleniyor (bkz.
   madde 8) — bu yüzden sütun sayısı eskiki (13) 12'ye düştü.
3. **(2027 Ocak, İKİNCİ resmi eğitim sonrası) Sütun yapısı TEKRAR
   değişti — bu sefer kullanıcının eğitimde gördüğü GERÇEK örnek görüntüye
   göre.** Önceki (2026 Aralık) karar "Ölçme-Değerlendirme ve
   Farklılaştırma ızgaraya dahil, ikisi de rowspan'lı" idi; bu TERS
   ÇEVRİLMEDİ ama GENİŞLETİLDİ: Ölçme-Değerlendirme ("Öğrenme Kanıtları"
   olarak yeniden adlandırıldı) ızgarada kalıp rowspan'lı kalmaya devam
   ediyor (resmi Ders Bilgi Formu'nda da ünite başına TEK paragraf), ama
   **Farklılaştırma ızgaradan ÇIKARILIP EKLER'e taşındı** (resmi örnek
   görüntüde Farklılaştırma diye bir sütun hiç yok) ve **Eğilimler/
   Becerilerarası İlişkiler/Uygulama Faaliyetleri-Etkinlikler adlı ÜÇ YENİ
   sütun eklendi** (resmi DBF'in "Uygulamaya İlişkin Esaslar" bölümünde
   bunlar da ayrı başlıklar olarak geçiyor — uydurma değil; Uygulama
   Faaliyetleri/Etkinlikler'in SÜTUN olması daha sonra, madde 8'de,
   SATIR'a çevrildi). Ayrıca Ünite/
   Tema → "Öğrenme Birimi/Modül", Konu → "Konu (İçerik Çerçevesi)" olarak
   yeniden adlandırıldı. Veri modelinde `ogrenmeCiktilari`/
   `surecBilesenleri` hâlâ İKİ AYRI alan (bağımsız düzenlenebilir
   kalsın diye birleştirilmedi) ama tek bir "Öğrenme Çıktısı Grubu" görsel
   sütununda gösteriliyor (`alan()` içindeki `__ogrenmeCiktisiGrubu__`
   özel durumu, views.js). **(Düzeltme: ilk tasarımda yeni 3 alan hafta
   başına bırakılmıştı, ama 3 dersin gerçek içeriği dolduruldukça görüldü
   ki Eğilimler/Becerilerarası İlişkiler resmi DBF'te ders GENELİ için TEK
   bir liste (hiç değişmiyor), Uygulama Faaliyetleri/Etkinlikler ise ünite
   başına TEK liste — SDB/Değerler/Okuryazarlık'tan FARKLI olarak bunlar
   aslında Ölçme-Değerlendirme ile aynı kategoride.** Üçü de o zaman
   `MAARIF_YILLIK_ROWSPAN_ALANLAR`'a eklenip aynı üniteye ait haftalarda
   rowspan ile birleştirilmişti — yoksa kısa, sabit bir metin 37 hafta
   boyunca tekrar tekrar basılıyordu. **Uygulama Faaliyetleri/Etkinlikler
   için bu artık GEÇERLİ DEĞİL — bkz. madde 8, SÜTUNDAN TAMAMEN ÇIKARILDI
   (ne rowspan'lı sütun ne de hafta-başına sütun, SATIR oldu); Öğrenme
   Kanıtları ve Eğilimler/Becerilerarası İlişkiler için rowspan hâlâ
   geçerli.**)
   `renderYillikPlanMaarifFarklilastirmaEkleri` (Yıllık Plan ekranına özel,
   SADECE Farklılaştırma gösterir) ile `renderMaarifEkKarti`'nin Günlük
   Plan'daki kullanımı (Öğrenme Kanıtları + Farklılaştırma birlikte, ünite
   özeti olarak) artık FARKLI alan listeleri alıyor
   (`MAARIF_YILLIK_EK_ALANLAR` vs `MAARIF_GUNLUK_EK_ALANLAR`).
4. **Farklılaştırma örnekleri Makine ve Tasarım Teknolojisi alanına özgü
   yazılır** — resmi belgedeki genel örnekler (müşteri, ofis vb.) atölye/
   tezgah/CNC/bakım-onarım/usta-çırak senaryolarına uyarlanır. Ölçme-
   Değerlendirme/Öğrenme Kanıtları metni ise resmi belgedeki haliyle
   (zaten alan-nötr ve doğru) kullanılır.
5. **Ders Saati sade bir sayı olarak yazılır** ("1+1" değil "2" —
   resmi belge "haftada X ders saati" diyor, bölünmüş gösterim yanlış).
6. Okul Temelli Planlama metni (her hafta birebir aynı olduğu için)
   belgede sadece bir kez, EKLER'in sonunda yazılır.
7. **(2026 Aralık, resmi eğitim sonrası) Yıllık Plan ızgarası resmi MEB
   şablonuyla birebir eşleşecek şekilde yeniden kuruldu** —
   `renderYillikHaftaTablosuMaarif` (views.js):
   - **İki satırlı gruplu başlık** (güncel, 2027 Ocak şeması): üst satır
     (SÜRE / ÖĞRENME BİRİMİ-MODÜL-KONU İÇERİK ÇERÇEVESİ / PROGRAMLAR ARASI
     BİLEŞENLER + gruplanmayan tekil sütunlar için rowspan=2) + alt satır
     (gerçek sütun adları), `MAARIF_YILLIK_GRUP_BASLIKLARI` config
     dizisinden colspan/rowspan hesaplanarak üretilir.
   - **Öğrenme Kanıtları (eski adıyla Ölçme-Değerlendirme) VE Eğilimler/
     Becerilerarası İlişkiler** (`MAARIF_YILLIK_ROWSPAN_ALANLAR`, views.js
     — bkz. madde 3'teki düzeltme; Uygulama Faaliyetleri/Etkinlikler
     artık burada DEĞİL, bkz. madde 8) aynı üniteye ait ARKA ARKAYA gelen
     haftalarda `rowspan`
     ile TEK hücrede birleştirilir (bir tatil haftası araya girerse blok
     biter) — aynı metin her hafta tekrar tekrar BASILMASIN diye
     (kullanıcı isteği: "ortak olanları ortalayacak/tek bir yerde
     gösterecek şekilde yap, her hafta ayrı sayfa olmasın"). Bu alanlar
     HER ZAMAN `updateYillikUniteEki` ile düzenlenir (tek haftaya değil,
     ünitenin TÜMÜNE yazılır) — düzenleme SADECE bloğun ilk haftasındaki
     hücreden yapılabilir (diğer haftalarda bu sütunlar için hiç hücre
     basılmaz, üstteki rowspan'lı hücre görsel olarak devam eder).
     Farklılaştırma artık ızgarada değil (bkz. madde 3); SDB/Değerler/
     Okuryazarlık ise hafta başına ayrı metin olarak kalmaya devam ediyor
     (rowspan'lı DEĞİL).
   - **Dikey ortalama (`vertical-align:middle`) KASITLI OLARAK
     KULLANILMIYOR, üstte hizalı bırakılıyor.** Denendi ve gerçek
     PDF'te (Playwright `page.pdf()`, çok sayfalı tam tablo) Chromium'un
     yazdırma motoru bunu `tr{page-break-inside:avoid}` ile birlikte
     güvenilir uygulamıyor (izole/tek sayfalık test tablolarında VE
     ekranda doğru çalışıyor, ama gerçek çok sayfalı tam uygulama PDF'inde
     metin üstte kalıyor). Tek çalışan "düzeltme" (`tr` üzerindeki
     page-break-inside:avoid'i kaldırmak) satırların sayfa ortasında
     YARIDA KESİLMESİNE yol açtığı için (çok daha kötü bir hata) denendi
     ve terk edildi. **Sonuç: rowspan'lı bir hücrenin metni, birleştiği
     satırların TOPLAM yüksekliğini doldurmazsa (ki genelde doldurmaz,
     çünkü Ölçme-Değerlendirme/Farklılaştırma metni öbür sütunlardan
     kısa) hücrenin ALTINDA boş görünen satırlar kalması NORMAL ve
     BEKLENEN bir durumdur — bu bir veri kaybı DEĞİLDİR, veri her zaman
     ünitenin ilk haftasının hizasında tam olarak basılıdır (gerçek PDF
     metin çıkarımıyla, her ünite bloğunun hem baş hem son cümlesi
     doğrulandı). Bu görünüm kullanıcıya açıklandı/onaylandı — tekrar
     "düzeltmeye" çalışılmasın.**
   - **Her ünite bloğu kendi `<tbody>`'sine sarılır** ve
     `.maarif-yillik-tablo tbody{page-break-inside:avoid}` (app.css)
     uygulanır — blok sayfaya SIĞIYORSA bütün halinde bir sonraki sayfaya
     kaydırılır (kısa/orta bloklarda sayfa bölünmesini önler, okunabilirliği
     artırır). İSTİSNA: bir haftanın tek satırı tek başına bir TAM sayfaya
     bile sığmayacak kadar uzunsa (çok nadir, çok uzun içerikli haftalarda),
     Chromium `avoid` kuralını yok sayıp bloğun ortasından böler — bu,
     yukarıdaki rowspan-boş-satır durumuyla (içerik kaybı değil, sadece
     görsel) aynı kategoridedir, ayrıca bir "veri kaybı" hatası değildir.
   - **Sabit "her sayfada N hafta" kuralı YOK.** Sayfalar içerik ne kadar
     sığarsa o kadar hafta/ünite alır — kısa ünitelerde bir sayfaya 4-5
     hafta sığabilir, uzun içerikli bir ünite tek başına bir sayfaya
     yayılabilir. Bu kasıtlı ve kullanıcıyla konuşulup onaylandı.
8. **(2026 Aralık, kullanıcının GERÇEK basılı PDF çıktısını görmesi
   üzerine) Uygulama Faaliyetleri/Etkinlikler ızgaradan ÇIKARILDI, ünite
   bloğunun en altına TAM GENİŞLİK bir satır oldu.** Kullanıcı 3 dersten
   birinin indirip bastığı gerçek PDF'i gönderdi: "o kadar birbirinden
   bağımsız ki böyle evrak olmaz" — bazı sayfalarda diğer bütün sütunlar
   boşken sadece Uygulama Faaliyetleri sütununun metni akıp gidiyordu,
   4-6 sayfa arka arkaya. Sebep: bu alanın gerçek içeriği (resmi DBF'ten,
   content-authorship ajanlarınca doldurulan) genelde 8.000-14.000
   karakterlik tam bir senaryo metni — Eğilimler/Becerilerarası
   İlişkiler'in kısa listelerinden çok farklı uzunlukta. 13 sütundan
   birine (sayfa genişliğinin ~onda biri) sıkıştırılan bu metin tek
   başına çok sayfa sürüyor, "neredeyse boş sayfa" hatasının bir başka
   türünü üretiyordu (madde 7'deki rowspan-boş-satır durumundan FARKLI —
   o kısa metnin bıraktığı boşluk, bu ise uzun metnin aşırı yer kaplaması).
   **Düzeltme** (`renderYillikHaftaTablosuMaarif`, views.js):
   - `uygulamaFaaliyetleri` artık `MAARIF_YILLIK_ALANLAR`'da (ızgara
     sütunu) ve `MAARIF_YILLIK_ROWSPAN_ALANLAR`'da YOK — sütun sayısı
     13'ten 12'ye düştü, `MAARIF_YILLIK_GRUP_BASLIKLARI`'ndaki son
     `{baslik:null,span:1}` girişi de kaldırıldı.
   - Bunun yerine her ünite bloğunun (`<tbody>`) EN ALTINA, bütün
     sütunları kaplayan (`colspan` tam genişlik) tek bir `<tr
     class="maarif-uygulama-satiri">` ekleniyor — veri hâlâ blok
     başlangıcındaki haftanın `uygulamaFaaliyetleri` alanından okunuyor
     (her hafta aynı metni taşıyor), düzenleme yine `updateYillikUniteEki`
     ile ünitenin TÜM haftalarına birden yazılıyor.
   - Aynı metin artık ~10 kat geniş bir alana (dar sütun yerine tam sayfa
     genişliği) yayıldığı için satır/sayfa sayısı da orantılı düşüyor —
     metin KISALTILMADI/ÖZETLENMEDİ, sadece YERLEŞİMİ değişti.
   - `.maarif-uygulama-satiri` satırı hâlâ `.maarif-yillik-tablo
     tbody{page-break-inside:avoid}` kuralına tabi (app.css) — metin yine
     de bir sayfaya sığmayacak kadar uzunsa (nadiren, en uzun ünitelerde)
     Chromium `avoid`'i yok sayıp satırı ortadan böler; bu madde 7'deki
     "çok uzun tek satır" istisnasıyla aynı kategoridedir, veri kaybı
     DEĞİLDİR. CSS: `app.css`'teki `.maarif-yillik-tablo
     .maarif-uygulama-satiri td` + `web-belgeler.js`'teki
     `webBuildWordHtml()`'in aynı adlı kuralı (dual-maintenance, bkz.
     yukarıdaki genel yazdırma kuralı).
   - Günlük Plan'daki `renderGunlukHaftaKartlariMaarif`'in "Yıllık Plan
     referansı" açılır bölümü ve `MAARIF_YILLIK_EK_ALANLAR`/
     `MAARIF_GUNLUK_EK_ALANLAR` (Farklılaştırma EK kartları) bu
     değişiklikten ETKİLENMEDİ — onlar `uygulamaFaaliyetleri`'ni zaten
     ayrı, kendi context'lerinde okuyor; Excel çıktısı
     (`webExportYillikPlanMaarifExcel`, web-belgeler.js) da BİLEREK
     değiştirilmedi (Excel'in sayfalama sorunu yok, kendi sütununda
     kalmaya devam ediyor).
9. **(2026 Aralık, kullanıcının "çıktı hiç bütünlük yok" şikayeti üzerine,
   gerçek PDF render edilip incelenerek bulundu) Öğrenme Kanıtları ve
   Eğilimler/Becerilerarası İlişkiler artık rowspan İLE BİRLEŞTİRİLMİYOR —
   her hafta kendi metnini basıyor.** Önceki tasarım (madde 3/7) bu iki
   alanı aynı üniteye ait ardışık haftalar boyunca TEK bir hücrede rowspan
   ile birleştirip o bloğu kendi `<tbody>`'sine sarıyordu
   (`page-break-inside:avoid` ile). Bu SADECE blok bir sayfaya sığdığında
   işe yarıyordu — blok (birkaç haftalık uzun metinle) bir sayfadan uzun
   olduğunda Chromium `avoid`'i yok sayıp bloğu rowspan'ın başlangıcından
   SONRA bir yerden bölüyordu; rowspan'ın kaynağı önceki sayfada kaldığı
   için SONRAKİ sayfadaki haftalarda bu sütunlar TAMAMEN BOŞ görünüyordu —
   okuyan için veri kaybolmuş gibi duruyordu (gerçek PDF'te, Mesleki
   Gelişim Atölyesi'nin "1. ÜNİTE: İletişimin Gücü"sü 4 haftaya yayılınca
   doğrulandı — 1-2. haftalar bir sayfada, 3-4. haftalar sonraki sayfada,
   ikisinde de Öğrenme Kanıtları/Eğilimler sütunları boştu). **Düzeltme**
   (`renderYillikHaftaTablosuMaarif`'teki `alan` fonksiyonu, views.js):
   rowspan tamamen kaldırıldı, her hafta artık `MAARIF_YILLIK_ALANLAR`'daki
   diğer alanlar gibi kendi hücresini normal basıyor. Bu veri kaybına yol
   AÇMIYOR çünkü `updateYillikUniteEki` zaten bu üç alanı ünitenin TÜM
   haftalarına birden yazıyordu — veri modelinde her hafta zaten aynı
   (tam) metni taşıyordu, rowspan sadece bir GÖSTERİM optimizasyonuydu.
   Yan etki: aynı metin artık her hafta tekrar basıldığı için sayfa sayısı
   artıyor (bu derste 44'ten 59'a çıktı) — bu, dosyanın başındaki genel
   yazdırma kuralıyla ("gerekirse sayfa sayısı artsın") tutarlı, kabul
   edilen bir trade-off. `.maarif-yillik-tablo tbody{page-break-inside:
   avoid}` (app.css) kuralı KALDIRILMADI — artık salt kozmetik (kısa/orta
   bloklarda sayfa bölünmesini azaltmak için) ama hiçbir şekilde veri
   kaybına yol açamaz, blok ortadan bölünse bile her satır kendi içinde
   eksiksiz. Word çıktısı (`exportCurrentViewAsWord`) `.print-area` DOM'unu
   doğrudan klonladığı için bu düzeltme orada da otomatik geçerli — ayrı
   bir Word-özel değişiklik gerekmedi. **Aynı araştırmada ayrıca bulunup
   düzeltilen küçük bir hata**: `yillik-plan-varsayilan.js`'teki
   `onemliGunler.d1/d2` içinde "1./2. Yarıyıl Başlangıcı" değerleri diğer
   tarihler gibi "GG.AA.YYYY" değil ham "YYYY-AA-GG SS:DD:SS" metni olarak
   gelmişti (belge başlığında "2026-09-14 00:00:00" gibi çirkin
   görünüyordu) — kaynak dosya düzeltildi, `normalizeState()`'e de
   (model.js) var olan kayıtlardaki aynı hatayı bir kereliğine düzelten
   genel bir temizlik eklendi.
   **Dokunulmadı/değiştirilmedi (bilerek):** (a) Dikey ortalama hâlâ
   kasıtlı olarak kapalı (madde 7) — rowspan kalksa da bu konu rowspan'dan
   bağımsız, tekrar denenmedi. (b) "Uygulama Faaliyetleri" tam genişlik
   satırının çok nadiren (en uzun ünitelerde) sayfa ortasından bölünmesi
   (madde 8'in son maddesi) — bu hâlâ gerçek PDF'te gözlemlendi ama zaten
   belgelenmiş, kabul edilmiş, veri kaybı olmayan bir istisna; tekrar
   "düzeltilmeye" çalışılmadı.

## Tamamlanan dersler (Maarif Model, AMP 9A)

- Mesleki Gelişim Atölyesi, Teknik Resim, Temel İmalat İşlemleri —
  üçü de yukarıdaki desenle hazırlandı (`yillik-plan-maarif-mg9-veri.js`,
  `-tr9-veri.js`, `-tii9-veri.js`, model.js'teki ilgili migrasyonlar).
  Sıradaki bir ders eklenirken: içerik dosyası haftaları HER ZAMAN
  gerçek takvim hafta numarasıyla (`S.akademikTakvim.haftalar[].no`,
  tatil haftaları atlanarak) anahtarlanmalı — sıra numarasıyla (1,2,3...)
  anahtarlamak MGA'da bir kez ciddi bir hataya yol açmıştı (bkz. aşağıdaki
  madde).

## Bilinen, düzeltilmiş bir hata (tekrarlanmasın diye not)

- **Hafta içeriği anahtarlama hatası (2026, düzeltildi):** MGA'nın ilk
  içerik dosyası haftaları 1'den 37'ye SIRA numarasıyla (tatil haftaları
  hiç sayılmadan) anahtarlanmıştı, ama ekran/PDF/Word/Excel her zaman
  GERÇEK takvim hafta numarasıyla arıyor. Üç tatil haftasından sonraki
  her hafta bir öncekinin içeriğini gösteriyordu ve yılın son 3 haftası
  tamamen boş kalıyordu. Yeni bir ders eklerken içerik üretim scriptinde
  haftaları DOĞRUDAN gerçek takvim no'suyla (tatil olmayan haftaların
  listesiyle, ör. `[1,2,...,9,11,...,19,21,...,24,26,...,40]`) anahtarla.

- **Akademik Takvim'de `pazartesi` (gerçek tarih) vs `tarihAraligi` (metin)
  uyuşmazlığı (2026 Aralık, düzeltildi):** `S.akademikTakvim.haftalar[].
  tarihAraligi` kullanıcının kendi orijinal Excel'inden gelen, GÜVENİLİR
  kaynaktır. `pazartesi` ise ayrı bir alan — eskiden öğretim yılı
  başlangıcından SADECE hafta NUMARASINA göre doğrusal (+7 gün × no)
  hesaplanıyordu (model.js, normalizeState). Bu, Yarıyıl Tatili'nin
  GERÇEKTE 2 takvim haftası sürdüğü ("25-29 Ocak" VE "01-05 Şubat") ama
  haftalar ızgarasında TEK hafta numarasıyla (no:20) temsil edildiği bir
  yılda yanlış sonuç veriyordu: no:21'in `tarihAraligi`'si doğru şekilde
  "08-12 Şubat" diyordu ama doğrusal hesap "01.02.2027"ye (bir hafta
  GERİYE) düşüyordu — 21. haftadan itibaren YILIN GERİ KALANININ TAMAMI
  (21-40, Şubat-Haziran) 1 takvim haftası kaymış `pazartesi` taşıyordu.
  Ekranda/PDF'te sorun görünmüyordu çünkü gösterilen hep `tarihAraligi`
  metniydi — ama `pazartesi`'ye dayanan HERHANGİ bir tarih hesaplaması
  (örn. Devamsızlık'ın otomatik okul/tatil günü tespiti, bkz. yukarı)
  sessizce yanlış hafta sınırını kullanıyordu. **Düzeltme:** `pazartesi`
  artık HER ZAMAN `tarihAraligi` metninden türetiliyor (ilk gün + ay adı
  ayrıştırılıp öğretim yılının doğru yarısına — Eylül-Aralık ilk yıl,
  Ocak-Ağustos ikinci yıl — yerleştiriliyor), sadece ayrıştırılamazsa eski
  doğrusal hesaba düşülüyor. Yeni bir öğretim yılı/takvim eklenirken
  `tarihAraligi` metinlerinin biçimi ("DD-DD Ay" ya da "DD Ay - DD Ay")
  bozulmamalı — ayrıştırıcı bu iki biçimi tanıyor, başka bir biçim
  sessizce doğrusal hesaba düşer (yanlış ama fark edilmesi zor).
