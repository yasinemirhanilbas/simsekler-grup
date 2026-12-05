import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

/**
 * Tasarım referansı: yolharitasısimseklergrup.md, Bölüm 5 (Marka Kimliği ve
 * Tasarım Sistemi) — gövde metni için Inter, başlıklar için Space Grotesk.
 * CSS değişkenleri olarak tanımlanıp Tailwind'de (`font-sans` / `font-display`)
 * kullanılıyor.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.simseklergrup.com.tr"),
  title: {
    default: "Şimşekler Grup | Sivas'ımızın Yükselen Değeri",
    template: "%s | Şimşekler Grup",
  },
  description:
    "2006'dan bu yana Sivas'ta; buğday unu, lojistik, inşaat, akaryakıt, lisanslı depoculuk ve sigortacılık sektörlerinde üretiyoruz.",
  openGraph: {
    title: "Şimşekler Grup | Sivas'ımızın Yükselen Değeri",
    description:
      "2006'dan bu yana Sivas'ta; buğday unu, lojistik, inşaat, akaryakıt, lisanslı depoculuk ve sigortacılık sektörlerinde üretiyoruz.",
    url: "https://www.simseklergrup.com.tr",
    siteName: "Şimşekler Grup",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Şimşekler Grup | Sivas'ımızın Yükselen Değeri",
    description:
      "2006'dan bu yana Sivas'ta; buğday unu, lojistik, inşaat, akaryakıt, lisanslı depoculuk ve sigortacılık sektörlerinde üretiyoruz.",
  },
};

export const viewport = {
  themeColor: "#f8f4ec",
};

/**
 * Organization yapısal verisi (JSON-LD) — arama motorlarının işletmeyi
 * doğru tanıması için. Sadece doğrulanmış gerçek bilgiler kullanıldı: adres,
 * telefon, e-posta, kuruluş yılı. Uydurma rakam/veri eklenmedi.
 *
 * NOT: Grup tek bir merkez adresten değil, üç farklı fiziksel lokasyondan
 * hizmet veriyor — bu yüzden tek bir üst düzey "address" yerine her alt
 * işletmenin kendi gerçek adresi ayrı ayrı tanımlandı. Un Fabrikası, grubun
 * en uzun süredir faaliyette olan üretim tesisi olduğu için üst düzey
 * Organization adresi olarak da kullanıldı (grubun kendisi 2006'da, Un
 * Fabrikası'nın kendisi ise 2007'de kuruldu — bkz. foundingDate alanları).
 * NEXUS Sivas (inşaat) için henüz bir lokasyon bilgisi verilmediğinden
 * adressiz bırakıldı.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Şimşekler Grup",
  url: "https://www.simseklergrup.com.tr",
  foundingDate: "2006",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Yenişehir, 51-Mahmut Özdemir Cd.",
    addressLocality: "İşhanı, Merkez",
    addressRegion: "Sivas",
    postalCode: "58000",
    addressCountry: "TR",
  },
  telephone: "+90 346 217 16 42",
  email: "sivasun58@hotmail.com",
  subOrganization: [
    {
      "@type": "Organization",
      name: "Sivas Un",
      foundingDate: "2007",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Yenişehir, 51-Mahmut Özdemir Cd.",
        addressLocality: "İşhanı, Merkez",
        addressRegion: "Sivas",
        postalCode: "58000",
        addressCountry: "TR",
      },
    },
    {
      "@type": "Organization",
      name: "Şimşekler Lojistik",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Yeşilyurt, Erzurum Erzincan Çevre Yolu Cd.",
        addressLocality: "Uzuntepe, Merkez",
        addressRegion: "Sivas",
        postalCode: "58060",
        addressCountry: "TR",
      },
    },
    { "@type": "Organization", name: "NEXUS Sivas" },
    { "@type": "Organization", name: "Şimşekler Sigortacılık" }, // TODO: marka adı ve kuruluş yılı şirket onayı bekliyor
    {
      "@type": "Organization",
      name: "Şimşekler Akaryakıt",
      foundingDate: "2013",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Yeşilyurt, Erzurum Erzincan Çevre Yolu Cd.",
        addressLocality: "Uzuntepe, Merkez",
        addressRegion: "Sivas",
        postalCode: "58060",
        addressCountry: "TR",
      },
    },
    {
      "@type": "Organization",
      name: "Balkır Tarım Ürünleri",
      foundingDate: "2020",
      telephone: "+90 346 763 43 43",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Mumcuçiftliği Köyü No: 111",
        addressLocality: "Yıldızeli",
        addressRegion: "Sivas",
        postalCode: "58502",
        addressCountry: "TR",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-cream-50 font-sans antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* Klavye kullanıcıları için "içeriğe atla" bağlantısı — sadece
            odaklanınca görünür olur, sabit Header'ı atlayıp doğrudan sayfa
            içeriğine gitmeyi sağlar. */}
        <a
          href="#ana-icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-wheat-500 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-anthracite-950"
        >
          İçeriğe geç
        </a>
        {children}
      </body>
    </html>
  );
}
