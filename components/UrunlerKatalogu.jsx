"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Package } from "lucide-react";

/**
 * Şimşekler Grup — Ürünlerimiz Kataloğu ("spotlight" düzeni)
 *
 * Sivas Un sektör detay sayfasında kullanılıyor. Ürün verisi
 * data/sektorlerData.js içindeki sivas-un.urunler dizisinden geliyor —
 * gerçek ürün fotoğrafları ve net ağırlıklar, kaynağı sektorlerData.js'in
 * başındaki yorumda belirtilen ürün sayfasından doğrulanmıştır.
 *
 * İlk denemede (yatay kart slider) ürün görselleri düz/öne çıkmıyor
 * bulunduğu, ikinci denemede (parlak altın degrade zeminli "hero" görsel)
 * ise renk/stil sitenin genel koyu-sade diliyle uyuşmadığı için üçüncü
 * sürümde aynı "büyük görsel + küçük resim şeridi" mantığı korunup, tüm
 * renklendirme sitenin geri kalanında zaten kullanılan sade dile çekildi:
 * parlak degrade/glow ve dolgu rozetler kaldırıldı, bunun yerine Özellikler
 * kartlarıyla ve sayfa başlığındaki sektör rozetiyle birebir aynı
 * "bg-anthracite-950/[0.035] border-anthracite-900/10" kart zemini ve soluk
 * "bg-{accent}-500/15 text-{accent}-400 ring-1 ring-{accent}-500/30" rozet
 * stili kullanıldı. Dördüncü düzenlemede ok tuşları (‹ ›), başlığın altından
 * alınıp görselin tam sol/sağ kenarına, dikeyde ortalanmış şekilde
 * yerleştirildi — klasik bir galeri/carousel ok konumu.
 */

const ACCENT_CLASSES = {
  wheat: {
    badge: "bg-wheat-500/15 text-wheat-600 ring-1 ring-wheat-500/30",
    counter: "text-wheat-600",
    activeThumb: "border-wheat-500/50 ring-2 ring-wheat-500/20",
    nav: "border-anthracite-900/15 bg-cream-50/70 text-anthracite-800 hover:border-wheat-500/50 hover:text-wheat-600 hover:bg-cream-50/85",
  },
  terracotta: {
    badge: "bg-terracotta-500/15 text-terracotta-400 ring-1 ring-terracotta-500/30",
    counter: "text-terracotta-400",
    activeThumb: "border-terracotta-500/50 ring-2 ring-terracotta-500/20",
    nav: "border-anthracite-900/15 bg-cream-50/70 text-anthracite-800 hover:border-terracotta-500/50 hover:text-terracotta-400 hover:bg-cream-50/85",
  },
  harvest: {
    badge: "bg-harvest-500/15 text-harvest-400 ring-1 ring-harvest-500/30",
    counter: "text-harvest-400",
    activeThumb: "border-harvest-500/50 ring-2 ring-harvest-500/20",
    nav: "border-anthracite-900/15 bg-cream-50/70 text-anthracite-800 hover:border-harvest-500/50 hover:text-harvest-400 hover:bg-cream-50/85",
  },
};

export default function UrunlerKatalogu({ urunler, accent = "wheat" }) {
  const [index, setIndex] = useState(0);
  const a = ACCENT_CLASSES[accent] ?? ACCENT_CLASSES.wheat;
  const urun = urunler[index];
  const toplam = urunler.length;

  const git = (yon) => setIndex((i) => (i + yon + toplam) % toplam);

  return (
    <section className="border-t border-anthracite-900/10 bg-cream-50 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
            Ürünlerimiz
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-anthracite-900 md:text-3xl">
            {toplam} Farklı Un ve Yem Çeşidi
          </h2>
        </div>

        <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
          {/* Öne çıkan ürün görseli — kaydırma okları görselin sol/sağ kenarında */}
          <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] backdrop-blur-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={urun.ad}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative h-[80%] w-[70%]"
              >
                <Image
                  src={urun.gorsel}
                  alt={`${urun.ad}, Net ${urun.net}`}
                  fill
                  sizes="(min-width: 768px) 360px, 300px"
                  className="object-contain"
                  priority={index === 0}
                />
              </motion.div>
            </AnimatePresence>

            {urun.kategori && (
              <span
                className={`absolute left-5 top-5 z-10 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide backdrop-blur-md ${a.badge}`}
              >
                {urun.kategori}
              </span>
            )}

            <button
              type="button"
              onClick={() => git(-1)}
              aria-label="Önceki ürün"
              className={`absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-300 ${a.nav}`}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => git(1)}
              aria-label="Sonraki ürün"
              className={`absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-300 ${a.nav}`}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Detay ve kontroller */}
          <div className="text-center md:text-left">
            <p className={`text-xs font-bold tracking-[0.2em] ${a.counter}`}>
              {String(index + 1).padStart(2, "0")} / {String(toplam).padStart(2, "0")}
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={urun.ad}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-anthracite-900 md:text-3xl">
                  {urun.ad}
                </h3>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-sm font-medium text-cream-600 md:justify-start">
                  <Package size={14} aria-hidden="true" />
                  Net {urun.net}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Küçük resim şeridi — doğrudan bir ürüne atlamak için */}
            <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
              {urunler.map((u, i) => (
                <button
                  key={u.ad}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={u.ad}
                  aria-current={i === index}
                  className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border bg-cream-50 transition-all duration-300 ${
                    i === index ? a.activeThumb : "border-anthracite-900/10 opacity-50 hover:opacity-90"
                  }`}
                >
                  <Image src={u.gorsel} alt="" fill sizes="56px" className="object-contain p-1" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
