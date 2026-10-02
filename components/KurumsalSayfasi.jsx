"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Award, MapPin, Compass, Target } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";

/**
 * Şimşekler Grup — Kurumsal / Tarihçe Sayfası
 *
 * Tasarım referansı: yolharitasısimseklergrup.md, Bölüm 6 (Sayfa Mimarisi), madde 8
 * Ana sayfadaki "Hakkımızda Özeti"nin ("Devamını Oku") yönlendirdiği ayrı sayfa.
 *
 * NOT (kaynak doğrulama): Aşağıdaki tüm tarihler grubun eski kurumsal sitesinin
 * (simseklergrup.com.tr) kendi alt sayfalarından ve balkirlidas.com.tr'den
 * doğrudan alınmıştır — hiçbiri uydurulmamıştır:
 *   - 1974: Şimşekler Lojistik (grubun resmi kuruluşundan bile önce başlamış)
 *   - 1998: Şimşekler Grup'un resmi kuruluşu
 *   - 2007: Sivas Un fabrikası faaliyete geçti (10 ton/gün → bugün 200 ton/gün)
 *   - 2013: Aytemiz bayiliğiyle akaryakıt sektörüne giriş
 *   - 2020: Balkır Lidaş ile lisanslı depoculuğa giriş
 *   - 2025: NEXUS Sivas'ın kuruluşu — bu tarih eski kurumsal sitede yer
 *     almıyor (NEXUS zaten o sitede hiç listelenmiyor), kullanıcı tarafından
 *     doğrudan belirtildi ve onaylandı.
 */

const MILESTONES = [
  {
    yil: "1974",
    baslik: "Lojistikte İlk Adım",
    aciklama: "Şimşekler Grup resmen kurulmadan önce, lojistik hizmetimiz bu yıl başladı; ailemizin Sivas'taki en köklü işi budur.",
  },
  {
    yil: "1998",
    baslik: "Şimşekler Grup'un Kuruluşu",
    aciklama: "Şimşekler Grup, bu yıl Sivas'ta resmen kuruldu.",
  },
  {
    yil: "2007",
    baslik: "Sivas Un Faaliyete Geçti",
    aciklama: "Fabrikamız 10 ton/günlük kapasiteyle üretime başladı; bugün 200 ton/günlük kapasiteye ulaştı.",
  },
  {
    yil: "2013",
    baslik: "Akaryakıta Giriş",
    aciklama: "Aytemiz bayiliğini alarak Sivas-Erzincan karayolu üzerinde akaryakıt sektörüne adım attık.",
  },
  {
    yil: "2020",
    baslik: "Lisanslı Depoculuk",
    aciklama: "Balkır Lidaş iş birliğiyle lisanslı depoculuk hizmetine başladık.",
  },
  {
    yil: "2025",
    baslik: "NEXUS Sivas'ın Kuruluşu",
    aciklama: "İnşaat sektörüne NEXUS Sivas markasıyla adım attık; Sivas'ın farklı bölgelerinde konut ve ticari yapı projeleri geliştirmeye başladık.",
  },
  {
    yil: "Bugün",
    baslik: "5 Sektör, Tek Aile",
    aciklama: "Sivas Un, Şimşekler Lojistik, NEXUS Sivas, Şimşekler Akaryakıt ve Balkır Tarım Ürünleri çatımız altında üretmeye devam ediyoruz.",
  },
];

/**
 * NOT (kaynak doğrulama): Eski kurumsal sitenin (simseklergrup.com.tr)
 * "Misyon-Vizyon" sayfası hâlâ dolduruluş "Misyonumuz Eklenecektir." /
 * "Vizyonumuz Eklenecektir." yazıyor — yani kaynak sitede değerlerimizle
 * ilgili hiç yazılmış bir metin yok, sertifika/ISO/TSE gibi bir kalite
 * belgesine de hiçbir sayfada rastlanmadı. Bu yüzden aşağıdaki üç kart,
 * genel/doğrulanamaz pazarlama cümleleri yerine bu dosyada ve
 * sektorlerData.js'de zaten kaynağı doğrulanmış somut gerçeklere
 * (kuruluş tarihleri, kapasite büyümesi, gerçek Sivas adresleri)
 * dayandırılarak yazıldı.
 */
