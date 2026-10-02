"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, TrendingUp, Layers, Wheat, Warehouse, Truck } from "lucide-react";

/**
 * Şimşekler Grup — "Sayılarla Şimşekler Grup" İstatistik Şeridi
 *
 * Tasarım referansı: yolharitasısimseklergrup.md, Bölüm 6 (Sayfa Mimarisi), madde 3
 * - 1998'den bu yana geçen yıl (dinamik hesaplanır — site her açıldığında güncel kalır)
 * - 5 sektör
 * - Kart görünüme girince sayma (count-up) animasyonu
 *
 * NOT: Sadece doğrulanmış/gerçek verilere dayalı istatistikler kullanıldı.
 * Kapasite/tecrübe kartları, bu oturumda ayrı ayrı doğrulanmış rakamlara dayanıyor:
 *   - 200 ton/gün: Sivas Un'un mevcut üretim kapasitesi (simseklergrup.com.tr
 *     /sivas-un-kurumsal sayfasından, bkz. data/sektorlerData.js üstündeki not)
 *   - 22.000 ton: Balkır Lidaş'ın depolama kapasitesi (balkirlidas.com.tr ana
 *     sayfasındaki sayaç bileşeninin data-to-value niteliğinden okundu,
 *     bkz. data/sektorlerData.js üstündeki not)
 *   - 1974: Şimşekler Lojistik'in hizmete başladığı yıl — grubun 1998'deki
 *     resmi kuruluşundan bile önce başlamış (bkz. data/sektorlerData.js
 *     üstündeki not ve KurumsalSayfasi.jsx'teki Güvenilirlik değer kartı).
 *     Dinamik hesaplanır, tıpkı KURULUS_YILI gibi.
 */

const KURULUS_YILI = 1998;
const LOJISTIK_BASLANGIC_YILI = 1974;

function useCountUp(target, { duration = 1400, startOnView = true } = {}) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(!startOnView);

  useEffect(() => {
    if (!startOnView || !ref.current) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!started) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out-cubic
      setValue(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target, duration]);

  return [ref, value];
}

function IstatistikKarti({ Icon, target, suffix = "", label, delay = 0, format = false }) {
  const [ref, value] = useCountUp(target);
  const gosterilenDeger = format ? value.toLocaleString("tr-TR") : value;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="flex flex-col items-center gap-3 rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] px-4 py-7 text-center backdrop-blur-md"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-wheat-500/10 text-wheat-600 ring-1 ring-wheat-500/25">
        <Icon size={20} aria-hidden="true" />
      </span>
      <span className="text-3xl font-extrabold tracking-tight text-anthracite-900 sm:text-4xl">
        {gosterilenDeger}
        <span className="text-wheat-600">{suffix}</span>
      </span>
      <span className="text-sm font-medium text-cream-600">{label}</span>
    </motion.div>
  );
}

export default function SayilarlaBiz() {
  const yilSayisi = new Date().getFullYear() - KURULUS_YILI;
  const lojistikYilSayisi = new Date().getFullYear() - LOJISTIK_BASLANGIC_YILI;

  return (
    <section className="relative border-y border-anthracite-900/10 bg-cream-50 px-6 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <IstatistikKarti Icon={CalendarDays} target={KURULUS_YILI} label="Kuruluş Yılı" delay={0} />
        <IstatistikKarti Icon={TrendingUp} target={yilSayisi} suffix="+" label="Yıllık Sektör Tecrübesi" delay={0.1} />
        <IstatistikKarti Icon={Layers} target={5} label="Farklı Sektörde Faaliyet" delay={0.2} />
        <IstatistikKarti
          Icon={Wheat}
          target={200}
          suffix=" ton/gün"
          label="Sivas Un Üretim Kapasitesi"
          delay={0.3}
        />
        <IstatistikKarti
          Icon={Warehouse}
          target={22000}
          suffix=" ton"
          label="Balkır Depolama Kapasitesi"
          delay={0.4}
          format
        />
        <IstatistikKarti
          Icon={Truck}
          target={lojistikYilSayisi}
          suffix="+"
          label="Yıllık Lojistik Tecrübesi"
          delay={0.5}
        />
      </div>
    </section>
  );
}
