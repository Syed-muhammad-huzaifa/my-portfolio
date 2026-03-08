"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

const STATS = [
  { num: "02+", label: "Projects Shipped" },
  { num: "01",  label: "Year Experience"  },
  { num: "08+", label: "Technologies"     },
];

const MARQUEE =
  "Full-Stack Developer — AI Automation Engineer — Next.js — FastAPI — OpenAI Agent SDK — PostgreSQL — Docker — Karachi, PK — ";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".h-l1",   { clipPath: "inset(0 100% 0 0)" });
      gsap.set(".h-l2",   { clipPath: "inset(0 100% 0 0)" });
      gsap.set(".h-l3",   { clipPath: "inset(0 100% 0 0)" });
      gsap.set(".h-rule", { scaleX: 0, transformOrigin: "left" });
      gsap.set(".h-sub",  { opacity: 0, y: 24 });
      gsap.set(".h-cta",  { opacity: 0, y: 16 });
      gsap.set(".h-stat", { opacity: 0, y: 12 });
      gsap.set(".h-mq",   { opacity: 0 });
      gsap.set(".h-vl",   { scaleY: 0, transformOrigin: "top" });

      const tl = gsap.timeline({ delay: 1.2 });
      tl
        .to(".h-vl",  { scaleY: 1, duration: 1.4, ease: "expo.inOut" })
        .to(".h-l1",  { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "expo.inOut" }, "-=0.9")
        .to(".h-l2",  { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "expo.inOut" }, "-=0.72")
        .to(".h-l3",  { clipPath: "inset(0 0% 0 0)", duration: 0.8, ease: "expo.inOut" }, "-=0.72")
        .to(".h-rule",{ scaleX: 1, duration: 1.2, ease: "expo.inOut" }, "-=0.5")
        .to(".h-sub", { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, "-=0.9")
        .to(".h-cta", { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" }, "-=0.5")
        .to(".h-stat",{ opacity: 1, y: 0, duration: 0.45, stagger: 0.07, ease: "power2.out" }, "-=0.35")
        .to(".h-mq",  { opacity: 1, duration: 0.6 }, "-=0.2");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef}
      className="relative min-h-screen flex flex-col overflow-hidden bg-[#0A0A0A]"
      style={{ paddingTop: "128px" }}>

      {/* ── ATMOSPHERE ── */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {/* Primary glow — bottom left, strong */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 65% 55% at -5% 100%, rgba(255,122,0,0.13) 0%, transparent 60%)",
        }} />
        {/* Secondary glow — far right mid */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 45% 35% at 105% 55%, rgba(255,122,0,0.05) 0%, transparent 70%)",
        }} />
        {/* Top vignette */}
        <div className="absolute top-0 inset-x-0 h-56" style={{
          background: "linear-gradient(to bottom, rgba(10,10,10,0.7), transparent)",
        }} />
        {/* Bottom vignette */}
        <div className="absolute bottom-0 inset-x-0 h-56" style={{
          background: "linear-gradient(to top, rgba(10,10,10,0.85), transparent)",
        }} />
        {/* Dot field */}
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,122,0,0.09) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          opacity: 0.22,
        }} />
      </div>

      {/* LEFT VERTICAL ACCENT */}
      <div className="h-vl absolute left-0 top-0 bottom-0 w-[2px]" style={{
        background: "linear-gradient(to bottom, transparent 0%, #FF7A00 15%, #FF7A00 85%, transparent 100%)",
        opacity: 0.3,
        transform: "scaleY(0)",
      }} />

      <div className="flex flex-col flex-1 justify-between">

        {/* HEADLINE — pushed to vertical center */}
        <div className="container-main flex flex-col leading-none mt-auto mb-auto py-12">
          <div className="h-l1 overflow-hidden">
            <h1 className="leading-[0.84] text-[#ECECEC] select-none"
              style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(4rem, 13vw, 12rem)", letterSpacing: "0.02em" }}>
              FULL-STACK
            </h1>
          </div>
          <div className="h-l2 overflow-hidden">
            <h1 className="leading-[0.84] select-none"
              style={{
                fontFamily: "var(--font-bebas)", fontSize: "clamp(4rem, 13vw, 12rem)", letterSpacing: "0.02em",
                color: "transparent", WebkitTextStroke: "clamp(1px, 0.14vw, 2px) #FF7A00",
              }}>
              DEVELOPER
            </h1>
          </div>
          <div className="h-l3 overflow-hidden mt-2">
            <h2 className="leading-[0.9] select-none"
              style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(1.8rem, 5vw, 4.6rem)", letterSpacing: "0.06em", color: "#282828" }}>
              & AI Automation Engineer
            </h2>
          </div>
          <div className="h-rule mt-10 h-px" style={{
            background: "linear-gradient(90deg, #FF7A00, rgba(255,122,0,0.12) 45%, transparent 70%)",
            transform: "scaleX(0)",
          }} />
        </div>

        {/* BOTTOM ROW */}
        <div className="container-main flex flex-col md:flex-row items-start md:items-end justify-between gap-10 pb-12">
          <div className="flex flex-col gap-7 max-w-[400px]">
            <p className="h-sub text-[14px] font-light leading-[1.85] text-[#434343]"
              style={{ fontFamily: "var(--font-sans)" }}>
              Building scalable web applications, backend systems,
              and AI-driven automation workflows from Karachi.
            </p>
            <div className="flex items-center gap-5">
              <Link href="#projects"
                className="h-cta cta-btn">
                <span className="cta-label">View Projects</span>
                <span className="cta-arrow">→</span>
              </Link>
              <Link href="#contact" className="h-cta cta-btn cta-btn--ghost">
                <span className="cta-label">Contact</span>
                <span className="cta-arrow">↗</span>
              </Link>
            </div>
          </div>

          <div
            className="h-stat grid grid-cols-1 sm:grid-cols-3 overflow-hidden border border-[#151515]"
            style={{ background: "linear-gradient(180deg, rgba(12,12,12,0.82), rgba(10,10,10,0.64))" }}
          >
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="relative flex min-w-[150px] flex-col gap-[9px] px-6 py-4"
                style={{ borderLeft: i === 0 ? "none" : "1px solid rgba(255,255,255,0.06)" }}
              >
                <span className="absolute left-0 top-0 h-[1px] w-full" style={{ background: "linear-gradient(90deg, rgba(255,122,0,0.35), transparent 65%)" }} />
                <span
                  className="leading-none text-[#ECECEC]"
                  style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem, 3.6vw, 2.7rem)" }}
                >
                  {s.num}
                </span>
                <span
                  className="text-[8px] tracking-[0.24em] uppercase text-[#4A4A4A]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM MARQUEE */}
        <div
          className="h-mq relative w-full overflow-hidden border-y"
          style={{
            height: "40px",
            borderColor: "rgba(255,255,255,0.08)",
            background: "linear-gradient(180deg, rgba(11,11,11,0.84), rgba(8,8,8,0.7))",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,122,0,0.01) 3px, rgba(255,122,0,0.01) 4px)",
            }}
          />
          <div className="flex animate-ticker whitespace-nowrap h-full items-center will-change-transform">
            {[...Array(4)].map((_, i) => (
              <span key={i} className="inline-flex items-center gap-4 px-6">
                <span className="inline-flex h-[3px] w-[3px] rounded-full bg-[#FF7A00]" style={{ opacity: 0.08 }} />
                <span className="text-[9px] tracking-[0.23em] uppercase text-[#3A3A3A]"
                  style={{ fontFamily: "var(--font-mono)" }}>{MARQUEE}</span>
                <span className="text-[#FF7A00] opacity-35 text-[7px]">◆</span>
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#090909] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#090909] to-transparent" />
        </div>

      </div>
    </section>
  );
}
