"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Wheat, Truck, Forklift, Fuel, Warehouse, ShieldCheck, ArrowUpRight } from "lucide-react";

/**
 * Şimşekler Grup — Ana Sayfa "Bento-Grid" Sektörler Vitrini
 *
 * Tasarım referansı: yolharitasısimseklergrup.md, Bölüm 3 (Tasarım Konsepti) ve Bölüm 7 (İlk İstek)
 * - Zemin: koyu lacivert gradyan (bg-anthracite-950 -> anthracite-900)
 * - Ana vurgu: kehribar/altın sarısı (wheat-400/500)
 * - İkincil vurgu (marka mirası): kontrollü kırmızı (terracotta-500), sadece rozet/aksan olarak
 * - Sivas Un öne çıkan (en geniş) kart; diğer 4 sektör eşit boyutlu kartlar
 *
 * İçerik ileride kolayca güncellenebilsin diye tüm sektörler tek bir config
 * dizisinde tutuluyor — yeni bir sektör eklemek/düzenlemek sadece bu diziyi
 * değiştirmeyi gerektirir.
 */

/**
 * Görsel kaynakları — gerçek şirket fotoğrafları (simseklergrup.com.tr ve
 * balkirlidas.com.tr'nin kendi kurumsal sitelerinden alındı, bkz. public/images
 * altındaki dosya adları slug ile eşleşiyor). Tek istisna "insaat": NEXUS Sivas'a
 * ait, kullanıma uygun bir kurumsal fotoğraf bulunamadığı için markasız (logo/
 * tabela içermeyen), temsili bir inşaat alanı fotoğrafı kullanıldı — gerçek proje
 * fotoğrafı sağlandığında değiştirilmeli.
 */
