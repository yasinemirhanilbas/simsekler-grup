"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, Phone } from "lucide-react";

/**
 * Şimşekler Grup — Header / Navigasyon
 *
 * Tasarım referansı: yolharitasısimseklergrup.md, Bölüm 6 (Sayfa Mimarisi), madde 1
 * - Sticky, koyu lacivert bar
 * - "Sektörler" için açılır menü (5 sektör, gerçek alt marka isimleriyle)
 * - Mobilde hamburger menü
 * - Hero üzerindeyken şeffaf, aşağı kaydırınca koyu + blur zemine geçer
 *
 * NOT (Next.js sürümü): Bu bileşen artık birden fazla sayfada (anasayfa,
 * /kurumsal, /sektorler/[slug]) ortak olarak kullanılıyor. Bu yüzden
 * anasayfaya özel bölüm çapaları ("#sektorler" gibi) başına "/" eklenerek
 * hangi sayfada olursak olalım önce anasayfaya, sonra ilgili bölüme gidecek
 * şekilde güncellendi. Gerçek alt sayfalar ("Kurumsal", sektör detayları)
 * doğrudan kendi route'larına bağlanıyor. Sayfa içi tüm gezinme `next/link`
 * ile yapılıyor (istemci tarafı geçiş + prefetch için).
 */

const SEKTOR_LINKLERI = [
  { id: "sivas-un", ad: "Sivas Un", aciklama: "Buğday Unu Sanayii" },
  { id: "lojistik", ad: "Şimşekler Lojistik", aciklama: "Lojistik" },
  { id: "insaat", ad: "NEXUS Sivas", aciklama: "İnşaat" },
  { id: "aytemiz", ad: "Şimşekler Akaryakıt", aciklama: "Akaryakıt" },
  { id: "balkir", ad: "Balkır Tarım Ürünleri", aciklama: "Lisanslı Depoculuk" },
];

