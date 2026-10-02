import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/**
 * Şimşekler Grup — Özel 404 Sayfası
 *
 * Next.js'in varsayılan düz beyaz 404 sayfası yerine, sitenin geri kalanıyla
 * aynı koyu lacivert + kehribar tasarım dilini taşıyan, Header/Footer'lı
 * bir "sayfa bulunamadı" ekranı.
 */
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="ana-icerik" className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-cream-50 via-cream-100 to-cream-50 px-6 pt-24 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
          404
        </span>
        <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-anthracite-900 sm:text-4xl">
          Aradığınız Sayfa Bulunamadı
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-anthracite-700/90">
          Bu bağlantı taşınmış ya da hiç var olmamış olabilir. Anasayfaya
          dönerek sektörlerimize ve iletişim bilgilerimize ulaşabilirsiniz.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-wheat-500 px-6 py-3.5 text-sm font-semibold text-anthracite-950 transition-all duration-300 hover:bg-wheat-400 hover:shadow-lg hover:shadow-wheat-500/25"
        >
          Anasayfaya Dön
        </Link>
      </main>
      <Footer />
    </>
  );
}
