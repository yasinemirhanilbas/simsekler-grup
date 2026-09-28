import { SEKTOR_SIRASI } from "@/data/sektorlerData";

const BASE_URL = "https://www.simseklergrup.com.tr";

export default function sitemap() {
  const now = new Date();

  const sabitSayfalar = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/kurumsal`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];

  const sektorSayfalari = SEKTOR_SIRASI.map((slug) => ({
    url: `${BASE_URL}/sektorler/${slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...sabitSayfalar, ...sektorSayfalari];
}
