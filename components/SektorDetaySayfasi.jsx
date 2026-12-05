"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Wheat, Truck, Forklift, Fuel, Warehouse, ShieldCheck, CircleCheck, ArrowRight, MapPin, ExternalLink, Instagram, Globe, Phone, Building2, Mail, HandCoins } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import UrunlerKatalogu from "./UrunlerKatalogu";
import { SEKTORLER_DETAY, SEKTOR_SIRASI } from "@/data/sektorlerData";

// Balkır için ana sayfadaki bento kartından farklı, tabelası görünen bir kadraj
// kullanılıyor (ikisi de gerçek Balkır Lidaş tesis fotoğrafı); diğer sektörlerde
// dosya adı doğrudan slug ile eşleşiyor.
function sektorGorselYolu(slug) {
  if (slug === "balkir") return "/images/sektorler-detay/balkir-detay.jpg";
  return `/images/sektorler/${slug}.jpg`;
}

/**
 * Şimşekler Grup — Sektör Detay Sayfası (tek şablon, 5 sektör için ortak)
 *
 * Tasarım referansı: yolharitasısimseklergrup.md, Bölüm 6 (Sayfa Mimarisi), madde 8
 *
 * Next.js kullanımı için önerilen yol: dinamik route.
 *   app/sektorler/[slug]/page.jsx
 *     export default function Page({ params }) {
 *       return <SektorDetaySayfasi slug={params.slug} />;
 *     }
 *   generateStaticParams() → SEKTOR_SIRASI.map(slug => ({ slug }))
 *
 * Bu tek şablon SEKTORLER_DETAY config'inden veri okuyarak 5 sektörün de
 * sayfasını üretir — 5 ayrı dosya yerine tek, bakımı kolay bir bileşen.
 */

const IKONLAR = { Wheat, Truck, Forklift, Fuel, Warehouse, ShieldCheck };

