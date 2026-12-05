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
 * - "Sektörler" için açılır menü (6 sektör, gerçek alt marka isimleriyle)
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
 *
 * NOT (açık tema / "karma" renk güncellemesi — koyudan açığa YUMUŞAK geçiş):
 * Header her sayfada, hâlâ koyu bırakılan büyük fotoğraflı banner'ların
 * (anasayfadaki Hero, diğer sayfalardaki sayfa başlığı) üzerinde şeffaf
 * olarak başlıyor, aşağı kaydırılınca kendi açık zeminine geçiyor. İlk
 * sürümde bu geçiş "scrolled" adında bir boolean'a (scrollY > 24 eşiği)
 * bağlıydı — yani 24px'te rengi ANINDA zıplayarak değiştiriyordu, bu da
 * sert/göze batan bir sıçrama hissi veriyordu. Bunun yerine scroll
 * pozisyonuna doğrudan bağlı, SÜREKLİ bir "progress" değeri (0 → 1,
 * ilk ~140px'lik kaydırmaya yayılmış) kullanıyoruz: header'ın zemini,
 * gölgesi, bulanıklığı ve metin rengi bu değere göre piksel piksel
 * birlikte koyudan açığa yumuşuyor. Metin rengi (krem ↔ antrasit) ve
 * telefon rozetinin altın tonu (açık altın ↔ koyu altın) CSS değişkeni
 * (--nav-color / --accent-color) üzerinden interpolasyonla hesaplanıyor;
 * böylece hover renkleri (normal Tailwind "hover:" sınıfları) hiçbir
 * çakışma olmadan üzerine yazabiliyor — inline style ile doğrudan `color`
 * vermek hover sınıflarını ezerdi, CSS değişkenini `text-[color:var(...)]`
 * ile okumak bu sorunu çözüyor. Scroll olayına her karede değil
 * requestAnimationFrame ile bağlanıyoruz ki gereksiz re-render/jank
 * oluşmasın.
 */

const SEKTOR_LINKLERI = [
  { id: "sivas-un", ad: "Sivas Un", aciklama: "Un Fabrikası" },
  { id: "lojistik", ad: "Şimşekler Lojistik", aciklama: "Lojistik" },
  { id: "insaat", ad: "NEXUS Sivas", aciklama: "İnşaat" },
  { id: "aytemiz", ad: "Şimşekler Akaryakıt", aciklama: "Akaryakıt" },
  { id: "balkir", ad: "Balkır Tarım Ürünleri", aciklama: "Lisanslı Depoculuk" },
  { id: "sigortacilik", ad: "Şimşekler Sigortacılık", aciklama: "Sigortacılık" },
];

const NAV_LINKLERI = [
  { ad: "Anasayfa", href: "/" },
  { ad: "Kurumsal", href: "/kurumsal" },
  { ad: "Sektörler", href: "/#sektorler", dropdown: true },
  { ad: "İletişim", href: "/#iletisim" },
];

// Geçiş uzunluğu: bu kadar piksel kaydırıldığında header tamamen "açık" hâle
// gelmiş olur (progress = 1). Çok kısa olursa yine sert bir sıçrama gibi
// hissettirir, çok uzun olursa header uzun süre yarı-saydam/okunaksız kalır.
const GECIS_MESAFESI = 140;

// Renk interpolasyonu için küçük yardımcılar — Tailwind sınıfları arasında
// anlık geçiş yapmak yerine, iki renk arasında "progress" oranında ara bir
// RGB değeri hesaplıyoruz.
const karistir = (a, b, t) => Math.round(a + (b - a) * t);
const renkGecisi = (renk1, renk2, t) =>
  `rgb(${karistir(renk1[0], renk2[0], t)}, ${karistir(renk1[1], renk2[1], t)}, ${karistir(renk1[2], renk2[2], t)})`;

const KREM_50 = [248, 244, 236]; // text-cream-50 — header şeffafken (koyu zemin üzerinde) nav rengi
const ANTRASIT_800 = [43, 38, 32]; // text-anthracite-800 — header açık zemine geçtiğinde nav rengi
const ALTIN_400 = [221, 179, 91]; // wheat-400 — şeffaf haldeyken telefon rozeti rengi
const ALTIN_600 = [184, 134, 46]; // wheat-600 — açık zemindeyken telefon rozeti rengi

export default function Header() {
  const [progress, setProgress] = useState(0); // 0 = sayfa en tepede (koyu), 1 = kaydırılmış (açık)
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sektorlerOpen, setSektorlerOpen] = useState(false);
  const sektorlerRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    const hesapla = () => {
      rafId = null;
      setProgress(Math.min(window.scrollY / GECIS_MESAFESI, 1));
    };
    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(hesapla);
    };
    hesapla();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Hover gibi "anlık" (scroll ile sürekli değişmeyen) renk kararları için
  // basit bir eşik yeterli — geçişin yarısını geçtiyse açık zemin kabul edilir.
  const scrolled = progress > 0.5;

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

  const navRengi = renkGecisi(KREM_50, ANTRASIT_800, progress);
  const altinRengi = renkGecisi(ALTIN_400, ALTIN_600, progress);

  return (
    <header
      style={{
        // Zemin, kenarlık, gölge ve bulanıklık — hepsi "progress" ile birebir
        // orantılı; ayrıca küçük bir CSS transition (150ms) ekleyerek scroll
        // olayları arasında kalan karelerde de pürüzsüz kalmasını sağlıyoruz
        // (ama 300ms+ gibi uzun bir süre vermiyoruz — o da scroll'un kendisinden
        // "geride kalan", lastikli bir his yaratırdı).
        backgroundColor: `rgba(248, 244, 236, ${(0.9 * progress).toFixed(3)})`,
        borderBottomColor: `rgba(34, 30, 25, ${(0.1 * progress).toFixed(3)})`,
        boxShadow: `0 10px 15px -3px rgba(0,0,0,${(0.2 * progress).toFixed(3)}), 0 4px 6px -4px rgba(0,0,0,${(0.2 * progress).toFixed(3)})`,
        backdropFilter: `blur(${(12 * progress).toFixed(1)}px)`,
        WebkitBackdropFilter: `blur(${(12 * progress).toFixed(1)}px)`,
        "--nav-color": navRengi,
        "--accent-color": altinRengi,
        transition: "background-color 150ms linear, border-color 150ms linear, box-shadow 150ms linear, backdrop-filter 150ms linear",
      }}
      className="fixed inset-x-0 top-0 z-50 border-b border-transparent"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo / Wordmark — zaten çok renkli/metalik bir görsel olduğu için
            koyu/açık zeminin ikisinde de okunaklı, ayrı bir renk geçişine
            ihtiyacı yok. */}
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
                  className={`flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-[color:var(--nav-color)] transition-colors duration-150 ${
                    scrolled ? "hover:text-wheat-600" : "hover:text-wheat-400"
                  }`}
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

                {/* Açılır panel her zaman kendi opak açık zeminine (bg-cream-50/95)
                    sahip — header'ın geçiş durumundan bağımsız, bu yüzden içindeki
                    metin renkleri sabit/koyu. */}
                <div
                  className={[
                    "absolute left-1/2 top-full mt-2 w-64 -translate-x-1/2 rounded-2xl border border-anthracite-900/10",
                    "bg-cream-50/95 backdrop-blur-md p-2 shadow-xl shadow-black/40",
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
                        "group flex flex-col gap-0.5 rounded-xl px-4 py-2.5 transition-colors hover:bg-anthracite-950/[0.05]",
                        i > 0 ? "mt-0.5" : "",
                      ].join(" ")}
                    >
                      <span className="text-sm font-medium text-anthracite-800 transition-colors group-hover:text-wheat-600">
                        {s.ad}
                      </span>
                      <span className="text-xs text-cream-600">{s.aciklama}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.ad}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium text-[color:var(--nav-color)] transition-colors duration-150 ${
                  scrolled ? "hover:text-wheat-600" : "hover:text-wheat-400"
                }`}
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
            className="hidden items-center gap-2 rounded-lg border border-wheat-500/30 bg-wheat-500/10 px-4 py-2 text-sm font-semibold text-[color:var(--accent-color)] transition-colors duration-150 hover:bg-wheat-500/20 md:flex"
          >
            <Phone size={15} aria-hidden="true" />
            0346 217 16 42
          </a>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-cream-400/20 text-[color:var(--nav-color)] transition-colors duration-150 md:hidden"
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
          kaydırılabiliyor (overflow-y-auto) — hiçbir öğe kaybolmuyor.
          Panel açıldığında her zaman kendi opak açık (bg-cream-50/95) zeminine
          sahip olduğu için (header'ın geçiş durumundan bağımsız) içindeki
          metin renkleri sabit/koyu bırakıldı. */}
      <div
        className={[
          "md:hidden overflow-y-auto transition-[max-height,opacity] duration-300 ease-in-out overscroll-contain",
          "border-t border-anthracite-900/10 bg-cream-50/95 backdrop-blur-md",
          mobileOpen ? "max-h-[calc(100dvh-4.5rem)] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          <Link href="/" className="rounded-lg px-3 py-2.5 text-sm font-medium text-anthracite-800 hover:bg-anthracite-950/[0.05]" onClick={() => setMobileOpen(false)}>
            Anasayfa
          </Link>
          <Link href="/kurumsal" className="rounded-lg px-3 py-2.5 text-sm font-medium text-anthracite-800 hover:bg-anthracite-950/[0.05]" onClick={() => setMobileOpen(false)}>
            Kurumsal
          </Link>

          <span className="mt-2 px-3 text-xs font-semibold uppercase tracking-widest text-wheat-600">
            Sektörler
          </span>
          {SEKTOR_LINKLERI.map((s) => (
            <Link
              key={s.id}
              href={`/sektorler/${s.id}`}
              className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 hover:bg-anthracite-950/[0.05]"
              onClick={() => setMobileOpen(false)}
            >
              <span className="text-sm font-medium text-anthracite-800">{s.ad}</span>
              <span className="text-xs text-cream-600">{s.aciklama}</span>
            </Link>
          ))}

          <Link href="/#iletisim" className="mt-2 rounded-lg px-3 py-2.5 text-sm font-medium text-anthracite-800 hover:bg-anthracite-950/[0.05]" onClick={() => setMobileOpen(false)}>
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
