import { notFound } from "next/navigation";
import SektorDetaySayfasi from "@/components/SektorDetaySayfasi";
import { SEKTORLER_DETAY, SEKTOR_SIRASI } from "@/data/sektorlerData";

export function generateStaticParams() {
  return SEKTOR_SIRASI.map((slug) => ({ slug }));
}

export const dynamicParams = false;

// NOT: Next.js 15'te `params` artık bir Promise — bu yüzden hem
// generateMetadata hem de sayfa bileşeni async ve `await params` kullanıyor.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const sektor = SEKTORLER_DETAY[slug];
  if (!sektor) {
    return { title: "Sektör Bulunamadı | Şimşekler Grup" };
  }
  return {
    title: `${sektor.sektorAdi} (${sektor.altMarka}) | Şimşekler Grup`,
    description: sektor.aciklama,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!SEKTORLER_DETAY[slug]) {
    notFound();
  }
  return <SektorDetaySayfasi slug={slug} />;
}