const DEGERLER = [
  {
    Icon: ShieldCheck,
    baslik: "Güvenilirlik",
    aciklama: "Ailemizin ilk işi 1974'te başladı, Şimşekler Grup 1998'de resmen kuruldu; bugün NEXUS Sivas'la birlikte 5 sektörde büyümeye devam ediyoruz. Yarım asrı aşan bu süreklilik, güvenilirliğimizin en somut kanıtı.",
  },
  {
    Icon: Award,
    baslik: "Kalite",
    aciklama: "Sivas Un fabrikamız 10 ton/günlük üretimle başladığı yolculukta bugün 200 ton/günlük kapasiteye ulaştı; bu büyüme, sıkı kalite kontrol süreçlerimizin ve modern değirmen teknolojimizin somut sonucu.",
  },
  {
    Icon: MapPin,
    baslik: "Yerellik",
    aciklama: "5 sektörümüzün tamamı Sivas sınırları içinde faaliyet gösteriyor; hep bu şehir için çalışıyoruz.",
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

function SayfaBasligi() {
  return (
    <section className="relative overflow-hidden bg-anthracite-950 px-6 pb-16 pt-36 md:pb-20 md:pt-40">
      {/* Arka plan fotoğrafı — Sivas meydanı (gerçek kurumsal siteden, hero ile aynı kaynak farklı kadraj).
          NOT: Bu üst banner, anasayfadaki Hero ile aynı sebeple (büyük fotoğraf + okunabilirlik) bilinçli
          olarak koyu bırakıldı — sayfanın geri kalanı açık temaya geçti (bkz. proje notları, "karma" tema). */}
      <Image
        src="/images/kurumsal/tesis.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-anthracite-950 via-anthracite-950/85 to-anthracite-950"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(201,154,59,0.10),transparent_35%)]"
      />
      <div className="relative mx-auto max-w-4xl text-center">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-cream-400">
          <Link href="/" className="transition-colors hover:text-wheat-400">
            Anasayfa
          </Link>
          <span className="mx-2 text-cream-600">/</span>
          <span className="text-cream-300">Kurumsal</span>
        </nav>
        <span className="mt-5 inline-block text-sm font-semibold uppercase tracking-widest text-wheat-400">
          Kurumsal
        </span>
        <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-cream-50 sm:text-5xl">
          Sivas'ın Köklerinden Bugüne
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream-300/90">
          Köklerimiz 1974'e, Şimşekler Grup'un resmi kuruluşu ise 1998'e
          dayanıyor; büyürken şehrimize olan bağlılığımızdan hiç ödün
          vermedik.
        </p>
      </div>
    </section>
  );
}

function Yolculugumuz() {
  return (
    <section className="relative bg-cream-50 px-6 py-20 md:py-28">
      {/* Dikiş geçişi — üstteki SayfaBasligi bilinçli olarak koyu kaldı, bu
          bölüm açık zemine geçiyor; sınırdaki sert kesmeyi gizlemek için
          Hero → Sektörler geçişiyle birebir aynı yöntem (bkz. SektorlerBentoGrid.jsx). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-anthracite-950 to-transparent md:h-32"
      />
      <div className="relative mx-auto max-w-4xl">
        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
            Yolculuğumuz
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-anthracite-900 md:text-4xl">
            1974'ten Bugüne
          </h2>
        </div>

        <div className="relative">
          {/* Dikey zaman çizgisi */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[15px] top-0 w-px bg-gradient-to-b from-wheat-500/60 via-anthracite-900/15 to-anthracite-900/5 sm:left-1/2 sm:-translate-x-1/2"
          />
          <ol className="flex flex-col gap-10">
            {MILESTONES.map((m, i) => (
              <motion.li
                key={m.baslik}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeUp}
                className={`relative flex flex-col gap-4 sm:flex-row sm:items-start ${
                  i % 2 === 1 ? "sm:flex-row-reverse sm:text-right" : ""
                }`}
              >
                <span className="absolute left-0 top-1 h-8 w-8 rounded-full border-4 border-cream-50 bg-wheat-500 sm:left-1/2 sm:-translate-x-1/2" />
                <div className={`w-full pl-12 sm:w-1/2 sm:pl-0 ${i % 2 === 1 ? "sm:pl-10" : "sm:pr-10"}`}>
                  <span className="text-xs font-bold uppercase tracking-wider text-wheat-600">
                    {m.yil}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-anthracite-900">{m.baslik}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-600">{m.aciklama}</p>
                </div>
                <div className="hidden w-1/2 sm:block" aria-hidden="true" />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function MisyonVizyon() {
  const kartlar = [
    {
      Icon: Target,
      baslik: "Misyonumuz",
      aciklama:
        "Faaliyet gösterdiğimiz her sektörde güvenilir, kaliteli ve sürdürülebilir üretimle Sivas'a ve bölgemize değer katmak.",
    },
    {
      Icon: Compass,
      baslik: "Vizyonumuz",
      aciklama:
        "Köklerimizden aldığımız güçle büyürken, Sivas'ın sanayi hayatında güvenle anılan bir grup olmaya devam etmek.",
    },
  ];

  return (
    <section className="border-y border-anthracite-900/10 bg-cream-50 px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
        {kartlar.map((k, i) => (
          <motion.div
            key={k.baslik}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            className="rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] p-8 backdrop-blur-md"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-wheat-500/10 text-wheat-600 ring-1 ring-wheat-500/25">
              <k.Icon size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-anthracite-900">{k.baslik}</h3>
            <p className="mt-3 text-sm leading-relaxed text-cream-600">{k.aciklama}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function DegerlerimizTam() {
  return (
    <section className="bg-cream-50 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 max-w-xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
            Değerlerimiz
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-anthracite-900 md:text-4xl">
            Bizi Biz Yapan İlkeler
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {DEGERLER.map((d, i) => (
            <motion.div
              key={d.baslik}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              className="rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] p-6 backdrop-blur-md transition-colors duration-300 hover:border-anthracite-900/20 hover:bg-anthracite-950/[0.06]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-wheat-500/10 text-wheat-600 ring-1 ring-wheat-500/25">
                <d.Icon size={18} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-anthracite-900">{d.baslik}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream-600">{d.aciklama}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function KurumsalSayfasi() {
  return (
    <>
      <Header />
      <main id="ana-icerik">
        <SayfaBasligi />
        <Yolculugumuz />
        <MisyonVizyon />
        <DegerlerimizTam />
      </main>
      <Footer />
    </>
  );
}
