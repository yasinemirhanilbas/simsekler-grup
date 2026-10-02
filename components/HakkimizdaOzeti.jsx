"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Award, MapPin } from "lucide-react";

/**
 * Şimşekler Grup — Hakkımızda Özeti
 *
 * Tasarım referansı: yolharitasısimseklergrup.md, Bölüm 6 (Sayfa Mimarisi), madde 5
 * - Kısa kurumsal hikaye + "Devamını Oku" bağlantısı (ayrı Kurumsal sayfasına, #kurumsal)
 * - Sağda üç kısa değer kartı — sadece doğrulanabilir/iddialı olmayan ifadeler kullanıldı
 *
 * NOT: Bu kartlar, Kurumsal sayfasındaki (KurumsalSayfasi.jsx) tam
 * "Değerlerimiz" bölümüyle aynı doğrulanmış gerçeklere (1974/1998 tarihleri,
 * Sivas Un'un 10→200 ton/gün büyümesi) dayanıyor, sadece burada daha kısa
 * bir özet olarak veriliyor. İki bölüm arasında farklı/tutarsız iddialar
 * olmaması için ikisi birlikte güncellenmeli.
 */

const DEGERLER = [
  {
    Icon: ShieldCheck,
    baslik: "Güvenilirlik",
    aciklama:
      "Ailemizin ilk işi 1974'te başladı, Şimşekler Grup 1998'de resmen kuruldu; yarım asrı aşan bu süreklilik güvenilirliğimizin en somut kanıtı.",
  },
  {
    Icon: Award,
    baslik: "Kalite",
    aciklama:
      "Sivas Un fabrikamız 10 ton/günlük üretimle başladı, bugün modern değirmen teknolojimizin somut sonucu olan 200 ton/günlük kapasiteye ulaştı.",
  },
  {
    Icon: MapPin,
    baslik: "Yerellik",
    aciklama:
      "5 sektörümüzün tamamı Sivas sınırları içinde faaliyet gösteriyor; hep bu şehir için çalışıyoruz.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function HakkimizdaOzeti() {
  return (
    <section id="kurumsal-ozet" className="bg-cream-50 px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-5 lg:items-start lg:gap-10">
        {/* Sol: kurumsal hikaye */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="lg:col-span-3"
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
            Kurumsal
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-anthracite-900 md:text-4xl">
            Sivas'ın Köklerinden Güç Alan Bir Sanayi Grubu
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-anthracite-700/90">
            1974'te lojistikle başlayan, 1998'de Şimşekler Grup çatısı
            altında resmileşen yolculuğumuz bugün buğday unundan lojistiğe,
            inşaattan akaryakıt ve depoculuğa uzanan beş farklı sektörde
            sürüyor. Büyürken şehrimize olan bağlılığımızdan ödün vermedik;
            attığımız her adımı Sivas'a ve çalışanlarımıza değer katacak
            şekilde attık.
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-anthracite-700/90">
            Sivas Un, Şimşekler Lojistik, NEXUS Sivas, Şimşekler Akaryakıt ve
            Balkır Tarım Ürünleri çatımız altında, tek bir ortak ilkeyle
            hareket ediyoruz: güvenilir, kaliteli ve sürdürülebilir üretim.
          </p>

          <Link
            href="/kurumsal"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-wheat-600 transition-colors hover:text-wheat-300"
          >
            Devamını Oku
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Sağ: değer kartları */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          {DEGERLER.map((d, i) => (
            <motion.div
              key={d.baslik}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              className="flex items-start gap-4 rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] p-5 backdrop-blur-md transition-colors duration-300 hover:border-anthracite-900/20 hover:bg-anthracite-950/[0.06]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wheat-500/10 text-wheat-600 ring-1 ring-wheat-500/25">
                <d.Icon size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-anthracite-900">{d.baslik}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cream-600">
                  {d.aciklama}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
