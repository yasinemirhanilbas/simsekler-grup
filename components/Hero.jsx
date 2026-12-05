"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

/**
 * Şimşekler Grup — Hero Bölümü
 *
 * Tasarım referansı: yolharitasısimseklergrup.md, Bölüm 6 (Sayfa Mimarisi), madde 2
 * - Tam ekran (min-h-screen), Sivas şehir fotoğrafı + koyu lacivert gradyan overlay
 * - Slogan: "Sivas'ımızın Yükselen Değeri"
 * - Birincil CTA: "Sektörlerimizi Keşfedin" (Bento-Grid'e kaydırır)
 *
 * Arka plan fotoğrafı: şirketin gerçek kurumsal sitesindeki (simseklergrup.com.tr)
 * ana sayfa slider görselinden alındı — Sivas'ın tarihi Kale Camii/Çifte Minareli
 * Medrese meydanı. Sivas gökdelen değil, tarihi meydanıyla tanınıyor; bu yüzden
 * jenerik bir sanayi görseli yerine şehrin gerçek, tanınabilir silüeti tercih
 * edildi — "Sivas'ımızın Yükselen Değeri" sloganıyla doğrudan örtüşüyor.
 */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.15 + i * 0.12, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative flex min-h-screen items-center overflow-hidden bg-anthracite-950"
    >
      {/* Arka plan fotoğrafı — Sivas meydanı (gerçek kurumsal siteden) */}
      <Image
        src="/images/hero/hero-sanayi.jpg"
        alt="Sivas'ın tarihi şehir meydanı"
        fill
        priority
        sizes="100vw"
        className="object-cover object-bottom opacity-60"
      />

      {/* Okunabilirlik için koyu gradyan katmanları */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-anthracite-950 via-anthracite-950/75 to-anthracite-950/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-anthracite-950 via-anthracite-950/80 to-transparent"
      />

      {/* Radyal ışık aksanları — bento bölümüyle aynı görsel dil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(201,154,59,0.14),transparent_35%),radial-gradient(circle_at_85%_25%,rgba(168,82,47,0.09),transparent_35%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pt-28 text-center">
        <motion.span
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-wheat-500/30 bg-wheat-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-wheat-400"
        >
          2006'dan Beri Sivas'ta
        </motion.span>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-display mt-6 text-4xl font-extrabold leading-tight tracking-tight text-cream-50 sm:text-5xl md:text-6xl"
        >
          Sivas'ımızın <span className="text-wheat-400">Yükselen Değeri</span>
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream-300/90 sm:text-lg"
        >
          Buğday unundan lojistiğe, inşaattan akaryakıt, lisanslı
          depoculuğa ve sigortacılığa uzanan altı sektörde büyüyen köklü bir
          Sivas markası olarak üretmeye ve bölgemize değer katmaya devam
          ediyoruz.
        </motion.p>

        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#sektorler"
            className="group inline-flex items-center gap-2 rounded-xl bg-wheat-500 px-6 py-3.5 text-sm font-semibold text-anthracite-950 transition-all duration-300 hover:bg-wheat-400 hover:shadow-lg hover:shadow-wheat-500/25"
          >
            Sektörlerimizi Keşfedin
            <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
          <a
            href="#iletisim"
            className="inline-flex items-center gap-2 rounded-xl border border-cream-100/15 bg-cream-100/[0.03] px-6 py-3.5 text-sm font-semibold text-cream-50 backdrop-blur-md transition-colors duration-300 hover:border-cream-100/30 hover:bg-cream-100/[0.08]"
          >
            Bize Ulaşın
          </a>
        </motion.div>
      </div>

      {/* Aşağı kaydırma göstergesi */}
      <motion.a
        href="#sektorler"
        aria-label="Aşağı kaydır"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cream-400 transition-colors hover:text-wheat-400"
      >
        <ChevronDown size={26} className="animate-bounce" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
