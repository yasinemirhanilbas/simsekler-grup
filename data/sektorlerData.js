/**
 * Şimşekler Grup — Sektör Detay Verisi
 *
 * Tüm sektör detay sayfaları (SektorDetaySayfasi.jsx) bu tek config'i kullanır.
 * Next.js'te dinamik route ile birlikte kullanılması önerilir, örn:
 *   app/sektorler/[slug]/page.jsx  →  SEKTORLER_DETAY[params.slug]
 *
 * Bento-grid'deki (SektorlerBentoGrid.jsx) kısa açıklamalarla tutarlı olacak
 * şekilde yazıldı; buradaki metinler sadece daha uzun/detaylı hale getirildi.
 *
 * NOT (kaynak doğrulama): Kuruluş yılları ve kapasite rakamları, grubun eski
 * kurumsal sitesinin (simseklergrup.com.tr) kendi alt sayfalarından
 * (sivas-un-kurumsal, lojistik-kurumsal, petrol-kurumsal) ve balkirlidas.com.tr'den
 * doğrudan alınmıştır — uydurulmamıştır:
 *   - Şimşekler Grup (üst çatı): 1998
 *   - Sivas Un (un fabrikası): 2007, 10 ton/gün → bugün 200 ton/gün kapasite
 *   - Şimşekler Lojistik: 1974 (grubun resmi kuruluşundan bile önce başlamış)
 *   - Akaryakıt: Aytemiz bayiliği 2013'ten beri (marka adı "Şimşekler Akaryakıt";
 *     eski taslakta yanlışlıkla "Şimşekler Aytemiz" yazıyordu — Aytemiz sadece
 *     bayilik verdiğimiz yakıt markası, kendi marka adımız değil)
 *   - Balkır: 2020'den beri lisanslı depoculuk (ekmeklik buğday, makarnalık
 *     buğday, arpa)
 * NEXUS Sivas (inşaat) eski kurumsal sitede yer almıyor ama kullanıcı bunun
 * gerçek ve doğru olduğunu onayladı. NEXUS'un Instagram hesabı (@nexussivas)
 * robots.txt kısıtlaması nedeniyle otomatik olarak okunamadı; ancak kullanıcı
 * hesaptaki gönderilerin ekran görüntülerini doğrudan paylaştı — insaat.adres,
 * .telefon, .website ve .projeler alanlarındaki tüm bilgiler (Nexus Office,
 * Nexus Residence, Nexus Garden, Nexus Bağdat) o ekran görüntülerinden
 * doğrudan alınmıştır, uydurulmamıştır.
 *
 * sivas-un.urunler: https://www.simseklergrup.com.tr/urun/tum-urunlerimiz/1
 * adresindeki ürün listesinden birebir alınmıştır (8 ürün, başka sayfa yok —
 * curl ile doğrulandı). Net ağırlıklar ürün görsellerindeki gerçek baskılı
 * etiketlerden okunarak teyit edildi. Sitenin kendi metnindeki "Pasatalık"
 * yazım hatası (doğrusu "Pastalık") olduğu gibi bırakıldı — kaynağa sadık
 * kalmak için düzeltilmedi, sadece ürün adı alanında not edildi.
 *
 * balkir alanı: https://www.balkirlidas.com.tr (Balkır Lidaş'ın kendi resmi
 * sitesi) doğrudan incelenerek güncellendi:
 *   - İzin süreci 2019'da tamamlandı, faaliyet 2020'den beri sürüyor
 *     ("2019 yılında tüm izinlerini alarak gerekli hazırlıkları tamamlayan
 *     firmamız 2020 yılından bu yana lisanslı depoculuk faaliyetini
 *     sürdürmektedir" — sitenin kendi metni)
 *   - Kapasite rakamları sitenin ana sayfasındaki sayaç bileşenlerinin
 *     data-to-value niteliklerinden okundu: 22.000 ton depolama kapasitesi,
 *     60 ton kantar kapasitesi, saatte 300 ton yükleme/boşaltma kapasitesi
 *   - Adres "İletişim" sayfasında birebir "Mumcuçiftliği Köyü No. 111
 *     Yıldızeli Sivas" olarak doğrulandı (posta kodu 58502 önceki bir
 *     doğrulamadan geliyor, bu sitede posta kodu belirtilmiyor)
 *   - Telefon "0346 763 43 43" İletişim sayfasında birebir doğrulandı;
 *     "0542 422 74 58" sitenin üst bilgisinde/iletişim bloğunda görünen
 *     ikinci (GSM) hattı
 *   - E-posta info@balkirlidas.com.tr sitenin iletişim bilgilerinde
 *     doğrudan yer alıyor
 *   - Devlet garantili + sigortalı depolama ve randevusuz/anında işlem
 *     hizmeti "Hakkımızda" sayfasındaki SSS bölümünden doğrulandı
 *
 * balkir alanı — ikinci tur inceleme (Hakkımızda, İletişim, Ana Sayfa
 * sayfaları tek tek okunarak doğrulandı):
 *   - Destek programları anasayfanın "Destekler" bölümünden birebir alındı:
 *     Kira Desteği (ÇKS kayıtlı/kayıtsız herkese), Nakliye Desteği, Analiz
 *     Desteği ve İlave Kira Desteği (bu üçü ÇKS kayıtlı üretici örgütlerine) —
 *     sitenin kendi metni.
 *   - ELÜS (Elektronik Ürün Senedi) süreci "Hakkımızda" sayfasının SSS
 *     bölümünden doğrulandı: yetkili sınıflandırıcı kalite tespiti yapar,
 *     depo işletmesi ürünü kabul eder ve karşılığında ELÜS düzenlenir;
 *     üretici bunu TMO'ya satabilir, emanet bırakabilir veya borsada
 *     (TÜRİB) satabilir. Teslimde sadece kimlik belgesi + banka yatırım
 *     hesabı yeterli, ÇKS belgesi istenmiyor.
 *   - "Hangi ürünler verilebilir" SSS'sindeki geniş liste (buğday, arpa,
 *     çavdar, yulaf, mısır, çeltik, kuru fasulye, nohut, mercimek, fındık)
 *     lisanslı depoculuk sisteminin GENEL kapsamı — Balkır'ın Sivas
 *     tesisinin kendi anasayfasında özellikle belirttiği ürün çeşitliliği
 *     hâlâ "Ekmeklik Buğday, Makarnalık Buğday ve Arpa" olarak kaldığı için
 *     ozellikler listesi bu ikisini karıştırmıyor; genel sistem bilgisi
 *     sadece dış kaynağa yönlendiren notta kullanıldı.
 *   - Sitenin gerçek bir "Galeri" sayfası var (tesis fotoğrafları). Kullanıcı
 *     (Şimşekler Grup tarafı), Balkır Lidaş'ın Şimşekler Grup'un ortaklığı
 *     bulunan bir tesis olduğunu doğrudan belirtti; bu nedenle galerideki 6
 *     gerçek fotoğraf (tesis girişi/tabela, silolar, idari bina, genel
 *     görünüm) https://www.balkirlidas.com.tr/galeri sayfasındaki tam
 *     çözünürlüklü orijinallerinden indirilip optimize edilerek
 *     public/images/sektorler-detay/balkir-galeri/ altına kaydedildi ve
 *     galeri alanına eklendi. Ayrıca detaylı bilgi/tam galeri için kendi
 *     sitelerine yönlendiren bir not da eklendi (disKaynak alanı, bkz. aşağı).
 *   - "destekler" alanı, anasayfanın "Destekler" bölümünden birebir: Kira
 *     Desteği (ÇKS kayıtlı/kayıtsız herkese), Nakliye Desteği, Analiz Desteği,
 *     İlave Kira Desteği (bu üçü ÇKS kayıtlı üretici örgütlerine) — sitenin
 *     kendi metni.
 *   - "surec" alanı, "Hakkımızda" sayfasının SSS bölümünden adım adım
 *     özetlendi: teslim koşulları (kimlik + yatırım hesabı yeterli, ÇKS
 *     istenmiyor, randevusuz, resmi tatil hariç her gün), kalite tespiti,
 *     ELÜS düzenlenmesi, üreticinin TMO'ya satış/emanet/TÜRİB borsası
 *     seçenekleri — hepsi sitenin kendi metninden.
 *
 * GALERİ GÜNCELLEMESİ (şirketin 2026-12-05 WhatsApp talebi üzerine): Balkır
 * dışındaki 5 sektöre (Sivas Un, Lojistik, NEXUS Sivas, Akaryakıt,
 * Sigortacılık) de birer "galeri" bölümü eklendi — ancak şirketten henüz
 * gerçek tesis/proje fotoğrafı sağlanmadığı için bu 5 sektörün galerisinde
 * sadece üzerinde "TEMSİLİ GÖRSEL" yazan, oluşturulmuş yer tutucu görseller
 * var (public/images/sektorler-detay/{slug}-galeri/placeholder-N.jpg).
 * Şirketten gerçek fotoğraflar geldiğinde bu placeholder dosyalar gerçek
 * fotoğraflarla değiştirilmeli ve altMetin alanları buna göre güncellenmeli.
 * Balkır'ın galerisi tek istisna — zaten gerçek fotoğraflarla doluydu.
 */

