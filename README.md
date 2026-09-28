# Şimşekler Grup — Web Sitesi (Next.js)

Bu klasör, `yolharitasısimseklergrup.md` yol haritasında tasarlanan Şimşekler
Grup web sitesinin gerçek, çalıştırılabilir Next.js projesidir. Daha önce
tek tek `onizleme.html` dosyalarıyla önizlediğiniz tüm bölümler (Header,
Hero, Sektörler Bento-Grid, Sayılarla Biz, Hakkımızda Özeti, İletişim,
Footer) ve alt sayfalar (Kurumsal, 5 sektör detay sayfası) burada gerçek
React bileşenleri ve sayfa yönlendirmeleriyle bir araya getirildi.

## Kurulum ve Çalıştırma

Bilgisayarınızda [Node.js](https://nodejs.org) (18 veya üzeri) kurulu
olmalı. Kurulduktan sonra bu klasörde bir terminal açıp sırasıyla:

```bash
npm install
npm run dev
```

komutlarını çalıştırın. Ardından tarayıcınızda `http://localhost:3001`
adresini açarak siteyi görebilirsiniz (3000 yerine 3001 kullanılıyor —
başka bir projeyle çakışmaması için port sabitlendi). `npm run dev`
çalışırken yaptığınız değişiklikler anında tarayıcıya yansır.

Gerçek sunucuya yüklemeden önce üretim derlemesini test etmek isterseniz:

```bash
npm run build
npm run start
```

## Klasör Yapısı

- `app/` — Next.js sayfa yönlendirmeleri (App Router):
  - `app/page.jsx` → Anasayfa (`/`)
  - `app/kurumsal/page.jsx` → Kurumsal / Tarihçe sayfası (`/kurumsal`)
  - `app/sektorler/[slug]/page.jsx` → 5 sektör detay sayfası
    (`/sektorler/sivas-un`, `/sektorler/lojistik`, `/sektorler/insaat`,
    `/sektorler/aytemiz`, `/sektorler/balkir`)
- `components/` — Tüm bölüm ve sayfa bileşenleri (Header, Hero,
  SektorlerBentoGrid, SayilarlaBiz, HakkimizdaOzeti, Iletisim, Footer,
  KurumsalSayfasi, SektorDetaySayfasi)
- `data/sektorlerData.js` — 5 sektörün ortak veri kaynağı; sektör detay
  sayfaları tek bir şablondan (`SektorDetaySayfasi.jsx`) bu veriyle üretiliyor

## Ayrıca Eklenenler (asset beklemeden yapılabilecek işler)

Gerçek görseller gelmeden önce, projenin "gerçek bir web sitesi" olması için
gereken şu teknik/altyapı işleri de tamamlandı:

- **Yazı tipleri**: Marka kimliğinde belirtilen Inter (gövde metni) ve Space
  Grotesk (başlıklar) `next/font/google` ile entegre edildi — sistem
  fontları yerine artık gerçek tipografi kullanılıyor.
- **SEO**: Her sayfa için başlık/açıklama meta verileri, Open Graph/Twitter
  kartları, `robots.txt`, `sitemap.xml` ve Organization yapısal verisi
  (JSON-LD — sadece doğrulanmış gerçek adres/telefon/e-posta ile) eklendi.
- **404 sayfası**: Next.js'in varsayılan düz sayfası yerine, sitenin kendi
  tasarım diliyle uyumlu özel bir "sayfa bulunamadı" ekranı (`app/not-found.jsx`).
- **Gezinme/route düzeltmesi**: Sektörler bölümüne ait `id="sektorler"`
  eksikliği (Header/Footer'daki linkler hiçbir yere gitmiyordu) düzeltildi;
  sabit header'ın içerik üzerine binmemesi için çapa hedeflerine
  `scroll-margin` eklendi; sayfa içi tüm gezinme `next/link` ile istemci
  tarafı geçişe çevrildi (daha hızlı, prefetch'li gezinme).
- **Bağımlılık güvenliği**: Next.js sürümü, bilinen güvenlik açıklarını
  (Server Actions/SSRF/cache zehirlenmesi gibi) içeren 14.2.15'ten güncel
  ve desteklenen 15.5.24 sürümüne yükseltildi; ESLint (`next/core-web-vitals`)
  projeye eklendi ve `npm run lint` artık gerçek anlamda çalışıyor.

## Şu An Yer Tutucu Olan Kısımlar

Sitenin metin içeriği ve gezinme yapısı gerçek, ama bazı görseller henüz
yer tutucu:

- Header/Footer logosu: "ŞG" harf rozeti (gerçek logo yerine)
- Hero arka planı: elle çizilmiş vektörel Sivas silüeti (gerçek drone/şehir
  fotoğrafı yerine)
- Footer sosyal medya ikonları: `href="#"` (gerçek Instagram/Facebook/
  LinkedIn hesap linkleri netleşince güncellenmeli — bkz. `Footer.jsx`
  içindeki `// TODO` notu)
- İletişim bölümündeki harita kartı: basit bir desen + "Google Haritalar'da
  Aç" linki (gömülü harita değil)

Gerçek logolar ve fotoğraflar elinize geçtiğinde, `public/` klasörüne
eklenip ilgili bileşenlerde kullanılabilir.

## Tasarım Referansı

Tüm tasarım kararları ve yol haritası için: `yolharitasısimseklergrup.md`