const SEKTORLER = [
  {
    id: "sivas-un",
    altMarka: "Sivas Un",
    sektorAdi: "Un Fabrikası",
    aciklama:
      "2007'den bu yana modern değirmen teknolojisiyle Sivas'ın en köklü un fabrikalarından biriyiz; Sivas başta olmak üzere Kayseri, Malatya, Adana, Niğde gibi yakın illerimize ve bölge illerine sevkiyatlarımız sürüyor.",
    Icon: Wheat,
    accent: "wheat",
    featured: true,
  },
  {
    id: "lojistik",
    altMarka: "Şimşekler Lojistik",
    sektorAdi: "Lojistik",
    aciklama:
      "Bölgesel ve ulusal ölçekte güvenilir nakliye ağımızla ürünlerinizi zamanında ve güvenle ulaştırıyoruz.",
    Icon: Truck,
    accent: "terracotta",
  },
  {
    id: "insaat",
    altMarka: "NEXUS Sivas",
    sektorAdi: "İnşaat",
    aciklama:
      "NEXUS Sivas çatısı altında Nexus Office, Residence, Garden ve Bağdat projeleriyle Sivas'ın farklı bölgelerinde güvenli, kaliteli ve zamanında teslim ilkesiyle inşa ediyoruz.",
    Icon: Forklift,
    accent: "terracotta",
  },
  {
    id: "aytemiz",
    altMarka: "Şimşekler Akaryakıt",
    sektorAdi: "Akaryakıt",
    aciklama:
      "2013'ten beri Aytemiz bayiliğiyle işlettiğimiz istasyonumuzda güvenilir yakıt ve kesintisiz hizmet sunuyoruz.",
    Icon: Fuel,
    accent: "terracotta",
  },
  {
    id: "balkir",
    altMarka: "Balkır Tarım Ürünleri",
    sektorAdi: "Lisanslı Depoculuk",
    aciklama:
      "Balkır Lidaş iş birliğiyle 2020'den bu yana ekmeklik buğday, makarnalık buğday ve arpanın güvenli depolanmasında lisanslı depoculuk hizmeti veriyoruz.",
    Icon: Warehouse,
    accent: "harvest",
  },
  {
    // TODO: Taslak sektör — şirketten gerçek açıklama metni, fotoğraf ve
    // marka adı onayı bekleniyor. Şimdilik yer tutucu içerikle eklendi.
    id: "sigortacilik",
    altMarka: "Şimşekler Sigortacılık",
    sektorAdi: "Sigortacılık",
    aciklama:
      "Sigortacılık alanındaki hizmetlerimize dair detaylı içerik hazırlanıyor — yakında burada yer alacak.",
    Icon: ShieldCheck,
    accent: "wheat",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const ACCENT_CLASSES = {
  wheat: {
    badge: "bg-wheat-500/15 text-wheat-400 ring-1 ring-wheat-500/30",
    glow: "group-hover:shadow-wheat-500/20",
    cta: "text-wheat-400",
  },
  terracotta: {
    badge: "bg-terracotta-500/15 text-terracotta-400 ring-1 ring-terracotta-500/30",
    glow: "group-hover:shadow-terracotta-500/20",
    cta: "text-wheat-400", // CTA rengi tutarlılık için her kartta wheat kalır
  },
  harvest: {
    badge: "bg-harvest-500/15 text-harvest-400 ring-1 ring-harvest-500/30",
    glow: "group-hover:shadow-harvest-500/20",
    cta: "text-wheat-400", // CTA rengi tutarlılık için her kartta wheat kalır
  },
};

function SektorKarti({ sektor }) {
  const { altMarka, sektorAdi, aciklama, Icon, accent, featured } = sektor;
  const a = ACCENT_CLASSES[accent];

  return (
    <motion.article
      variants={cardVariants}
      aria-labelledby={`${sektor.id}-baslik`}
      className={[
        "group relative overflow-hidden rounded-2xl border border-cream-100/10",
        "p-6 md:p-7 flex flex-col justify-between",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:border-cream-100/25 hover:shadow-xl",
        a.glow,
        featured ? "sm:col-span-2 md:col-span-2 md:row-span-2" : "",
      ].join(" ")}
    >
      {/* Arka plan fotoğrafı — gerçek sektör görseli */}
      <Image
        src={`/images/sektorler/${sektor.id}.jpg`}
        alt=""
        aria-hidden="true"
        fill
        sizes={featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
      />

      {/* Okunabilirlik için koyu gradyan katmanı */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-anthracite-950 via-anthracite-950/75 to-anthracite-950/25 transition-opacity duration-300 group-hover:from-anthracite-950/95"
      />

      {/* Dekoratif köşe ışığı (hover'da belirginleşir) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-wheat-500/10 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10">
        <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium backdrop-blur-md ${a.badge}`}>
          <Icon size={14} aria-hidden="true" />
          <span>{altMarka}</span>
        </div>

        <h3
          id={`${sektor.id}-baslik`}
          className={`mt-4 font-semibold tracking-tight text-cream-50 ${
            featured ? "text-2xl md:text-3xl" : "text-lg md:text-xl"
          }`}
        >
          {sektorAdi}
        </h3>

        <p
          className={`mt-3 leading-relaxed text-cream-100/90 ${
            featured ? "max-w-md text-base" : "text-sm line-clamp-3"
          }`}
        >
          {aciklama}
        </p>
      </div>

      {/* Her zaman görünür — sadece hover'da ok ikonu kayar. Dokunmatik ekranlarda
          (hover olayı hiç tetiklenmediği için) "opacity-0" ile gizlemek CTA'yı
          kalıcı olarak görünmez bırakırdı, bu yüzden görünürlük hover'a bağlı değil.
          Artık kendisi bir link değil — kartın tamamını kaplayan aşağıdaki tek
          Link tıklamayı yönetiyor, bu sadece görsel bir gösterge. */}
      <span
        aria-hidden="true"
        className={`relative z-10 mt-6 flex items-center gap-1.5 text-sm font-medium ${a.cta}`}
      >
        Detaylı Bilgi
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>

      {/* Kartın tamamını kaplayan tek tıklanabilir alan — sektörün detay
          sayfasına gider (bkz. SektorDetaySayfasi.jsx, /sektorler/[slug]
          dinamik route'u). Kullanıcı artık "Detaylı Bilgi" yazısına değil,
          kartın herhangi bir yerine tıklayarak sayfaya gidebiliyor. */}
      <Link
        href={`/sektorler/${sektor.id}`}
        className="absolute inset-0 z-20"
        aria-label={`${sektorAdi} - Detaylı Bilgi`}
      />
    </motion.article>
  );
}

export default function SektorlerBentoGrid() {
  return (
    <section
      id="sektorler"
      className="relative scroll-mt-20 bg-gradient-to-br from-cream-50 via-cream-100 to-cream-50 px-6 py-20 md:py-28"
    >
      {/* Arka plan dokusu — ileride Sivas'ın drone fotoğrafıyla değiştirilecek yer tutucu */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,154,59,0.08),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(168,82,47,0.06),transparent_40%)]"
      />

      {/* Dikiş geçişi — bir üstteki Hero bölümü bilinçli olarak koyu (anthracite-950)
          bırakıldı, bu bölüm ise açık zemine geçiyor; ikisi art arda geldiğinde
          sınırda sert bir kesme çizgisi oluşuyordu. Bu kısa (yükseklik h-24/h-32)
          "koyudan şeffafa" degrade, Hero'nun koyu rengiyle aynı tondan (anthracite-950)
          başlayıp bu bölümün kendi açık zeminine yumuşakça eriyerek dikişi gizliyor. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-anthracite-950 to-transparent md:h-32"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl md:mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
            Faaliyet Alanlarımız
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-anthracite-900 md:text-4xl">
            2006'dan bugüne, 6 sektörde Sivas'ın yükselen değeri
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[minmax(220px,auto)]"
        >
          {SEKTORLER.map((sektor) => (
            <SektorKarti key={sektor.id} sektor={sektor} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
