"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";

/**
 * Şimşekler Grup — İletişim / CTA Bölümü
 *
 * Tasarım referansı: yolharitasısimseklergrup.md, Bölüm 6 (Sayfa Mimarisi), madde 6
 * - Telefon, e-posta (tüm grup için ortak) + sektöre göre değişen 3 gerçek lokasyon
 * - Her lokasyon kartında gömülü bir Google Haritalar önizlemesi + gerçek
 *   adrese giden "Google Haritalar'da Aç" bağlantısı (ikisi de API anahtarı
 *   gerektirmeyen basit `/maps?q=...&output=embed` / `/maps/search` URL'leri)
 *
 * NOT: Grubun farklı sektörleri farklı fiziksel konumlarda faaliyet gösteriyor —
 * tek bir "merkez adres" yerine üç ayrı, doğrulanmış lokasyon listeleniyor.
 * NEXUS Sivas (inşaat) için henüz bir lokasyon bilgisi verilmedi.
 * Balkır'ın kendi telefon hatları ve e-posta adresi (balkirlidas.com.tr
 * üzerinden birebir doğrulandı) burada bilinçli olarak gösterilmiyor —
 * sadeleştirmek için bu bölümde sadece adres + harita bırakıldı; tam iletişim
 * bilgileri sektor detay sayfasındaki (SektorDetaySayfasi.jsx) kartta duruyor.
 */

const TELEFON = "0346 217 16 42";
const EPOSTA = "sivasun58@hotmail.com";

const LOKASYONLAR = [
  {
    baslik: "Şimşekler Grup Merkez Ofis, Lojistik, Akaryakıt ve Sigortacılık",
    aciklama: "Şimşekler Lojistik · Şimşekler Akaryakıt · Şimşekler Sigortacılık",
    adres: "Yeşilyurt, Erzurum Erzincan Çevre Yolu Cd, 58060 Uzuntepe/Sivas Merkez/Sivas",
  },
  {
    baslik: "Un Fabrikası",
    aciklama: "Sivas Un",
    adres: "Yenişehir, 51-Mahmut Özdemir Cd., 58000 İşhanı/Sivas Merkez/Sivas",
  },
  {
    baslik: "Lisanslı Depoculuk",
    aciklama: "Balkır Tarım Ürünleri",
    adres: "Mumcuçiftliği Köyü No: 111, 58502 Yıldızeli/Sivas",
  },
].map((lokasyon) => ({
  ...lokasyon,
  harita: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lokasyon.adres)}`,
  haritaGomulu: `https://www.google.com/maps?q=${encodeURIComponent(lokasyon.adres)}&output=embed`,
}));

const ILETISIM_SATIRLARI = [
  { Icon: Phone, etiket: "Telefon", deger: TELEFON, href: `tel:${TELEFON.replace(/\s/g, "")}` },
  { Icon: Mail, etiket: "E-posta", deger: EPOSTA, href: `mailto:${EPOSTA}` },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

function LokasyonKarti({ lokasyon, i }) {
  return (
    <motion.div
      custom={i}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeUp}
      className="relative flex items-start gap-4 overflow-hidden rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] p-5 backdrop-blur-md"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wheat-500/10 text-wheat-600 ring-1 ring-wheat-500/25">
        <MapPin size={18} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-anthracite-900">{lokasyon.baslik}</p>
        <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-wheat-600/80">
          {lokasyon.aciklama}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-cream-600">{lokasyon.adres}</p>
        {lokasyon.telefon && (
          <a
            href={`tel:${lokasyon.telefon.replace(/\s/g, "")}`}
            className="mt-1.5 block text-sm font-medium text-anthracite-800 transition-colors hover:text-wheat-600"
          >
            {lokasyon.telefon}
          </a>
        )}
        {lokasyon.telefonGsm && (
          <a
            href={`tel:${lokasyon.telefonGsm.replace(/\s/g, "")}`}
            className="mt-1 block text-sm font-medium text-anthracite-800 transition-colors hover:text-wheat-600"
          >
            {lokasyon.telefonGsm}
          </a>
        )}
        {lokasyon.eposta && (
          <a
            href={`mailto:${lokasyon.eposta}`}
            className="mt-1 block text-sm font-medium text-anthracite-800 transition-colors hover:text-wheat-600"
          >
            {lokasyon.eposta}
          </a>
        )}

        <div className="mt-3 overflow-hidden rounded-xl border border-anthracite-900/10">
          <iframe
            src={lokasyon.haritaGomulu}
            title={`${lokasyon.baslik} konum haritası`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-36 w-full"
            style={{ border: 0 }}
          />
        </div>

        <a
          href={lokasyon.harita}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-anthracite-800 transition-colors hover:text-wheat-600"
        >
          Google Haritalar'da Aç
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  );
}

export default function Iletisim() {
  return (
    <section id="iletisim" className="scroll-mt-20 border-t border-anthracite-900/10 bg-cream-50 px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
        {/* Sol: iletişim bilgileri */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
            İletişim
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-anthracite-900 md:text-4xl">
            Bizimle İletişime Geçin
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-anthracite-700/90">
            Sorularınız, iş birliği teklifleriniz veya sektörlerimizle ilgili
            her konuda size yardımcı olmaktan memnuniyet duyarız.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {ILETISIM_SATIRLARI.map((satir, i) => (
              <motion.a
                key={satir.etiket}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeUp}
                href={satir.href}
                target={satir.external ? "_blank" : undefined}
                rel={satir.external ? "noreferrer" : undefined}
                className="flex items-center gap-4 rounded-2xl border border-anthracite-900/10 bg-anthracite-950/[0.035] p-4 backdrop-blur-md transition-colors duration-300 hover:border-anthracite-900/20 hover:bg-anthracite-950/[0.06]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wheat-500/10 text-wheat-600 ring-1 ring-wheat-500/25">
                  <satir.Icon size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-cream-600">
                    {satir.etiket}
                  </p>
                  <p className="truncate text-sm font-medium text-anthracite-900">{satir.deger}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Sağ: lokasyonlarımız */}
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-wheat-600">
            Lokasyonlarımız
          </span>
          <div className="mt-4 flex flex-col gap-3">
            {LOKASYONLAR.map((lokasyon, i) => (
              <LokasyonKarti key={lokasyon.baslik} lokasyon={lokasyon} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
