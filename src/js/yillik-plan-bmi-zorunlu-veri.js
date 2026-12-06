/* Bilgisayarlı Makine İmalatı Dalı (AMP, "B" şubeler) — 10. ve 11. sınıf
   ZORUNLU (dal/meslek) derslerinin "eski düzen" (Maarif-öncesi) Yıllık Plan
   içeriği. Kaynak: okulun gönderdiği gerçek çerçeve öğretim programı PDF'i
   (Anadolu Meslek Programı haftalık ders çizelgesi, Makine ve Tasarım
   Teknolojisi Alanı) + gerçek Ders Bilgi Formu belgeleri (10. sınıf: 3 PDF,
   11. sınıf: 3 DOCX). 12. sınıfta bu dala özel ZORUNLU bir meslek dersi YOK
   — resmi çizelgede 12. sınıf tamamen "İşletmelerde Mesleki Eğitim" (24
   saat), yani öğrenciler işletmede (bu uygulamada Staj/Beceri Sınavı
   modülleriyle takip ediliyor) — Makine Bakım Onarım Dalı'nın (AMP 12-A)
   mevcut "eski" seçmeli içeriğiyle birebir aynı yapı.

   Ders saatleri: resmi çerçeve programının "BİLGİSAYARLI MAKİNE İMALATI
   DALI ANADOLU MESLEK PROGRAMI HAFTALIK DERS ÇİZELGESİ" tablosunda 10.
   sınıf için İmalat İşlemleri=7, Makine Meslek Resmi=3, Bilgisayar Destekli
   Çizim=3 (toplam 13) doğrulandı — DBF'lerin kendi "DERSİN SÜRESİ"
   satırlarıyla (sırasıyla 7/3/3) birebir eşleşiyor. 11. sınıf için AYNI
   tablo Bilgisayar Kontrollü Üretim (CNC/CAM)=9, Bilgisayar Destekli
   Tasarım (CAD)=4, Yenilikçi Üretim Yöntemleri=4 (toplam 17) gösteriyor —
   ama gönderilen 11. sınıf DBF'lerinin kendi "DERSİN SÜRESİ" satırları
   FARKLI (sırasıyla 10/3/3) ve DBF'lerin kendi KAZANIM SAYISI VE SÜRE
   TABLOSU toplamları (360/108/108 saat) sadece bu kendi saatleriyle tam
   bölünüyor (36 hafta) — iki kaynak arasında gerçek bir revizyon
   uyuşmazlığı (muhtemelen DBF'ler çizelgeden farklı bir müfredat yılına
   ait). Çelişkiyi kendi başıma "düzeltmek" yerine DBF'lerin kendi tutarlı
   iç yapısı (10/3/3 saat, 36 hafta) KORUNDU — alan şefi çizelgeyi daha
   güncel bulursa dersSaati alanlarını (ve haftaIcerik'i oranlı olarak)
   elle güncelleyebilir. Yenilikçi İmalat Yöntemleri DBF'sinin kendi KAZANIM
   SAYISI VE SÜRE TABLOSU'nda bir iç tutarsızlık bulundu (üniteler
   48+24+24+24+24=144 ≠ belirtilen TOPLAM 108) — ORAN (%) sütunu (33,33/
   16,67×4) ile TOPLAM 108 kullanılarak düzeltilmiş gerçek değerler
   (36/18/18/18/18, toplamı 108 ve oranlarıyla tam örtüşüyor) kullanıldı.

   Teslimat: bu dosya tek başına hiçbir şey YAPMAZ — model.js'teki
   normalizeState() içinde BİR KERELİK bir migrasyon (seededYillikPlanIcerik
   ile AYNI "ders+sınıf yoksa ekle" deseni, ama AYRI bir bayrakla) bu diziyi
   kullanıcının GERÇEK S.yillikPlanlar'ına, var olan hiçbir kaydı ezmeden
   ekler. */