const ACCENT_CLASSES = {
  wheat: {
    badge: "bg-wheat-500/15 text-wheat-600 ring-1 ring-wheat-500/30",
    iconWrap: "bg-wheat-500/10 text-wheat-600 ring-1 ring-wheat-500/25",
    glow: "bg-wheat-500/8",
    link: "text-wheat-600 hover:text-wheat-300",
  },
  terracotta: {
    badge: "bg-terracotta-500/15 text-terracotta-400 ring-1 ring-terracotta-500/30",
    iconWrap: "bg-terracotta-500/10 text-terracotta-400 ring-1 ring-terracotta-500/25",
    glow: "bg-terracotta-500/8",
    link: "text-terracotta-400 hover:text-terracotta-300",
  },
  harvest: {
    badge: "bg-harvest-500/15 text-harvest-400 ring-1 ring-harvest-500/30",
    iconWrap: "bg-harvest-500/10 text-harvest-400 ring-1 ring-harvest-500/25",
    glow: "bg-harvest-500/8",
    link: "text-harvest-400 hover:text-harvest-300",
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

export default function SektorDetaySayfasi({ slug }) {
  const sektor = SEKTORLER_DETAY[slug];

  if (!sektor) {
    return (
      <>
        <Header />
        <main className="flex min-h-[60vh] items-center justify-center px-6 pt-24 text-center">
          <p className="text-cream-600">Sektör bulunamadı.</p>
        </main>
        <Footer />
      </>
    );
  }

  const { altMarka, sektorAdi, accent, icon, logo, aciklama, adres, telefon, telefonGsm, eposta, website, instagram, ozellikler, projeler, urunler, destekler, surec, galeri, disKaynak } = sektor;
  const Icon = IKONLAR[icon];
  const a = ACCENT_CLASSES[accent];
  const digerSektorler = SEKTOR_SIRASI.filter((s) => s !== slug).map((s) => SEKTORLER_DETAY[s]);

  return (
    <>
      <Header />
      <main id="ana-icerik">
        {/* Sayfa başlığı — anasayfadaki Hero ve Kurumsal sayfasındaki SayfaBasligi ile aynı
            sebeple (büyük fotoğraf + okunabilirlik) bilinçli olarak koyu bırakıldı; sayfanın
            geri kalanı açık temaya geçti (bkz. proje notları, "karma" tema). */}
        <section className="relative overflow-hidden bg-anthracite-950 px-6 pb-16 pt-36 md:pb-20 md:pt-40">
          <Image
            src={sektorGorselYolu(slug)}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-anthracite-950 via-anthracite-950/80 to-anthracite-950"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl ${a.glow}`}
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-cream-400">
              <Link href="/" className="transition-colors hover:text-wheat-400">
                Anasayfa
              </Link>
              <span className="mx-2 text-cream-600">/</span>
              <Link href="/#sektorler" className="transition-colors hover:text-wheat-400">
                Sektörler
              </Link>
              <span className="mx-2 text-cream-600">/</span>
              <span className="text-cream-300">{sektorAdi}</span>
            </nav>

            {logo && (
              <div className="mt-6 flex justify-center">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.genislik}
                  height={logo.yukseklik}
                  className="h-16 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:h-20"
                />
              </div>
            )}

            <span
              className={`mt-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest ${a.badge}`}
            >
              <Icon size={14} aria-hidden="true" />
              {altMarka}
            </span>

            <h1 className="font-display mt-4 text-4xl font-extrabold tracking-tight text-cream-50 sm:text-5xl">
              {sektorAdi}
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream-300/90">
              {aciklama}
            </p>

            {(adres || telefon || telefonGsm || eposta || website || instagram) && (
              <div className="mt-8 flex justify-center">
                <div className="flex max-w-md items-start gap-4 rounded-2xl border border-cream-100/10 bg-cream-100/[0.03] p-5 text-left backdrop-blur-md">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${a.iconWrap}`}>
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    {adres ? (
                      <p className="text-sm leading-relaxed text-cream-100">{adres}</p>
                    ) : (
                      <p className="text-sm font-medium text-cream-100">{altMarka}</p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                      {adres && (
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(adres)}`}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${a.link}`}
                        >
                          Haritada Aç
                          <ExternalLink size={11} aria-hidden="true" />
                        </a>
                      )}

                      {telefon && (
                        <a
                          href={`tel:${telefon.replace(/\s/g, "")}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cream-300 transition-colors hover:text-cream-50"
                        >
                          <Phone size={12} aria-hidden="true" />
                          {telefon}
                        </a>
                      )}

                      {telefonGsm && (
                        <a
                          href={`tel:${telefonGsm.replace(/\s/g, "")}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cream-300 transition-colors hover:text-cream-50"
                        >
                          <Phone size={12} aria-hidden="true" />
                          {telefonGsm}
                        </a>
                      )}

                      {eposta && (
                        <a
                          href={`mailto:${eposta}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cream-300 transition-colors hover:text-cream-50"
                        >
                          <Mail size={12} aria-hidden="true" />
                          {eposta}
                        </a>
                      )}

                      {website && (
                        <a
                          href={website}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cream-300 transition-colors hover:text-cream-50"
                        >
                          <Globe size={12} aria-hidden="true" />
                          {website.replace(/^https?:\/\//, "")}
                        </a>
                      )}

                      {instagram && (
                        <a
                          href={instagram}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cream-300 transition-colors hover:text-cream-50"
                        >
                          <Instagram size={12} aria-hidden="true" />
                          Instagram
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Özellikler */}
        <section className="relative bg-cream-50 px-6 py-16 md:py-20">
          {/* Dikiş geçişi — üstteki sayfa başlığı bilinçli olarak koyu kaldı, bu
              bölüm açık zemine geçiyor; sınırdaki sert kesmeyi gizlemek için
              Hero → Sektörler geçişiyle birebir aynı yöntem (bkz. SektorlerBentoGrid.jsx). */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-anthracite-950 to-transparent md:h-32"
          />
          <div className="relative mx-auto max-w-3xl">
            <div className="grid gap-4 sm:grid-cols-2">
              {ozellikler.map((ozellik, i) => (
                <motion.div
                  key={ozellik}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={fadeUp}
                  className="flex items-start gap-3 rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] p-5 backdrop-blur-md"
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${a.iconWrap}`}>
                    <CircleCheck size={16} aria-hidden="true" />
                  </span>
                  <p className="pt-1.5 text-sm font-medium text-anthracite-800">{ozellik}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Destekler — sadece "destekler" verisi olan sektörlerde (şu an yalnızca Balkır) gösterilir */}
        {destekler && destekler.length > 0 && (
          <section className="border-t border-anthracite-900/10 bg-cream-50 px-6 py-16 md:py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-10 text-center">
                <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
                  Destekler
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-anthracite-900 md:text-3xl">
                  Üreticilerimize Sağladığımız Destekler
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {destekler.map((destek, i) => (
                  <motion.div
                    key={destek.baslik}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    variants={fadeUp}
                    className="flex items-start gap-3 rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] p-5 backdrop-blur-md"
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${a.iconWrap}`}>
                      <HandCoins size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-anthracite-900">{destek.baslik}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-cream-600">{destek.aciklama}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Süreç — sadece "surec" verisi olan sektörlerde (şu an yalnızca Balkır) gösterilir */}
        {surec && surec.length > 0 && (
          <section className="border-t border-anthracite-900/10 bg-cream-50 px-6 py-16 md:py-20">
            <div className="mx-auto max-w-3xl">
              <div className="mb-10 text-center">
                <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
                  Nasıl Çalışır?
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-anthracite-900 md:text-3xl">
                  Depolama Süreci
                </h2>
              </div>

              <div className="flex flex-col gap-4">
                {surec.map((adim, i) => (
                  <motion.div
                    key={adim.baslik}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    variants={fadeUp}
                    className="flex items-start gap-4 rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] p-5 backdrop-blur-md"
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${a.iconWrap}`}>
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-anthracite-900">{adim.baslik}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-cream-600">{adim.aciklama}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Galeri — sadece "galeri" verisi olan sektörlerde (şu an yalnızca Balkır) gösterilir */}
        {galeri && galeri.length > 0 && (
          <section className="border-t border-anthracite-900/10 bg-cream-50 px-6 py-16 md:py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-10 text-center">
                <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
                  Tesisten Görüntüler
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-anthracite-900 md:text-3xl">
                  {altMarka} Tesisi
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {galeri.map((foto, i) => (
                  <motion.div
                    key={foto.gorsel}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035]"
                  >
                    <Image
                      src={foto.gorsel}
                      alt={foto.altMetin}
                      fill
                      sizes="(min-width: 640px) 33vw, 50vw"
                      className="object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Dış kaynak yönlendirmesi — sadece "disKaynak" verisi olan sektörlerde (şu an yalnızca Balkır) gösterilir */}
        {disKaynak && (
          <section className="bg-cream-50 px-6 pb-16 md:pb-20">
            <div className="mx-auto max-w-3xl">
              <div className="flex flex-col items-start gap-4 rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] p-6 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${a.iconWrap}`}>
                    <Globe size={18} aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed text-anthracite-700">{disKaynak.not}</p>
                </div>
                <a
                  href={disKaynak.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-300 ${a.badge}`}
                >
                  {disKaynak.etiket}
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Ürünlerimiz — sadece "urunler" verisi olan sektörlerde (şu an yalnızca Sivas Un) gösterilir */}
        {urunler && urunler.length > 0 && <UrunlerKatalogu urunler={urunler} accent={accent} />}

        {/* Projelerimiz — sadece "projeler" verisi olan sektörlerde (şu an yalnızca NEXUS) gösterilir */}
        {projeler && projeler.length > 0 && (
          <section className="border-t border-anthracite-900/10 bg-cream-50 px-6 py-16 md:py-20">
            <div className="mx-auto max-w-5xl">
              <div className="mb-10 text-center">
                <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
                  Projelerimiz
                </span>
                <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-anthracite-900 md:text-3xl">
                  Sivas'ta Yükselen {projeler.length} Proje
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {projeler.map((proje, i) => (
                  <motion.div
                    key={proje.ad}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                    className="rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] p-6 backdrop-blur-md"
                  >
                    <div className="flex items-start gap-3">
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${a.iconWrap}`}>
                        <Building2 size={18} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-anthracite-900">{proje.ad}</h3>
                        <p className="text-xs font-medium uppercase tracking-wide text-terracotta-400/80">
                          {proje.konum}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-cream-600">{proje.aciklama}</p>
                    <p className="mt-4 text-xs font-medium text-cream-600">{proje.detay}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="border-y border-anthracite-900/10 bg-cream-50 px-6 py-16 text-center md:py-20">
          <h2 className="font-display text-2xl font-bold tracking-tight text-anthracite-900 md:text-3xl">
            {altMarka} Hakkında Sorularınız mı Var?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-cream-600">
            Bu sektörle ilgili merak ettiğiniz her konuda size yardımcı olmaktan memnuniyet duyarız.
          </p>
          <Link
            href="/#iletisim"
            className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-wheat-500 px-6 py-3.5 text-sm font-semibold text-anthracite-950 transition-all duration-300 hover:bg-wheat-400 hover:shadow-lg hover:shadow-wheat-500/25"
          >
            Bizimle İletişime Geçin
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
        </section>

        {/* Diğer sektörler */}
        <section className="bg-cream-50 px-6 py-16 md:py-20">
          <div className="mx-auto max-w-4xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-wheat-600">
              Diğer Sektörlerimiz
            </span>
            <div className="mt-5 flex flex-wrap gap-2">
              {digerSektorler.map((s) => (
                <Link
                  key={s.id}
                  href={`/sektorler/${s.id}`}
                  className="rounded-full border border-anthracite-900/10 bg-anthracite-950/[0.035] px-4 py-2 text-sm font-medium text-anthracite-700 transition-colors duration-300 hover:border-wheat-500/40 hover:text-wheat-600"
                >
                  {s.altMarka}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