const NAV_LINKLERI = [
  { ad: "Anasayfa", href: "/" },
  { ad: "Kurumsal", href: "/kurumsal" },
  { ad: "Sektörler", href: "/#sektorler", dropdown: true },
  { ad: "İletişim", href: "/#iletisim" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sektorlerOpen, setSektorlerOpen] = useState(false);
  const sektorlerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // "Sektörler" açılır menüsü: sadece dışarı tıklanınca veya Esc ile kapansın,
  // fareyle üzerinden geçilip uzaklaşınca otomatik kapanmasın.
  useEffect(() => {
    if (!sektorlerOpen) return undefined;

    const onPointerDown = (e) => {
      if (sektorlerRef.current && !sektorlerRef.current.contains(e.target)) {
        setSektorlerOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSektorlerOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [sektorlerOpen]);

  // Mobil menü açıkken sayfa scroll'unu kilitle
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-anthracite-950/85 backdrop-blur-md border-b border-cream-100/10 shadow-lg shadow-black/20"
          : "bg-transparent border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo / Wordmark */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo/simsekler-grup-logo.png"
            alt="Şimşekler Grup"
            width={1760}
            height={864}
            priority
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Masaüstü navigasyon */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKLERI.map((link) =>
            link.dropdown ? (
              <div key={link.ad} ref={sektorlerRef} className="relative">
                <button
                  className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-cream-100 transition-colors hover:text-wheat-400"
                  aria-expanded={sektorlerOpen}
                  aria-haspopup="true"
                  onClick={() => setSektorlerOpen((v) => !v)}
                >
                  {link.ad}
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${sektorlerOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <div
                  className={[
                    "absolute left-1/2 top-full mt-2 w-64 -translate-x-1/2 rounded-2xl border border-cream-100/10",
                    "bg-anthracite-950/95 backdrop-blur-md p-2 shadow-xl shadow-black/40",
                    "transition-all duration-200 origin-top",
                    sektorlerOpen
                      ? "pointer-events-auto scale-100 opacity-100"
                      : "pointer-events-none scale-95 opacity-0",
                  ].join(" ")}
                >
                  {SEKTOR_LINKLERI.map((s, i) => (
                    <Link
                      key={s.id}
                      href={`/sektorler/${s.id}`}
                      onClick={() => setSektorlerOpen(false)}
                      className={[
                        "group flex flex-col gap-0.5 rounded-xl px-4 py-2.5 transition-colors hover:bg-cream-100/5",
                        i > 0 ? "mt-0.5" : "",
                      ].join(" ")}
                    >
                      <span className="text-sm font-medium text-cream-100 transition-colors group-hover:text-wheat-400">
                        {s.ad}
                      </span>
                      <span className="text-xs text-cream-400">{s.aciklama}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.ad}
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-cream-100 transition-colors hover:text-wheat-400"
              >
                {link.ad}
              </Link>
            )
          )}
        </nav>

        {/* Sağ taraf: telefon CTA + mobil hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="tel:03462171642"
            className="hidden items-center gap-2 rounded-lg border border-wheat-500/30 bg-wheat-500/10 px-4 py-2 text-sm font-semibold text-wheat-400 transition-colors hover:bg-wheat-500/20 md:flex"
          >
            <Phone size={15} aria-hidden="true" />
            0346 217 16 42
          </a>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-cream-100/10 text-cream-50 md:hidden"
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobil menü paneli
          NOT: max-height burada bilerek sabit bir rem değeri DEĞİL, viewport
          yüksekliğine göre hesaplanıyor (100dvh - başlık yüksekliği). Sabit
          bir değer (örn. 28rem) 5 sektörün tamamı + İletişim + telefon CTA'sı
          eklendiğinde içeriğin gerçek yüksekliğini (~566px) karşılamıyor ve
          overflow-hidden ile birlikte menünün alt kısmını (İletişim linki,
          telefon butonu) tamamen görünmez/erişilemez hale getiriyordu. Kısa
          ekranlı telefonlarda içerik yine de sığmazsa panel kendi içinde
          kaydırılabiliyor (overflow-y-auto) — hiçbir öğe kaybolmuyor. */}
      <div
        className={[
          "md:hidden overflow-y-auto transition-[max-height,opacity] duration-300 ease-in-out overscroll-contain",
          "border-t border-cream-100/10 bg-anthracite-950/95 backdrop-blur-md",
          mobileOpen ? "max-h-[calc(100dvh-4.5rem)] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          <Link href="/" className="rounded-lg px-3 py-2.5 text-sm font-medium text-cream-100 hover:bg-cream-100/5" onClick={() => setMobileOpen(false)}>
            Anasayfa
          </Link>
          <Link href="/kurumsal" className="rounded-lg px-3 py-2.5 text-sm font-medium text-cream-100 hover:bg-cream-100/5" onClick={() => setMobileOpen(false)}>
            Kurumsal
          </Link>

          <span className="mt-2 px-3 text-xs font-semibold uppercase tracking-widest text-wheat-400">
            Sektörler
          </span>
          {SEKTOR_LINKLERI.map((s) => (
            <Link
              key={s.id}
              href={`/sektorler/${s.id}`}
              className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 hover:bg-cream-100/5"
              onClick={() => setMobileOpen(false)}
            >
              <span className="text-sm font-medium text-cream-100">{s.ad}</span>
              <span className="text-xs text-cream-400">{s.aciklama}</span>
            </Link>
          ))}

          <Link href="/#iletisim" className="mt-2 rounded-lg px-3 py-2.5 text-sm font-medium text-cream-100 hover:bg-cream-100/5" onClick={() => setMobileOpen(false)}>
            İletişim
          </Link>

          <a
            href="tel:03462171642"
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-wheat-500 px-4 py-3 text-sm font-semibold text-anthracite-950"
          >
            <Phone size={15} aria-hidden="true" />
            0346 217 16 42
          </a>
        </nav>
      </div>
    </header>
  );
}