const YILLIK_PLAN_BMI_ZORUNLU_VERI = [
  {
    "ders": "BİLGİSAYAR DESTEKLİ ÇİZİM",
    "sinif": "AMP 10-B",
    "alanDal": "Makine Teknolojisi Alanı / Bilgisayarlı Makine İmalatı Dalı",
    "dersSaati": "3 SAAT",
    "sistem": "eski",
    "haftaIcerik": {
      "1": {
        "kazanimlar": "CAD programında çizim öncesi ayarları yapar.",
        "konular": "Çizim öncesi ayarlar",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "2": {
        "kazanimlar": "CAD programında çizim öncesi ayarları yapar.",
        "konular": "Çizim öncesi ayarlar",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "3": {
        "kazanimlar": "CAD programında çizim öncesi ayarları yapar.",
        "konular": "Çizim öncesi ayarlar",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "4": {
        "kazanimlar": "CAD programında çizim sayfası oluşturur.",
        "konular": "Çizim sayfası",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "5": {
        "kazanimlar": "CAD programında çizim sayfası oluşturur.",
        "konular": "Çizim sayfası",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "6": {
        "kazanimlar": "CAD programında çizim sayfası oluşturur.",
        "konular": "Çizim sayfası",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "7": {
        "kazanimlar": "CAD programında çizim komutları ile iki boyutlu çizimler yapar.",
        "konular": "Çizim komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "8": {
        "kazanimlar": "CAD programında çizim komutları ile iki boyutlu çizimler yapar.",
        "konular": "Çizim komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "9": {
        "kazanimlar": "CAD programında çizim komutları ile iki boyutlu çizimler yapar.",
        "konular": "Çizim komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "11": {
        "kazanimlar": "CAD programında düzenleme komutları ile iki boyutlu çizimleri düzenler.",
        "konular": "Düzenleme komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "12": {
        "kazanimlar": "CAD programında düzenleme komutları ile iki boyutlu çizimleri düzenler.",
        "konular": "Düzenleme komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "13": {
        "kazanimlar": "CAD programında düzenleme komutları ile iki boyutlu çizimleri düzenler.",
        "konular": "Düzenleme komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "14": {
        "kazanimlar": "CAD programında görüntü kontrol komutları ile ekran görüntüsünü değiştirir.",
        "konular": "Görüntü kontrol komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "15": {
        "kazanimlar": "CAD programında görüntü kontrol komutları ile ekran görüntüsünü değiştirir.",
        "konular": "Görüntü kontrol komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "16": {
        "kazanimlar": "CAD programında yazı yazma komutlarını kullanarak çizime yazı ekler.",
        "konular": "Resimlere yazı ekleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "17": {
        "kazanimlar": "CAD programında yazı yazma komutlarını kullanarak çizime yazı ekler.",
        "konular": "Resimlere yazı ekleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "18": {
        "kazanimlar": "CAD programında yazı yazma komutlarını kullanarak çizime yazı ekler.",
        "konular": "Resimlere yazı ekleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "19": {
        "kazanimlar": "CAD programında yazı yazma komutlarını kullanarak çizime yazı ekler.",
        "konular": "Resimlere yazı ekleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "21": {
        "kazanimlar": "CAD programında ölçülendirme komutları ile çizimi ölçülendirir.",
        "konular": "Resimleri ölçülendirme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "22": {
        "kazanimlar": "CAD programında ölçülendirme komutları ile çizimi ölçülendirir.",
        "konular": "Resimleri ölçülendirme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "23": {
        "kazanimlar": "CAD programında ölçülendirme komutları ile çizimi ölçülendirir.",
        "konular": "Resimleri ölçülendirme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "24": {
        "kazanimlar": "CAD programında özellik ve sorgulama komutlarını kullanır.",
        "konular": "Özellik ve sorgulama komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "26": {
        "kazanimlar": "CAD programında özellik ve sorgulama komutlarını kullanır.",
        "konular": "Özellik ve sorgulama komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "27": {
        "kazanimlar": "CAD programında özellik ve sorgulama komutlarını kullanır.",
        "konular": "Özellik ve sorgulama komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "28": {
        "kazanimlar": "CAD programında özellik ve sorgulama komutlarını kullanır.",
        "konular": "Özellik ve sorgulama komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "29": {
        "kazanimlar": "CAD programında katmanlar, renkler ve çizgi tiplerini yönetir.",
        "konular": "Katmanlar, renkler ve çizgiler",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "30": {
        "kazanimlar": "CAD programında katmanlar, renkler ve çizgi tiplerini yönetir.",
        "konular": "Katmanlar, renkler ve çizgiler",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "31": {
        "kazanimlar": "CAD programında katmanlar, renkler ve çizgi tiplerini yönetir.",
        "konular": "Katmanlar, renkler ve çizgiler",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "32": {
        "kazanimlar": "CAD programında objeleri blok haline getirerek kütüphane oluşturur.",
        "konular": "Çizim kütüphanesi oluşturma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "33": {
        "kazanimlar": "CAD programında objeleri blok haline getirerek kütüphane oluşturur.",
        "konular": "Çizim kütüphanesi oluşturma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "34": {
        "kazanimlar": "CAD programında objeleri blok haline getirerek kütüphane oluşturur.",
        "konular": "Çizim kütüphanesi oluşturma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "35": {
        "kazanimlar": "CAD programında izometrik perspektifler çizer.",
        "konular": "Perspektif çizme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "36": {
        "kazanimlar": "CAD programında izometrik perspektifler çizer.",
        "konular": "Perspektif çizme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "37": {
        "kazanimlar": "CAD programında izometrik perspektifler çizer.",
        "konular": "Perspektif çizme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "38": {
        "kazanimlar": "CAD programında çizilen temrinlerin çıktısını alır.",
        "konular": "Çıktı alma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "39": {
        "kazanimlar": "CAD programında çizilen temrinlerin çıktısını alır.",
        "konular": "Çıktı alma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "40": {
        "kazanimlar": "CAD programında çizilen temrinlerin çıktısını alır.",
        "konular": "Çıktı alma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: Bilgisayar Laboratuvarı. Donanım: Akıllı tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      }
    },
    "kaynakSayfaAdi": "BİLGİSAYAR DESTEKLİ ÇİZİM AMP 10-B"
  },
  {
    "ders": "MAKİNE MESLEK RESMİ",
    "sinif": "AMP 10-B",
    "alanDal": "Makine Teknolojisi Alanı / Bilgisayarlı Makine İmalatı Dalı",
    "dersSaati": "3 SAAT",
    "sistem": "eski",
    "haftaIcerik": {
      "1": {
        "kazanimlar": "Temrin kağıdına vida dişleri çizer.",
        "konular": "Vidalı çizimler",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "2": {
        "kazanimlar": "Temrin kağıdına vida dişleri çizer.",
        "konular": "Vidalı çizimler",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "3": {
        "kazanimlar": "Temrin kağıdına vidalı birleştirme resmi çizer.",
        "konular": "Vidalı birleştirme çizimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "4": {
        "kazanimlar": "Temrin kağıdına vidalı birleştirme resmi çizer.",
        "konular": "Vidalı birleştirme çizimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "5": {
        "kazanimlar": "Temrin kağıdına pimli ve pernolu birleştirme resmi çizer.",
        "konular": "Pimli ve pernolu birleştirmeler çizimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "6": {
        "kazanimlar": "Temrin kağıdına kamalı birleştirme resmi çizer.",
        "konular": "Kamalı birleştirme çizimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "7": {
        "kazanimlar": "Temrin kağıdına kamalı birleştirme resmi çizer.",
        "konular": "Kamalı birleştirme çizimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "8": {
        "kazanimlar": "Temrin kağıdına perçinli birleştirme resmi çizer.",
        "konular": "Perçinli birleştirme çizimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "9": {
        "kazanimlar": "Temrin kağıdına perçinli birleştirme resmi çizer.",
        "konular": "Perçinli birleştirme çizimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "11": {
        "kazanimlar": "Temrin kağıdına kaynaklı birleştirme resmi çizer.",
        "konular": "Kaynaklı birleştirme çizimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "12": {
        "kazanimlar": "Temrin kağıdına kayma dirençli yatak resmi çizer.",
        "konular": "Kayma dirençli yataklar",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "13": {
        "kazanimlar": "Temrin kağıdına kayma dirençli yatak resmi çizer.",
        "konular": "Kayma dirençli yataklar",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "14": {
        "kazanimlar": "Temrin kağıdına yuvarlanma dirençli yatak resmi çizer.",
        "konular": "Yuvarlanma dirençli yataklar",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "15": {
        "kazanimlar": "Temrin kağıdına yuvarlanma dirençli yatak resmi çizer.",
        "konular": "Yuvarlanma dirençli yataklar",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "16": {
        "kazanimlar": "Temrin kağıdına düz dişli resmi çizer.",
        "konular": "Düz dişli çark",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "17": {
        "kazanimlar": "Temrin kağıdına düz dişli resmi çizer.",
        "konular": "Düz dişli çark",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "18": {
        "kazanimlar": "Temrin kağıdına kremayer dişli resmi çizer.",
        "konular": "Kremayer dişliler",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "19": {
        "kazanimlar": "Temrin kağıdına kremayer dişli resmi çizer.",
        "konular": "Kremayer dişliler",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "21": {
        "kazanimlar": "Temrin kağıdına helis dişli resmi çizer.",
        "konular": "Helis dişli çark",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "22": {
        "kazanimlar": "Temrin kağıdına helis dişli resmi çizer.",
        "konular": "Helis dişli çark",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "23": {
        "kazanimlar": "Temrin kağıdına konik dişli resmi çizer.",
        "konular": "Konik dişli çark",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "24": {
        "kazanimlar": "Temrin kağıdına konik dişli resmi çizer.",
        "konular": "Konik dişli çark",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "26": {
        "kazanimlar": "Temrin kağıdına sonsuz vida ve karşılık dişlisi resmi çizer.",
        "konular": "Sonsuz vida ve karşılık dişlisi",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "27": {
        "kazanimlar": "Temrin kağıdına sonsuz vida ve karşılık dişlisi resmi çizer.",
        "konular": "Sonsuz vida ve karşılık dişlisi",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "28": {
        "kazanimlar": "Temrin kağıdına zincir dişli resmi çizer.",
        "konular": "Zincir dişli",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "29": {
        "kazanimlar": "Temrin kağıdına kapalı yüzey ve şekillerin açınımlarını çizer.",
        "konular": "Açınımlar",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "30": {
        "kazanimlar": "Temrin kağıdına kapalı yüzey ve şekillerin açınımlarını çizer.",
        "konular": "Açınımlar",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "31": {
        "kazanimlar": "Temrin kağıdına birbiri ile kesişen parçaların ara kesitlerini çizer.",
        "konular": "Ara Kesitler",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "32": {
        "kazanimlar": "Temrin kağıdına makine parçalarının detay resimlerini çizer.",
        "konular": "Detay resimleri çizmek",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "33": {
        "kazanimlar": "Temrin kağıdına makine parçalarının detay resimlerini çizer.",
        "konular": "Detay resimleri çizmek",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "34": {
        "kazanimlar": "Temrin kağıdına makine parçalarının detay resimlerini çizer.",
        "konular": "Detay resimleri çizmek",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "35": {
        "kazanimlar": "Temrin kağıdına makine parçalarının detay resimlerini çizer.",
        "konular": "Detay resimleri çizmek",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "36": {
        "kazanimlar": "Temrin kağıdına makine parçalarının montaj (komple) resimlerini çizer.",
        "konular": "Komple (montaj) resimleri çizmek",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "37": {
        "kazanimlar": "Temrin kağıdına makine parçalarının montaj (komple) resimlerini çizer.",
        "konular": "Komple (montaj) resimleri çizmek",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "38": {
        "kazanimlar": "Temrin kağıdına makine parçalarının montaj (komple) resimlerini çizer.",
        "konular": "Komple (montaj) resimleri çizmek",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "39": {
        "kazanimlar": "Temrin kağıdına makine parçalarının montaj (komple) resimlerini çizer.",
        "konular": "Komple (montaj) resimleri çizmek",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "40": {
        "kazanimlar": "Temrin kağıdına makine parçalarının montaj (komple) resimlerini çizer.",
        "konular": "Komple (montaj) resimleri çizmek",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, resim masası, örnek model parçalar, çizim araç gereçleri, çizim kâğıtları, ölçme ve kontrol araç gereçleri, bilgisayar donanımı.",
        "degerlendirme": ""
      }
    },
    "kaynakSayfaAdi": "MAKİNE MESLEK RESMİ AMP 10-B"
  },
  {
    "ders": "İMALAT İŞLEMLERİ",
    "sinif": "AMP 10-B",
    "alanDal": "Makine Teknolojisi Alanı / Bilgisayarlı Makine İmalatı Dalı",
    "dersSaati": "7 SAAT",
    "sistem": "eski",
    "haftaIcerik": {
      "1": {
        "kazanimlar": "Ölçme aletleri ile ölçme işlemleri yapar.",
        "konular": "Ölçme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "2": {
        "kazanimlar": "Kontrol aletleri ile kontrol işlemleri yapar.",
        "konular": "Kontrol",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "3": {
        "kazanimlar": "Malzemenin tanımını yapar ve çeşitlerini açıklar.",
        "konular": "Malzemenin tanımı ve çeşitleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "4": {
        "kazanimlar": "Malzeme muayene yöntemlerini açıklar.",
        "konular": "Malzeme muayene yöntemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "5": {
        "kazanimlar": "Isıl işlem yapmayı açıklar.",
        "konular": "Sertlik ölçme yöntemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "6": {
        "kazanimlar": "Torna tezgâhında üçgen vida açma işlemlerini yapar.",
        "konular": "Üçgen vida ve somunu",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "7": {
        "kazanimlar": "Torna tezgâhında üçgen vida açma işlemlerini yapar.",
        "konular": "Üçgen vida ve somunu",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "8": {
        "kazanimlar": "Torna tezgâhında kare vida açma işlemlerini yapar.",
        "konular": "Kare vida açma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "9": {
        "kazanimlar": "Torna tezgâhında trapez vida açma işlemlerini yapar.",
        "konular": "Trapez vida açma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "11": {
        "kazanimlar": "Torna tezgâhında delik delme ve büyütme işlemleri yapar.",
        "konular": "Tornada delik delme ve büyütme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "12": {
        "kazanimlar": "Torna tezgâhında deliklere kanal açma işlemleri yapar.",
        "konular": "Tornada deliklere kanal açma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "13": {
        "kazanimlar": "Torna tezgâhında yay sarma işlemleri yapar.",
        "konular": "Torna tezgâhında yay sarma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "14": {
        "kazanimlar": "Torna tezgâhında bakım işlemlerini yapar.",
        "konular": "Torna tezgâhının bakımı",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "15": {
        "kazanimlar": "Torna tezgâhında yataklara alarak tornalama işlemleri yapar.",
        "konular": "Yataklara alarak tornalama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "16": {
        "kazanimlar": "Torna tezgâhında kaçık merkezli tornalama işlemleri yapar.",
        "konular": "Kaçık merkezli tornalama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "17": {
        "kazanimlar": "İş parçasını mengeneli aynalara bağlayarak tornalama işlemleri yapar.",
        "konular": "Mengeneli aynalarla tornalama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "18": {
        "kazanimlar": "Torna tezgâhında profil tornalama işlemleri yapar.",
        "konular": "Profil tornalama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "19": {
        "kazanimlar": "İş parçasını penslerle torna tezgâhına bağlayarak tornalama işlemleri yapar.",
        "konular": "Penslerle tornalama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "21": {
        "kazanimlar": "Freze tezgâhında delik delme ve delik büyütme işlemleri yapar.",
        "konular": "Freze tezgâhında delik delme ve büyütme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "22": {
        "kazanimlar": "Freze tezgâhında delik delme ve delik büyütme işlemleri yapar.",
        "konular": "Freze tezgâhında delik delme ve büyütme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "23": {
        "kazanimlar": "Freze tezgâhında kanal açma işlemlerini yapar.",
        "konular": "Freze tezgâhında kanal açma işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "24": {
        "kazanimlar": "Freze tezgâhı bakım işlemlerini yapar.",
        "konular": "Freze tezgâhı bakım işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "26": {
        "kazanimlar": "Freze tezgâhında düz dişli açma işlemleri yapar.",
        "konular": "Düz dişli açma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "27": {
        "kazanimlar": "Freze tezgâhında kremayer dişli açma işlemleri yapar.",
        "konular": "Kremayer dişli açma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "28": {
        "kazanimlar": "Freze tezgâhında helis dişli açma işlemleri yapar.",
        "konular": "Helis dişli açma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "29": {
        "kazanimlar": "Freze tezgâhında konik dişli açma işlemleri yapar.",
        "konular": "Konik dişli açma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "30": {
        "kazanimlar": "Freze tezgâhında sonsuz vida ve karşılık dişlisi açma işlemleri yapar.",
        "konular": "Sonsuz vida ve karşılık dişlisi açma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "31": {
        "kazanimlar": "Freze tezgâhında zincir dişli açma işlemleri yapar.",
        "konular": "Zincir dişli açma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "32": {
        "kazanimlar": "Düzlem yüzey taşlama işlemleri yapar.",
        "konular": "Düzlem yüzey taşlama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "33": {
        "kazanimlar": "Silindirik yüzey taşlama tezgâhlarında taşlama işlemleri yapar.",
        "konular": "Silindirik yüzey taşlama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "34": {
        "kazanimlar": "Alet bileme tezgâhında matkap bileme işlemleri yapar.",
        "konular": "Matkap bileme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "35": {
        "kazanimlar": "Alet bileme tezgâhında matkap bileme işlemleri yapar.",
        "konular": "Matkap bileme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "36": {
        "kazanimlar": "Alet bileme tezgâhında kalem bileme işlemleri yapar.",
        "konular": "Kalem bileme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "37": {
        "kazanimlar": "Alet bileme tezgâhında kalem bileme işlemleri yapar.",
        "konular": "Kalem bileme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "38": {
        "kazanimlar": "Alet bileme tezgâhında freze çakısı bileme işlemleri yapar.",
        "konular": "Freze çakılarını bileme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "39": {
        "kazanimlar": "Alet bileme tezgâhında freze çakısı bileme işlemleri yapar.",
        "konular": "Freze çakılarını bileme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      },
      "40": {
        "kazanimlar": "Alet bileme tezgâhında freze çakısı bileme işlemleri yapar.",
        "konular": "Freze çakılarını bileme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, matkap tezgâhı, torna tezgâhı, freze tezgâhı, torna ve freze kesici ve kesici tutucuları, düzlem yüzey taşlama tezgâhı, silindirik taşlama tezgâhı, alet bileme tezgâhı, tezgâh katalogları, vida katalogları, temrinlik malzemeler.",
        "degerlendirme": ""
      }
    },
    "kaynakSayfaAdi": "İMALAT İŞLEMLERİ AMP 10-B"
  },
  {
    "ders": "BİLGİSAYAR DESTEKLİ TASARIM (CAD)",
    "sinif": "AMP 11-B",
    "alanDal": "Makine Teknolojisi Alanı / Bilgisayarlı Makine İmalatı Dalı",
    "dersSaati": "4 SAAT",
    "sistem": "eski",
    "haftaIcerik": {
      "1": {
        "kazanimlar": "CAD programını kurar.",
        "konular": "Bilgisayar destekli tasarım programlarını yükleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "2": {
        "kazanimlar": "CAD programını kurar.",
        "konular": "Bilgisayar destekli tasarım programlarını yükleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "3": {
        "kazanimlar": "Çizim öncesi program ayarlarını yapar.",
        "konular": "Çizim öncesi program ayarları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "4": {
        "kazanimlar": "Çizim öncesi program ayarlarını yapar.",
        "konular": "Çizim öncesi program ayarları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "5": {
        "kazanimlar": "İki boyutlu çizim komutlarını kullanarak çizim yapar.",
        "konular": "İki boyutlu çizim komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "6": {
        "kazanimlar": "İki boyutlu çizim komutlarını kullanarak çizim yapar.",
        "konular": "İki boyutlu çizim komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "7": {
        "kazanimlar": "İki boyutlu çizim düzenleme komutlarını kullanır.",
        "konular": "Çizim düzenleme komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "8": {
        "kazanimlar": "İki boyutlu çizim düzenleme komutlarını kullanır.",
        "konular": "Çizim düzenleme komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "9": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında katı model oluşturma komutlarını kullanır.",
        "konular": "Üç boyutlu katı modelleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "11": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında katı model oluşturma komutlarını kullanır.",
        "konular": "Üç boyutlu katı modelleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "12": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında katı model düzenleme komutlarını kullanır.",
        "konular": "Katı model düzenleme komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "13": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında katı model düzenleme komutlarını kullanır.",
        "konular": "Katı model düzenleme komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "14": {
        "kazanimlar": "Katı modellerin ağırlığını, hacmini ve kütlesini hesaplar.",
        "konular": "Katı model ağırlık, hacim ve kütle hesabı",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "15": {
        "kazanimlar": "Katı modellerin ağırlığını, hacmini ve kütlesini hesaplar.",
        "konular": "Katı model ağırlık, hacim ve kütle hesabı",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "16": {
        "kazanimlar": "Yüzey model oluşturma işlemleri yapar.",
        "konular": "Üç boyutlu yüzey modelleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "17": {
        "kazanimlar": "Yüzey model oluşturma işlemleri yapar.",
        "konular": "Üç boyutlu yüzey modelleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "18": {
        "kazanimlar": "Malzeme kaplama ve görüntü ayarları yapar.",
        "konular": "Malzeme kaplama ve görüntü ayarları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "19": {
        "kazanimlar": "Malzeme kaplama ve görüntü ayarları yapar.",
        "konular": "Malzeme kaplama ve görüntü ayarları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "21": {
        "kazanimlar": "CAD programları arasında veri dönüşümleri yapar.",
        "konular": "CAD programları arasında veri dönüşümleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "22": {
        "kazanimlar": "CAD programları arasında veri dönüşümleri yapar.",
        "konular": "CAD programları arasında veri dönüşümleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "23": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında verilen resme uygun olarak montaj işlemleri yapar.",
        "konular": "Montaj sayfasına parça ve ilişki ekleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "24": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında verilen resme uygun olarak montaj işlemleri yapar.",
        "konular": "Montaj sayfasına parça ve ilişki ekleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "26": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında verilen resme uygun olarak montaj işlemleri yapar.",
        "konular": "Montaj sayfasına parça ve ilişki ekleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "27": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında montajlara hareket verir.",
        "konular": "Montajlara hareket verme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "28": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında montajlara hareket verir.",
        "konular": "Montajlara hareket verme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "29": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında montajlara hareket verir.",
        "konular": "Montajlara hareket verme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "30": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında montajların animasyonunu yapar.",
        "konular": "Montajların animasyonu",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "31": {
        "kazanimlar": "Bilgisayar destekli tasarım programlarında montajların animasyonunu yapar.",
        "konular": "Montajların animasyonu",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "32": {
        "kazanimlar": "Katı modelden görünüşler elde eder.",
        "konular": "Görünüş çıkarma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "33": {
        "kazanimlar": "Katı modelden görünüşler elde eder.",
        "konular": "Görünüş çıkarma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "34": {
        "kazanimlar": "Katı modellerden kesit görünüşler elde eder.",
        "konular": "Kesit görünüşler",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "35": {
        "kazanimlar": "Katı modellerden kesit görünüşler elde eder.",
        "konular": "Kesit görünüşler",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "36": {
        "kazanimlar": "Görünüşlere detay bilgileri ekler.",
        "konular": "Görünüşlere detay ekleme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "37": {
        "kazanimlar": "Antet ve parça listesi oluşturur.",
        "konular": "Antet ve parça listesi",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "38": {
        "kazanimlar": "Antet ve parça listesi oluşturur.",
        "konular": "Antet ve parça listesi",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "39": {
        "kazanimlar": "Çizimlerden çıktı alma işlemleri yapar.",
        "konular": "Çıktı alma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      },
      "40": {
        "kazanimlar": "Çizimlerden çıktı alma işlemleri yapar.",
        "konular": "Çıktı alma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, yazıcı/tarayıcı, bilgisayar donanımı, resim masası, örnek model parçalar, makine parçaları, çizim araç gereçleri, ölçme ve kontrol araç gereçleri.",
        "degerlendirme": ""
      }
    },
    "kaynakSayfaAdi": "BİLGİSAYAR DESTEKLİ TASARIM (CAD) AMP 11-B"
  },
  {
    "ders": "BİLGİSAYAR KONTROLLÜ ÜRETİM (CNC-CAM)",
    "sinif": "AMP 11-B",
    "alanDal": "Makine Teknolojisi Alanı / Bilgisayarlı Makine İmalatı Dalı",
    "dersSaati": "9 SAAT",
    "sistem": "eski",
    "haftaIcerik": {
      "1": {
        "kazanimlar": "CNC torna tezgâhlarını tanır.",
        "konular": "CNC torna tezgâhları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "2": {
        "kazanimlar": "CNC torna tezgâhlarını üretime hazırlar.",
        "konular": "CNC torna tezgâhlarını üretime hazırlama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "3": {
        "kazanimlar": "CNC torna tezgâhı için kesici takım seçimi yapar.",
        "konular": "CNC torna için kesici takımlar",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "4": {
        "kazanimlar": "Koordinat sistemlerini açıklar ve koordinat bulma işlemlerini yapar.",
        "konular": "CNC torna tezgâhı için programlama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "5": {
        "kazanimlar": "CNC torna tezgâhında G ve M kodlarını kullanarak mutlak programlama yapar.",
        "konular": "CNC torna tezgâhı için mutlak programlama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "6": {
        "kazanimlar": "CNC tornada delik delme ve raybalama işlemleri için program yazar.",
        "konular": "CNC tornada delik delme ve raybalama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "7": {
        "kazanimlar": "CNC tornada delik büyütme işlemleri için program yazar.",
        "konular": "CNC tornada delik büyütme",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "8": {
        "kazanimlar": "CNC tornada kesici takım uç telafisini kullanarak program yazar.",
        "konular": "CNC tornada kesici takım uç telafileri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "9": {
        "kazanimlar": "CNC tornada silindirik tornalama çevrimlerini kullanır.",
        "konular": "Silindirik tornalama çevrimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "11": {
        "kazanimlar": "CNC tornada delik delme ve kanal açma çevrimlerini kullanır.",
        "konular": "Delik delme ve kanal açma çevrimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "12": {
        "kazanimlar": "CNC torna tezgâhında alt programlama işlemleri yapar.",
        "konular": "CNC Torna tezgâhında alt programlama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "13": {
        "kazanimlar": "CNC freze tezgâhlarını tanır.",
        "konular": "CNC freze tezgâhını tanıma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "14": {
        "kazanimlar": "CNC freze tezgâhının kontrol panelini kullanır.",
        "konular": "CNC freze tezgâhı kontrol paneli",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "15": {
        "kazanimlar": "Kesici takımları CNC freze tezgâhına bağlar ve takım ayarı yapar.",
        "konular": "CNC freze tezgâhında takım ayarı yapma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "16": {
        "kazanimlar": "CNC freze tezgâhında G ve M kodları ile mutlak programlama yapar.",
        "konular": "CNC freze tezgâhı için mutlak programlama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "17": {
        "kazanimlar": "CNC freze tezgâhında G ve M kodları ile mutlak programlama yapar.",
        "konular": "CNC freze tezgâhı için mutlak programlama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "18": {
        "kazanimlar": "CNC freze tezgâhında G ve M kodları ile artışlı programlama yapar.",
        "konular": "CNC freze tezgâhı için artışlı programlama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "19": {
        "kazanimlar": "CNC frezede kesici takım çap telafilerini kullanarak program yazar.",
        "konular": "CNC frezede kesici takım çap telafileri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "21": {
        "kazanimlar": "CNC frezede kesici takım boy telafilerini kullanarak program yazar.",
        "konular": "CNC frezede kesici takım boy telafileri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "22": {
        "kazanimlar": "CNC freze tezgâhında cep boşaltma işlemleri için programı yazar.",
        "konular": "CNC freze tezgâhı için cep boşaltma programlama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "23": {
        "kazanimlar": "CNC frezede delik delme çevrimlerini kullanır.",
        "konular": "CNC frezede delik delme çevrimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "24": {
        "kazanimlar": "CNC frezede kılavuz çekme çevrimlerini kullanır.",
        "konular": "CNC frezede kılavuz çekme çevrimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "26": {
        "kazanimlar": "CNC frezede delik büyültme çevrimlerini kullanır.",
        "konular": "CNC frezede delik büyütme çevrimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "27": {
        "kazanimlar": "CNC frezede cep boşaltma çevrimlerini kullanır.",
        "konular": "CNC frezede cep boşaltma çevrimleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "28": {
        "kazanimlar": "CNC freze tezgâhında alt programlama işlemleri yapar.",
        "konular": "Alt Programlama",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "29": {
        "kazanimlar": "CAM programında çizim için hazırlık yapar.",
        "konular": "Çizim için hazırlık",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "30": {
        "kazanimlar": "CAM programında iki boyutlu çizimler yapar.",
        "konular": "İki boyutlu çizim komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "31": {
        "kazanimlar": "CAM programı ile yüzey model çizimleri yapar.",
        "konular": "Yüzey modelleme komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "32": {
        "kazanimlar": "CAM programı ile katı model çizimleri yapar.",
        "konular": "Katı modelleme komutları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "33": {
        "kazanimlar": "CAM programında torna tezgâhı için kütük ve parça ayarları yapar.",
        "konular": "Torna tezgâhı için kütük ve parça ayarları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "34": {
        "kazanimlar": "CAM programında iki eksende tornalama işlemleri yapar.",
        "konular": "İki eksende CAM tornalama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "35": {
        "kazanimlar": "CAM programında C eksende tornalama işlemleri yapar.",
        "konular": "C eksende tornalama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "36": {
        "kazanimlar": "CAM programında 2½ eksende frezeleme işlemleri yapar.",
        "konular": "2½ eksende frezeleme işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "37": {
        "kazanimlar": "CAM programında 2½ eksende frezeleme yöntemlerini kullanır.",
        "konular": "2½ eksende frezeleme yöntemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "38": {
        "kazanimlar": "CAM programında üç eksende frezeleme yöntemlerini kullanır.",
        "konular": "Üç eksende frezeleme yöntemlerini kullanır",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "39": {
        "kazanimlar": "CAM programında beş eksende frezeleme işlemleri yapar.",
        "konular": "Beş eksende frezeleme işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      },
      "40": {
        "kazanimlar": "CAM programında beş eksende frezeleme işlemleri yapar.",
        "konular": "Beş eksende frezeleme işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: CNC atölyesi, CAD laboratuvarı. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, simülasyon programları, CNC torna, CNC freze, CNC kesicileri ve tutucuları, CNC tezgâh bağlama aparatları, ölçme ve kontrol aletleri, imalat için temrinlik malzeme.",
        "degerlendirme": ""
      }
    },
    "kaynakSayfaAdi": "BİLGİSAYAR KONTROLLÜ ÜRETİM (CNC-CAM) AMP 11-B"
  },
  {
    "ders": "YENİLİKÇİ İMALAT YÖNTEMLERİ",
    "sinif": "AMP 11-B",
    "alanDal": "Makine Teknolojisi Alanı / Bilgisayarlı Makine İmalatı Dalı",
    "dersSaati": "4 SAAT",
    "sistem": "eski",
    "haftaIcerik": {
      "1": {
        "kazanimlar": "Seyyar tarama cihazları ile tarama işlemleri yapar.",
        "konular": "Sistem kurma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "2": {
        "kazanimlar": "Seyyar tarama cihazları ile tarama işlemleri yapar.",
        "konular": "Sistem kurma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "3": {
        "kazanimlar": "Seyyar tarama cihazları ile tarama işlemleri yapar.",
        "konular": "Sistem kurma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "4": {
        "kazanimlar": "Seyyar tarama cihazları ile tarama işlemleri yapar.",
        "konular": "Sistem kurma",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "5": {
        "kazanimlar": "Konumlandırılmış tarama üniteleri ile tarama işlemleri yapar.",
        "konular": "Kalibrasyon işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "6": {
        "kazanimlar": "Konumlandırılmış tarama üniteleri ile tarama işlemleri yapar.",
        "konular": "Kalibrasyon işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "7": {
        "kazanimlar": "Konumlandırılmış tarama üniteleri ile tarama işlemleri yapar.",
        "konular": "Kalibrasyon işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "8": {
        "kazanimlar": "Konumlandırılmış tarama üniteleri ile tarama işlemleri yapar.",
        "konular": "Kalibrasyon işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "9": {
        "kazanimlar": "Taranmış veriler üzerinde revizyon işlemlerini yapar.",
        "konular": "Tarama ve revize işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "11": {
        "kazanimlar": "Taranmış veriler üzerinde revizyon işlemlerini yapar.",
        "konular": "Tarama ve revize işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "12": {
        "kazanimlar": "Taranmış veriler üzerinde revizyon işlemlerini yapar.",
        "konular": "Tarama ve revize işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "13": {
        "kazanimlar": "Taranmış veriler üzerinde revizyon işlemlerini yapar.",
        "konular": "Tarama ve revize işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "14": {
        "kazanimlar": "Veri dosyası hazırlama ve veri dönüşüm işlemleri yapar.",
        "konular": "Veri dönüşüm işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "15": {
        "kazanimlar": "Veri dosyası hazırlama ve veri dönüşüm işlemleri yapar.",
        "konular": "Veri dönüşüm işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "16": {
        "kazanimlar": "Veri dosyası hazırlama ve veri dönüşüm işlemleri yapar.",
        "konular": "Veri dönüşüm işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "17": {
        "kazanimlar": "3 boyutlu yazıcılar ile üretim işlemleri yapar.",
        "konular": "3B yazıcıları üretime hazırlama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "18": {
        "kazanimlar": "3 boyutlu yazıcılar ile üretim işlemleri yapar.",
        "konular": "3B yazıcıları üretime hazırlama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "19": {
        "kazanimlar": "3 boyutlu yazıcılar ile üretim işlemleri yapar.",
        "konular": "3B yazıcıları üretime hazırlama işlemleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "21": {
        "kazanimlar": "CMM cihazında el ile ölçüm yapar.",
        "konular": "CMM cihazlarının tanımı ve kısımları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "22": {
        "kazanimlar": "CMM cihazında el ile ölçüm yapar.",
        "konular": "CMM cihazlarının tanımı ve kısımları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "23": {
        "kazanimlar": "CMM cihazında el ile ölçüm yapar.",
        "konular": "CMM cihazlarının tanımı ve kısımları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "24": {
        "kazanimlar": "CMM cihaz programları ile ölçüm yapar.",
        "konular": "CMM cihazlarının çalışma mantığı",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "26": {
        "kazanimlar": "CMM cihaz programları ile ölçüm yapar.",
        "konular": "CMM cihazlarının çalışma mantığı",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "27": {
        "kazanimlar": "CMM cihaz programları ile ölçüm yapar.",
        "konular": "CMM cihazlarının çalışma mantığı",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "28": {
        "kazanimlar": "Tel erozyon tezgâhında aşındırma işlemleri yapar.",
        "konular": "Tel Erozyon Tezgâhları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "29": {
        "kazanimlar": "Tel erozyon tezgâhında aşındırma işlemleri yapar.",
        "konular": "Tel Erozyon Tezgâhları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "30": {
        "kazanimlar": "Dalma erozyon tezgâhında aşındırma işlemleri yapar.",
        "konular": "Dalma Erozyon Tezgâhları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "31": {
        "kazanimlar": "Su jeti ile kesme ve aşındırma işlemleri yapar.",
        "konular": "Su Jetleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "32": {
        "kazanimlar": "Su jeti ile kesme ve aşındırma işlemleri yapar.",
        "konular": "Su Jetleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "33": {
        "kazanimlar": "Kumlama tezgâhında aşındırma işlemleri yapar.",
        "konular": "Kumlama Tezgâhları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "34": {
        "kazanimlar": "Metal lazer kesim tezgâhında programlama ve kesme işlemleri yapar.",
        "konular": "Metal Lazer Kesim Tezgâhları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "35": {
        "kazanimlar": "Metal lazer kesim tezgâhında programlama ve kesme işlemleri yapar.",
        "konular": "Metal Lazer Kesim Tezgâhları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "36": {
        "kazanimlar": "Metal lazer kesim tezgâhında programlama ve kesme işlemleri yapar.",
        "konular": "Metal Lazer Kesim Tezgâhları",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "37": {
        "kazanimlar": "Lazer markalama makinesinde markalama ve kazıma işlemleri yapar.",
        "konular": "Lazer Markalama Makineleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "38": {
        "kazanimlar": "Lazer markalama makinesinde markalama ve kazıma işlemleri yapar.",
        "konular": "Lazer Markalama Makineleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "39": {
        "kazanimlar": "Lazer markalama makinesinde markalama ve kazıma işlemleri yapar.",
        "konular": "Lazer Markalama Makineleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      },
      "40": {
        "kazanimlar": "Lazer markalama makinesinde markalama ve kazıma işlemleri yapar.",
        "konular": "Lazer Markalama Makineleri",
        "yontem": "Anlatım, Gösteri, Soru-Cevap, Bireyselleştirilmiş Öğretim, Temrin Çalışmaları",
        "arac": "Ortam: İmalat işlemleri atölyesi. Donanım: Etkileşimli tahta/projeksiyon, bilgisayar, 3B yazıcı/3B tarayıcı, CMM cihazı, su jeti, fiber lazer markalama makinesi, bilgisayar donanımı.",
        "degerlendirme": ""
      }
    },
    "kaynakSayfaAdi": "YENİLİKÇİ İMALAT YÖNTEMLERİ AMP 11-B"
  }
];
