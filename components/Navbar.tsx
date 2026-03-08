"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";

const NAV_LINKS = [
  { label: "About",     href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills",    href: "#skills" },
  { label: "Projects",  href: "#projects" },
  { label: "Services",  href: "#services" },
  { label: "Contact",   href: "#contact" },
];

const TICKER_ITEMS = [
  "Full-Stack Developer",
  "AI Automation Engineer",
  "Next.js  ×  FastAPI",
  "OpenAI Agent SDK",
  "Karachi, Pakistan",
  "PostgreSQL  ×  Docker",
  "Building Scalable Systems",
];

export default function Navbar() {
  const headerRef  = useRef<HTMLElement>(null);
  const tickerRef  = useRef<HTMLDivElement>(null);
  const logoRef    = useRef<HTMLAnchorElement>(null);
  const ctaRef     = useRef<HTMLDivElement>(null);
  const lineRef    = useRef<HTMLDivElement>(null);

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(tickerRef.current, { yPercent: -100, opacity: 0 });
      gsap.set(logoRef.current,   { opacity: 0, x: -24 });
      gsap.set(".nav-item",       { y: -12, opacity: 0 });
      gsap.set(ctaRef.current,    { opacity: 0, x: 20 });
      gsap.set(lineRef.current,   { scaleX: 0, transformOrigin: "left" });

      const tl = gsap.timeline({ delay: 0.2 });
      tl.to(tickerRef.current, { yPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out" })
        .to(logoRef.current,   { opacity: 1, x: 0, duration: 0.8, ease: "expo.out" }, "-=0.2")
        .to(".nav-item",       { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power2.out" }, "-=0.5")
        .to(ctaRef.current,    { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, "-=0.3")
        .to(lineRef.current,   { scaleX: 1, duration: 1.5, ease: "expo.inOut" }, "-=0.6");
    }, headerRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onEnter = (e: React.MouseEvent<HTMLLIElement>) => {
    gsap.to(e.currentTarget.querySelector<HTMLElement>(".bar"),   { scaleX: 1, duration: 0.32, ease: "power2.out" });
    gsap.to(e.currentTarget.querySelector<HTMLElement>(".label"), { color: "#F5F5F5", duration: 0.22 });
  };
  const onLeave = (e: React.MouseEvent<HTMLLIElement>) => {
    gsap.to(e.currentTarget.querySelector<HTMLElement>(".bar"),   { scaleX: 0, duration: 0.25, ease: "power2.in" });
    gsap.to(e.currentTarget.querySelector<HTMLElement>(".label"), { color: "#666", duration: 0.22 });
  };

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50">

      {/* TICKER */}
      <div
        ref={tickerRef}
        className="relative overflow-hidden flex items-center"
        style={{
          height: "36px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          borderTop: "1px solid rgba(255,122,0,0.3)",
          background: "linear-gradient(180deg, rgba(14,14,14,0.96), rgba(8,8,8,0.94))",
          boxShadow: "inset 0 -1px 0 rgba(255,122,0,0.08), inset 0 10px 18px rgba(255,122,0,0.04)",
        }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,122,0,0.012) 3px, rgba(255,122,0,0.012) 4px)",
          }}
        />
        <div className="flex animate-ticker whitespace-nowrap will-change-transform">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-4 px-7">
              <span className="inline-flex h-[3px] w-[3px] rounded-full bg-[#FF7A00] opacity-80" />
              <span
                className="text-[10.5px] tracking-[0.23em] uppercase text-[#787878]"
                style={{ fontFamily: "var(--font-mono)", textShadow: "0 0 10px rgba(255,122,0,0.08)" }}>
                {item}
              </span>
              <span className="text-[#FF7A00] opacity-55 text-[8px]" style={{ fontFamily: "var(--font-mono)" }}>✦</span>
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0B0B0B] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0B0B0B] to-transparent z-10" />
      </div>

      {/* MAIN BAR */}
      <div className={`transition-all duration-700 ${
        scrolled ? "bg-[rgba(8,8,8,0.95)] backdrop-blur-2xl border-b border-[#141414]" : "bg-transparent"
      }`}>
        <div className="container-main flex items-center justify-between h-[78px]">

          {/* LOGO */}
          <Link ref={logoRef} href="/" className="flex flex-col gap-[4px]" style={{ opacity: 0 }}>
            <div className="flex items-baseline gap-[7px] leading-none">
              <span className="leading-none text-[#EFEFEF] tracking-[0.05em]"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "2.2rem" }}>
                SYED
              </span>
              <span className="leading-none text-[#FF7A00] tracking-[0.05em]"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "2.2rem" }}>
                HUZAIFA
              </span>
            </div>
            <span className="text-[8.5px] tracking-[0.3em] text-[#333] uppercase"
              style={{ fontFamily: "var(--font-mono)" }}>
              Full-Stack Dev  ·  AI Engineer
            </span>
          </Link>

          {/* NAV LINKS */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label} className="nav-item relative" onMouseEnter={onEnter} onMouseLeave={onLeave}>
                <Link href={link.href} className="flex flex-col py-2">
                  <span className="label text-[12.5px] font-light text-[#666] tracking-[0.08em]"
                    style={{ fontFamily: "var(--font-sans)" }}>
                    {link.label}
                  </span>
                </Link>
                <div className="bar absolute bottom-0 left-0 h-[1.5px] w-full bg-[#FF7A00] origin-left"
                  style={{ transform: "scaleX(0)" }} />
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div ref={ctaRef} className="hidden lg:flex items-center gap-6" style={{ opacity: 0 }}>
            <div className="flex items-center gap-2">
              <span className="relative flex h-[5px] w-[5px]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7A00] opacity-30" />
                <span className="relative inline-flex rounded-full h-[5px] w-[5px] bg-[#FF7A00]" />
              </span>
              <span className="text-[9.5px] tracking-[0.22em] text-[#333] uppercase"
                style={{ fontFamily: "var(--font-mono)" }}>
                Available
              </span>
            </div>

            <Link href="#contact" className="cta-btn cta-btn--sm">
              <span className="cta-label">Hire Me</span>
              <span className="cta-arrow">→</span>
            </Link>
          </div>

          {/* HAMBURGER */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={`lg:hidden relative inline-flex h-11 w-11 items-center justify-center border transition-all duration-300 ${
              menuOpen
                ? "border-[rgba(255,122,0,0.58)] bg-[rgba(255,122,0,0.09)]"
                : "border-[rgba(255,255,255,0.14)] bg-[rgba(12,12,12,0.75)] hover:border-[rgba(255,122,0,0.4)] hover:bg-[rgba(255,122,0,0.06)]"
            }`}
          >
            <span
              className={`pointer-events-none absolute inset-0 border transition-opacity duration-300 ${
                menuOpen ? "opacity-100 border-[rgba(255,122,0,0.32)]" : "opacity-0 border-[rgba(255,122,0,0.22)]"
              }`}
            />
            <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,122,0,0.16)_0%,transparent_68%)] opacity-70" />

            <span className="relative block h-[14px] w-[20px]">
              <span
                className={`absolute left-0 h-[1.5px] rounded-full transition-all duration-300 ${
                  menuOpen
                    ? "top-[6px] w-5 rotate-45 bg-[#FF7A00]"
                    : "top-0 w-5 bg-[#EFEFEF]"
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] h-[1.5px] rounded-full transition-all duration-300 ${
                  menuOpen ? "w-0 opacity-0" : "w-[13px] opacity-100 bg-[#FF7A00]"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] rounded-full transition-all duration-300 ${
                  menuOpen
                    ? "top-[6px] w-5 -rotate-45 bg-[#FF7A00]"
                    : "top-[12px] w-5 bg-[#EFEFEF]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* ACCENT LINE */}
      <div ref={lineRef} className="h-px origin-left" style={{
        transform: "scaleX(0)",
        background: "linear-gradient(90deg, #FF7A00 0%, rgba(255,122,0,0.3) 50%, transparent 100%)",
        opacity: 0.5,
      }} />

      {/* MOBILE MENU */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 bg-[rgba(8,8,8,0.98)] backdrop-blur-2xl border-b border-[#141414] ${menuOpen ? "max-h-[640px]" : "max-h-0"}`}>
        <div className="container-main py-6 flex flex-col gap-3">
          <div className="pb-1">
            <span
              className="text-[8px] tracking-[0.26em] uppercase"
              style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.48)" }}
            >
              Navigation
            </span>
          </div>

          {NAV_LINKS.map((link, i) => (
            <Link key={link.label} href={link.href} onClick={() => setMenuOpen(false)}
              className="group relative flex items-center gap-4 border px-4 py-[14px] transition-all duration-300 hover:border-[rgba(255,122,0,0.38)] hover:bg-[rgba(255,122,0,0.05)]"
              style={{ borderColor: "rgba(255,255,255,0.09)", background: "rgba(12,12,12,0.7)" }}>
              <span className="min-w-[24px] text-[8.5px] tracking-[0.24em] uppercase"
                style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.42)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-[14px] font-light tracking-[0.09em] text-[#6D6D6D] group-hover:text-[#EFEFEF] transition-colors duration-200"
                style={{ fontFamily: "var(--font-sans)" }}>
                {link.label}
              </span>
              <span className="text-[#FF7A00] opacity-75 group-hover:opacity-100 group-hover:translate-x-[2px] transition-all duration-200 text-[13px]">↗</span>
              <span className="absolute left-0 top-0 bottom-0 w-[2px] scale-y-0 origin-top bg-[linear-gradient(to_bottom,#FF7A00,rgba(255,122,0,0.2))] transition-transform duration-300 group-hover:scale-y-100" />
            </Link>
          ))}
          <div className="pt-2">
            <Link href="#contact" onClick={() => setMenuOpen(false)}
              className="cta-btn cta-btn--sm w-full justify-center">
              <span className="cta-label">Hire Me</span>
              <span className="cta-arrow">→</span>
            </Link>
          </div>
        </div>
      </div>

    </header>
  );
}
