import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Instagram } from "lucide-react";

/**
 * Şimşekler Grup — Footer
 *
 * Tasarım referansı: yolharitasısimseklergrup.md, Bölüm 6 (Sayfa Mimarisi), madde 7
 * - Logo: kullanıcının sağladığı gerçek "ŞİMŞEKLER GRUP" 3D metalik amblem
 *   görseli (public/images/logo/simsekler-grup-logo.png) — eski "ŞG" placeholder
 *   rozetinin yerine geçti.
 * - Sosyal medya: gerçek, doğrulanmış Instagram hesabı (@simsekler_lojistik1)
 * - Telif hakkı yılı dinamik — mevcut sitedeki "2021" gibi bayatlama sorunu tekrarlanmıyor
 */

const ALT_MARKALAR = [
  { ad: "Sivas Un", href: "/sektorler/sivas-un" },
  { ad: "Şimşekler Lojistik", href: "/sektorler/lojistik" },
  { ad: "NEXUS Sivas", href: "/sektorler/insaat" },
  { ad: "Şimşekler Akaryakıt", href: "/sektorler/aytemiz" },
  { ad: "Balkır Tarım Ürünleri", href: "/sektorler/balkir" },
  { ad: "Şimşekler Sigortacılık", href: "/sektorler/sigortacilik" },
];

const HIZLI_LINKLER = [
  { ad: "Anasayfa", href: "/" },
  { ad: "Kurumsal", href: "/kurumsal" },
  { ad: "Sektörler", href: "/#sektorler" },
  { ad: "İletişim", href: "/#iletisim" },
];

// Gerçek, doğrulanmış hesap: Şimşekler Grup'un Instagram sayfası.
// Facebook/LinkedIn hesapları netleşene kadar kaldırıldı (bkz. proje notları).
const SOSYAL_MEDYA = [
  {
    Icon: Instagram,
    etiket: "Instagram",
    href: "https://www.instagram.com/simsekler_lojistik1/",
  },
];

export default function Footer() {
  const yil = new Date().getFullYear();

  return (
    <footer className="border-t border-anthracite-900/10 bg-cream-50 px-6 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Logo + tagline + sosyal medya */}
          <div>
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo/simsekler-grup-logo.png"
                alt="Şimşekler Grup"
                width={1760}
                height={864}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-600">
              2006'dan bu yana Sivas'ta; buğday unu, lojistik, inşaat,
              akaryakıt, lisanslı depoculuk ve sigortacılık sektörlerinde
              üretiyoruz.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {SOSYAL_MEDYA.map((s) => (
                <a
                  key={s.etiket}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.etiket}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-anthracite-900/10 text-cream-300 transition-colors duration-300 hover:border-wheat-500/40 hover:text-wheat-600"
                >
                  <s.Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Hızlı bağlantılar */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-wheat-600">
              Hızlı Bağlantılar
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {HIZLI_LINKLER.map((l) => (
                <li key={l.ad}>
                  <Link
                    href={l.href}
                    className="text-sm text-cream-600 transition-colors hover:text-wheat-600"
                  >
                    {l.ad}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sektörlerimiz */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-wheat-600">
              Sektörlerimiz
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {ALT_MARKALAR.map((m) => (
                <li key={m.ad}>
                  <Link
                    href={m.href}
                    className="text-sm text-cream-600 transition-colors hover:text-wheat-600"
                  >
                    {m.ad}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Telif hakkı */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-anthracite-900/10 py-6 text-xs text-anthracite-9000 sm:flex-row">
          <p>© {yil} Şimşekler Grup. Tüm hakları saklıdır.</p>
          <p className="text-cream-600">Sivas'ımızın Yükselen Değeri</p>
        </div>
      </div>
    </footer>
  );
}