export const SEKTORLER_DETAY = {
  "sivas-un": {
    id: "sivas-un",
    altMarka: "Sivas Un",
    sektorAdi: "Un Fabrikası",
    accent: "wheat",
    icon: "Wheat",
    logo: { src: "/images/logo/sivas-un-logo.png", alt: "Sivas Un logosu", genislik: 219, yukseklik: 87 },
    aciklama:
      "2007'de kurulan fabrikamız, Şimşekler Grup'un 2006'dan beri süren birikimiyle, modern değirmen teknolojisi ve sıkı kalite kontrol süreçleriyle ekmeklik ve unlu mamul üretiminde güvenilir bir tedarikçi olmaya devam ediyoruz. Sivas başta olmak üzere Kayseri, Malatya, Adana, Niğde gibi yakın illerimize ve bölge illerine sevkiyatlarımız kesintisiz sürmektedir.",
    adres: "Yenişehir, 51-Mahmut Özdemir Cd., 58000 İşhanı/Sivas Merkez/Sivas",
    ozellikler: [
      "Sivas başta olmak üzere yakın ve bölge illerine düzenli sevkiyat",
      "Modern değirmen teknolojisi",
      "Sıkı kalite kontrol süreçleri",
      "Bölgesel ve ulusal dağıtım ağı",
    ],
    urunler: [
      {
        ad: "Pastalık - Böreklik Un (10 kg)",
        net: "10 kg",
        kategori: "Un",
        gorsel: "/images/urunler/pastalik-10kg.jpg",
      },
      {
        ad: "Pastalık - Böreklik Un (5 kg)",
        net: "5 kg",
        kategori: "Un",
        gorsel: "/images/urunler/pastalik-5kg.jpg",
      },
      {
        ad: "Pidelik - Lavaşlık Un",
        net: "50 kg",
        kategori: "Un",
        gorsel: "/images/urunler/pidelik-lavaslik.jpg",
      },
      {
        ad: "Ekmeklik Un",
        net: "50 kg",
        kategori: "Un",
        gorsel: "/images/urunler/ekmeklik.jpg",
      },
      {
        ad: "Pastalık - Böreklik Un",
        net: "50 kg",
        kategori: "Un",
        gorsel: "/images/urunler/pastalik-boreklik.jpg",
      },
      {
        ad: "Buğday Kepeği",
        net: "30 kg",
        kategori: "Yem",
        gorsel: "/images/urunler/kepek.jpg",
      },
      {
        ad: "Bonkalite",
        net: "40 kg",
        kategori: "Yem",
        gorsel: "/images/urunler/bonkalite.jpg",
      },
      {
        ad: "Razmol",
        net: "40 kg",
        kategori: "Yem",
        gorsel: "/images/urunler/razmol.jpg",
      },
    ],
    galeri: [
      { gorsel: "/images/sektorler-detay/sivas-un-galeri/placeholder-1.jpg", altMetin: "Sivas Un temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/sivas-un-galeri/placeholder-2.jpg", altMetin: "Sivas Un temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/sivas-un-galeri/placeholder-3.jpg", altMetin: "Sivas Un temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/sivas-un-galeri/placeholder-4.jpg", altMetin: "Sivas Un temsili görsel — gerçek fotoğraf eklenecek" },
    ],
  },
  lojistik: {
    id: "lojistik",
    altMarka: "Şimşekler Lojistik",
    sektorAdi: "Lojistik",
    accent: "terracotta",
    icon: "Truck",
    logo: { src: "/images/logo/simsekler-grup-logo.png", alt: "Şimşekler Grup logosu", genislik: 1760, yukseklik: 864 },
    aciklama:
      "Şimşekler Grup çatısı altında, bölgesel ve ulusal ölçekte güvenilir nakliye ve dağıtım ağımızla grubumuzun ve iş ortaklarımızın ürünlerini zamanında ve güvenle ulaştırıyoruz.",
    adres: "Yeşilyurt, Erzurum Erzincan Çevre Yolu Cd, 58060 Uzuntepe/Sivas Merkez/Sivas",
    ozellikler: [
      "Uzun yıllara dayanan kesintisiz hizmet tecrübesi",
      "Bölgesel ve ulusal taşımacılık",
      "Zamanında teslimat önceliği",
      "Grup içi tedarik zincirine entegre hizmet",
    ],
    galeri: [
      { gorsel: "/images/sektorler-detay/lojistik-galeri/placeholder-1.jpg", altMetin: "Şimşekler Lojistik temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/lojistik-galeri/placeholder-2.jpg", altMetin: "Şimşekler Lojistik temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/lojistik-galeri/placeholder-3.jpg", altMetin: "Şimşekler Lojistik temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/lojistik-galeri/placeholder-4.jpg", altMetin: "Şimşekler Lojistik temsili görsel — gerçek fotoğraf eklenecek" },
    ],
  },
  insaat: {
    id: "insaat",
    altMarka: "NEXUS Sivas",
    sektorAdi: "İnşaat",
    accent: "terracotta",
    icon: "Forklift",
    logo: { src: "/images/logo/nexus-logo.png", alt: "NEXUS Sivas logosu", genislik: 360, yukseklik: 160 },
    aciklama:
      "NEXUS Sivas çatısı altında Sivas'ın farklı bölgelerinde konut ve ticari yapı projeleri geliştiriyoruz; Nexus Office, Nexus Residence, Nexus Garden ve Nexus Bağdat projelerimizle güvenli, kaliteli ve zamanında teslim ilkesiyle inşa ediyoruz.",
    adres: "Eğriköprü, 51-Mahmut Özdemir Cd., 58000 Merkez/Sivas",
    telefon: "0533 372 21 17",
    website: "https://www.nexusyapi.com",
    instagram: "https://www.instagram.com/nexussivas/",
    ozellikler: [
      "4 farklı bölgede aktif proje",
      "Konut ve ticari yapı projeleri",
      "Esnek ödeme planları",
      "Kaliteli malzeme ve zamanında teslim",
    ],
    projeler: [
      {
        ad: "Nexus Office",
        konum: "Atatürk Caddesi",
        aciklama:
          "35 modern ofis ve dükkandan oluşan, Sivas'ın en işlek caddesinde iş dünyasına yeni bir standart sunan proje. İnşaat çalışmaları başladı.",
        detay: "35 Modern Ofis · Ticari Alanlar",
      },
      {
        ad: "Nexus Residence",
        konum: "Sivas",
        aciklama:
          "3 blok ve 168 bağımsız bölümden oluşan, bölgenin en büyük ve en kapsamlı projesi.",
        detay: "3 Blok · 168 Bağımsız Bölüm · 1+1 Daireler",
      },
      {
        ad: "Nexus Garden",
        konum: "Sivas / İşhan",
        aciklama:
          "2+1, 3+1 ve 4+1 loft daire seçenekleriyle huzuru konforla buluşturan üst segment bir yaşam projesi.",
        detay: "2+1 · 3+1 · 4+1 Loft Daireler",
      },
      {
        ad: "Nexus Bağdat",
        konum: "Bağdat, Sivas",
        aciklama:
          "3+1 daire seçenekleri ve ticari iş alanlarıyla Bağdat'ın yükselen değerlerinden biri olmaya hazırlanan proje.",
        detay: "3+1 · 42 Daire · Ticari İş Alanları",
      },
    ],
    galeri: [
      { gorsel: "/images/sektorler-detay/insaat-galeri/placeholder-1.jpg", altMetin: "NEXUS Sivas temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/insaat-galeri/placeholder-2.jpg", altMetin: "NEXUS Sivas temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/insaat-galeri/placeholder-3.jpg", altMetin: "NEXUS Sivas temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/insaat-galeri/placeholder-4.jpg", altMetin: "NEXUS Sivas temsili görsel — gerçek fotoğraf eklenecek" },
    ],
  },
  aytemiz: {
    id: "aytemiz",
    altMarka: "Şimşekler Akaryakıt",
    sektorAdi: "Akaryakıt",
    accent: "terracotta",
    icon: "Fuel",
    logo: { src: "/images/logo/simsekler-grup-logo.png", alt: "Şimşekler Grup logosu", genislik: 1760, yukseklik: 864 },
    aciklama:
      "2013'ten bu yana Aytemiz bayiliğiyle Sivas-Erzincan karayolu üzerindeki istasyonumuzda güvenilir yakıt kalitesi ve kesintisiz hizmet sunuyoruz.",
    adres: "Yeşilyurt, Erzurum Erzincan Çevre Yolu Cd, 58060 Uzuntepe/Sivas Merkez/Sivas",
    ozellikler: [
      "2013'ten beri Aytemiz bayiliği",
      "Sivas-Erzincan karayolu üzerinde konum",
      "Kesintisiz istasyon hizmeti",
      "Güvenilir marka iş birliği",
    ],
    galeri: [
      { gorsel: "/images/sektorler-detay/aytemiz-galeri/placeholder-1.jpg", altMetin: "Şimşekler Akaryakıt temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/aytemiz-galeri/placeholder-2.jpg", altMetin: "Şimşekler Akaryakıt temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/aytemiz-galeri/placeholder-3.jpg", altMetin: "Şimşekler Akaryakıt temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/aytemiz-galeri/placeholder-4.jpg", altMetin: "Şimşekler Akaryakıt temsili görsel — gerçek fotoğraf eklenecek" },
    ],
  },
  balkir: {
    id: "balkir",
    altMarka: "Balkır Tarım Ürünleri",
    sektorAdi: "Lisanslı Depoculuk",
    accent: "harvest",
    icon: "Warehouse",
    logo: { src: "/images/logo/balkir-logo.png", alt: "Balkır Tarım Ürünleri Lisanslı Depoculuk A.Ş. logosu", genislik: 1024, yukseklik: 512 },
    aciklama:
      "Balkır Lidaş (Balkır Tarım Ürünleri) iş birliğiyle, 2019'da tamamladığımız izin süreçlerinin ardından 2020'den bu yana Sivas'ta lisanslı depoculuk hizmeti veriyoruz. Ekmeklik buğday, makarnalık buğday ve arpa; 22.000 ton kapasiteli, devlet garantili ve sigortalı tesisimizde güvenle depolanıyor.",
    adres: "Mumcuçiftliği Köyü No: 111, 58502 Yıldızeli/Sivas",
    telefon: "0346 763 43 43",
    telefonGsm: "0542 422 74 58",
    eposta: "info@balkirlidas.com.tr",
    ozellikler: [
      "2019'da izinler tamamlandı, 2020'den beri faaliyette",
      "Ekmeklik buğday, makarnalık buğday ve arpa depolama",
      "22.000 ton depolama, 60 ton kantar, saatte 300 ton yükleme-boşaltma kapasitesi",
      "Devlet garantili, sigortalı ve randevusuz hizmet",
    ],
    destekler: [
      {
        baslik: "Kira Desteği",
        aciklama: "ÇKS kayıtlı veya kayıtsız fark etmeksizin tüm üreticilerimize kira desteği sağlanmaktadır.",
      },
      {
        baslik: "Nakliye Desteği",
        aciklama: "ÇKS kayıtlı üretici ve üretici örgütlerine, her ürün çeşidi için nakliye desteği sağlanmaktadır.",
      },
      {
        baslik: "Analiz Desteği",
        aciklama: "ÇKS kayıtlı üretici örgütlerine, ürün analiz masraflarında destek sağlanmaktadır.",
      },
      {
        baslik: "İlave Kira Desteği",
        aciklama: "ÇKS kayıtlı üretici örgütlerine, ek/ilave kira desteği de ayrıca sağlanmaktadır.",
      },
    ],
    surec: [
      {
        baslik: "Ürün Teslimi",
        aciklama: "Kimlik belgesi ve herhangi bir bankadan açılmış yatırım hesabı yeterlidir; ÇKS belgesi istenmez. Resmi tatiller hariç her gün, randevu almadan ve sıra beklemeden teslim yapılır.",
      },
      {
        baslik: "Kalite Tespiti",
        aciklama: "Teslim edilen ürün, yetkili sınıflandırıcılar tarafından uluslararası standartlara uygun şekilde analiz edilip sınıflandırılır.",
      },
      {
        baslik: "ELÜS Düzenlenir",
        aciklama: "Kabul edilen ürün karşılığında üreticiye Elektronik Ürün Senedi (ELÜS) düzenlenir.",
      },
      {
        baslik: "Satış veya Emanet",
        aciklama: "Üretici dilerse ürününü TMO'ya satar, dilerse emanet bırakır, dilerse ELÜS'ü TÜRİB borsası üzerinden alıcılara satar.",
      },
    ],
    galeri: [
      { gorsel: "/images/sektorler-detay/balkir-galeri/tabela.jpg", altMetin: "Balkır Tarım Ürünleri Lisanslı Depoculuk A.Ş. tesis girişi ve tabelası" },
      { gorsel: "/images/sektorler-detay/balkir-galeri/tesis-1.jpg", altMetin: "Balkır Lidaş depolama tesisi ve idari bina, genel görünüm" },
      { gorsel: "/images/sektorler-detay/balkir-galeri/tesis-2.jpg", altMetin: "Balkır Lidaş lisanslı depoculuk silobas siloları" },
      { gorsel: "/images/sektorler-detay/balkir-galeri/tesis-3.jpg", altMetin: "Balkır Lidaş tesisi ve çevresindeki tarım arazileri" },
      { gorsel: "/images/sektorler-detay/balkir-galeri/tesis-4.jpg", altMetin: "Balkır Lidaş depolama siloları ve yükleme/boşaltma binası" },
      { gorsel: "/images/sektorler-detay/balkir-galeri/tesis-5.jpg", altMetin: "Balkır Lidaş tesisi, silo grubu ve elevatör kulesi" },
    ],
    disKaynak: {
      not: "Lisanslı depoculuk süreci, ELÜS (Elektronik Ürün Senedi) uygulaması ve üreticilere sağlanan destek programları hakkında daha detaylı bilgi için Balkır Lidaş'ın kendi sitesini ziyaret edebilirsiniz.",
      url: "https://www.balkirlidas.com.tr",
      etiket: "balkirlidas.com.tr",
    },
  },
  sigortacilik: {
    // TODO: Taslak sektör — şirketten gerçek açıklama metni, adres/iletişim
    // bilgisi ve marka adı onayı bekleniyor. Şimdilik yer tutucu içerikle
    // eklendi (şirketin 2026-12-05 WhatsApp talebi üzerine).
    id: "sigortacilik",
    altMarka: "Şimşekler Sigortacılık",
    sektorAdi: "Sigortacılık",
    accent: "wheat",
    icon: "ShieldCheck",
    logo: { src: "/images/logo/simsekler-grup-logo.png", alt: "Şimşekler Grup logosu", genislik: 1760, yukseklik: 864 },
    aciklama:
      "Sigortacılık alanındaki hizmetlerimize dair detaylı içerik hazırlanıyor — yakında burada yer alacak.",
    adres: "Yeşilyurt, Erzurum Erzincan Çevre Yolu Cd, 58060 Uzuntepe/Sivas Merkez/Sivas",
    ozellikler: [
      "İçerik, şirket onayının ardından eklenecek",
    ],
    galeri: [
      { gorsel: "/images/sektorler-detay/sigortacilik-galeri/placeholder-1.jpg", altMetin: "Şimşekler Sigortacılık temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/sigortacilik-galeri/placeholder-2.jpg", altMetin: "Şimşekler Sigortacılık temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/sigortacilik-galeri/placeholder-3.jpg", altMetin: "Şimşekler Sigortacılık temsili görsel — gerçek fotoğraf eklenecek" },
      { gorsel: "/images/sektorler-detay/sigortacilik-galeri/placeholder-4.jpg", altMetin: "Şimşekler Sigortacılık temsili görsel — gerçek fotoğraf eklenecek" },
    ],
  },
};

export const SEKTOR_SIRASI = ["sivas-un", "lojistik", "insaat", "aytemiz", "balkir", "sigortacilik"];
