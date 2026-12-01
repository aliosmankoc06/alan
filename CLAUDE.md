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
2. Haftalık ızgara 9 alan taşır: Ders Saati, Ünite/Tema, Konu, Öğrenme
   Çıktıları, Süreç Bileşenleri, Sosyal-Duygusal Öğrenme Becerileri,
   Değerler, Okuryazarlık Becerileri, Belirli Gün ve Haftalar.
3. **Ölçme-Değerlendirme ve Farklılaştırma haftalık ızgaraya KONMAZ** —
   bunlar bir ünite boyunca hep aynı metni taşıdığı için ızgarayı şişirir.
   Bunun yerine tablonun altında "EKLER" bölümünde ünite başına BİR kez
   yazılır; ızgaradaki Ünite/Tema hücresi "(EK n)" ile oraya işaret eder
   (bkz. `maarifUniteEkleriniHesapla`, `renderYillikPlanMaarifEkleri`).
4. **Farklılaştırma örnekleri Makine ve Tasarım Teknolojisi alanına özgü
   yazılır** — resmi belgedeki genel örnekler (müşteri, ofis vb.) atölye/
   tezgah/CNC/bakım-onarım/usta-çırak senaryolarına uyarlanır. Ölçme-
   Değerlendirme metni ise resmi belgedeki haliyle (zaten alan-nötr ve
   doğru) kullanılır.
5. **Ders Saati sade bir sayı olarak yazılır** ("1+1" değil "2" —
   resmi belge "haftada X ders saati" diyor, bölünmüş gösterim yanlış).
6. Okul Temelli Planlama metni (her hafta birebir aynı olduğu için)
   belgede sadece bir kez, EKLER'in sonunda yazılır.

## Bekleyen işler

- **Teknik Resim** ve **Temel İmalat İşlemleri** Ders Bilgi Formları
  (PDF) kullanıcı tarafından yüklendi — Mesleki Gelişim Atölyesi
  tamamen onaylanıp bitince, yukarıdaki AYNI yöntemle (resmi PDF'i
  baştan sona oku, EKLER yapısını kur, Farklılaştırma'yı alana uyarla)
  bu iki ders için de yıllık plan hazırlanıp "Maarif Model" sekmesine
  eklenecek.
