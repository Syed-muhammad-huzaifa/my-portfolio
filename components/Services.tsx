"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    num:   "01",
    name:  "Full-Stack Web App",
    tag:   "Engineering",
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
    desc:  "End-to-end web applications built for production. Scalable APIs, clean architecture, Docker containerized.",
  },
  {
    num:   "02",
    name:  "AI Automation",
    tag:   "Automation",
    stack: ["Python", "Agents", "Pipelines"],
    desc:  "Intelligent workflows that handle business logic, data processing, and repetitive operations autonomously.",
  },
  {
    num:   "03",
    name:  "AI Agents & Systems",
    tag:   "Agentic AI",
    stack: ["OpenAI SDK", "Multi-Agent", "Tools"],
    desc:  "Production-grade AI agents with multi-agent orchestration, structured outputs, and reliable task execution.",
  },
  {
    num:   "04",
    name:  "AI Chatbot",
    tag:   "Conversational",
    stack: ["LLM", "RAG", "Custom UI"],
    desc:  "Context-aware AI chatbots integrated into your product — fast, accurate, and built around real user needs.",
  },
  {
    num:   "05",
    name:  "RAG Systems",
    tag:   "AI Infra",
    stack: ["Vectors", "Retrieval", "LLM"],
    desc:  "Retrieval-Augmented Generation pipelines that let AI reason accurately over your own data and documents.",
  },
  {
    num:   "06",
    name:  "Custom Solutions",
    tag:   "Consulting",
    stack: ["Strategy", "Architecture", "Delivery"],
    desc:  "Tailored software solutions designed around your specific business problems, from planning to production.",
  },
];

export default function Services() {
  const [active, setActive] = useState<number>(-1);
  const [desktopActive, setDesktopActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(".sv-hl",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 1.05, ease: "expo.inOut",
          scrollTrigger: { trigger: ".sv-header", start: "top 86%" } });

      gsap.fromTo(".sv-hdrule",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1.1, ease: "expo.inOut",
          scrollTrigger: { trigger: ".sv-hdrule", start: "top 90%" } });

      gsap.fromTo(".sv-panels",
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, duration: 1.1, ease: "power3.out",
          scrollTrigger: { trigger: ".sv-panels", start: "top 82%" } });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services"
      className="relative bg-[#0A0A0A] overflow-hidden">

      {/* ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(255,122,0,0.07) 0%, transparent 65%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 50% 45% at -5% 85%, rgba(255,122,0,0.05) 0%, transparent 60%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 45% 40% at 110% 15%, rgba(255,122,0,0.05) 0%, transparent 60%)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,122,0,0.08) 1px, transparent 1px)", backgroundSize: "48px 48px", opacity: 0.14 }} />
        <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(255,122,0,0.01) 3px,rgba(255,122,0,0.01) 4px)" }} />
        <div className="absolute top-0 inset-x-0 h-56" style={{ background: "linear-gradient(to bottom,rgba(10,10,10,0.8),transparent)" }} />
        <div className="absolute bottom-0 inset-x-0 h-56" style={{ background: "linear-gradient(to top,rgba(10,10,10,0.9),transparent)" }} />
      </div>

      {/* TOP RULE */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg,transparent,#FF7A00 30%,rgba(255,122,0,0.15) 60%,transparent)" }} />

      <div className="container-main section-pad-unified">

        {/* HEADER */}
        <div className="sv-header flex flex-col gap-4 mb-16">
          <div className="flex items-center gap-3">
            <div className="w-[4px] h-[4px] bg-[#FF7A00] opacity-60 flex-shrink-0" />
            <span className="text-[8px] tracking-[0.38em] uppercase"
              style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.5)" }}>
              What I Build
            </span>
          </div>

          <div className="sv-hl overflow-hidden flex items-end justify-between gap-6">
            <div className="flex flex-col leading-none">
              <h2 className="leading-[0.85] text-[#ECECEC] select-none"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3.5rem,8vw,7rem)", letterSpacing: "0.02em" }}>
                SERVICES
              </h2>
              <h2 className="leading-[0.85] select-none"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3.5rem,8vw,7rem)", letterSpacing: "0.02em", color: "transparent", WebkitTextStroke: "clamp(1px,0.13vw,1.5px) #FF7A00" }}>
                & SOLUTIONS
              </h2>
            </div>
            <span className="hidden md:block text-[8px] tracking-[0.28em] uppercase pb-3"
              style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.28)" }}>
              {SERVICES.length} Services
            </span>
          </div>

          <div className="sv-hdrule h-px" style={{ background: "linear-gradient(90deg,#FF7A00,rgba(255,122,0,0.08) 40%,transparent 70%)" }} />
        </div>

        {/* ═══ DESKTOP: horizontal accordion ═══ */}
        <div className="sv-panels hidden md:flex relative"
          style={{
            height: "420px",
            border: "1px solid rgba(255,122,0,0.14)",
            background: "linear-gradient(180deg, rgba(12,12,12,0.8), rgba(9,9,9,0.64))",
            boxShadow: "inset 0 1px 0 rgba(255,122,0,0.08), 0 24px 45px rgba(0,0,0,0.35)",
          }}>

          {SERVICES.map((sv, i) => {
            const isActive = desktopActive === i;
            return (
              <div
                key={sv.num}
                className="relative overflow-hidden cursor-pointer"
                style={{
                  flexGrow:    isActive ? 7.2 : 1,
                  flexShrink:  1,
                  flexBasis:   0,
                  minWidth:    "64px",
                  transition:  "flex-grow 0.72s cubic-bezier(0.77,0,0.175,1), transform 0.45s ease, filter 0.45s ease, background 0.45s ease",
                  borderRight: i < SERVICES.length - 1 ? "1px solid rgba(255,122,0,0.1)" : "none",
                  background:  isActive
                    ? "linear-gradient(155deg, rgba(22,22,22,0.98), rgba(12,12,12,0.96))"
                    : "linear-gradient(180deg, rgba(11,11,11,0.96), rgba(9,9,9,0.96))",
                  transform: isActive ? "translateY(-2px)" : "translateY(0px)",
                  filter: isActive ? "brightness(1)" : "brightness(0.9)",
                }}
                onMouseEnter={() => setDesktopActive(i)}>

                {/* top accent line */}
                <div className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{
                    background: "linear-gradient(90deg,#FF7A00,rgba(255,122,0,0.08))",
                    opacity: isActive ? 1 : 0,
                    transition: "opacity 0.4s ease",
                  }} />

                {/* inner ambient glow */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse 90% 70% at 18% 48%, rgba(255,122,0,0.085) 0%, transparent 68%)",
                    opacity: isActive ? 1 : 0,
                    transition: "opacity 0.5s ease",
                  }} />

                {/* dot grid overlay */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage: "radial-gradient(circle, rgba(255,122,0,0.08) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                    opacity: isActive ? 0.25 : 0.05,
                    transition: "opacity 0.4s ease",
                  }} />

                {/* ── COLLAPSED label (vertical) ── */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-end gap-4 pb-8"
                  style={{
                    opacity: isActive ? 0 : 1,
                    transition: "opacity 0.3s ease",
                    pointerEvents: isActive ? "none" : "auto",
                  }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.22em", color: "rgba(255,122,0,0.22)" }}>
                    {sv.num}
                  </span>
                  <span
                    className="select-none"
                    style={{
                      fontFamily:   "var(--font-bebas)",
                      fontSize:     "0.78rem",
                      letterSpacing: "0.18em",
                      color:        "#282828",
                      writingMode:  "vertical-rl",
                      transform:    "rotate(180deg)",
                      whiteSpace:   "nowrap",
                    }}>
                    {sv.name}
                  </span>
                </div>

                {/* ── EXPANDED content ── */}
                <div
                  className="absolute inset-0 flex flex-col justify-between p-8"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transition: "opacity 0.45s ease 0.18s",
                    pointerEvents: isActive ? "auto" : "none",
                  }}>

                  {/* big background num */}
                  <div className="absolute bottom-4 right-3 pointer-events-none select-none leading-none">
                    <span style={{
                      fontFamily: "var(--font-bebas)",
                      fontSize: "6rem",
                      color: "transparent",
                      WebkitTextStroke: "1px rgba(255,122,0,0.05)",
                      letterSpacing: "0.04em",
                      lineHeight: 1,
                    }}>
                      {sv.num}
                    </span>
                  </div>

                  {/* TOP */}
                  <div className="flex flex-col gap-4">

                    {/* num + tag row */}
                    <div className="flex items-center justify-between gap-3">
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.22em", color: "rgba(255,122,0,0.4)" }}>
                        {sv.num}
                      </span>
                      <span className="text-[6.5px] tracking-[0.22em] uppercase border px-2 py-[3px] flex-shrink-0"
                        style={{ fontFamily: "var(--font-mono)", borderColor: "rgba(255,122,0,0.28)", color: "rgba(255,122,0,0.65)" }}>
                        {sv.tag}
                      </span>
                    </div>

                    {/* service name */}
                    <h3 className="leading-[0.88] select-none"
                      style={{
                        fontFamily:    "var(--font-bebas)",
                        fontSize:      "clamp(1.6rem,2.8vw,2.4rem)",
                        letterSpacing: "0.03em",
                        color:         "#E6E6E6",
                      }}>
                      {sv.name}
                    </h3>

                    {/* separator */}
                    <div className="h-px" style={{ background: "linear-gradient(90deg,rgba(255,122,0,0.18),transparent)" }} />

                    {/* description */}
                    <p className="text-[11.5px] font-light leading-[1.75]"
                      style={{ fontFamily: "var(--font-sans)", color: "#7C7C7C" }}>
                      {sv.desc}
                    </p>
                  </div>

                  {/* BOTTOM: stack tags */}
                  <div className="flex flex-wrap gap-[5px] relative z-10">
                    {sv.stack.map((t) => (
                      <span key={t}
                        className="text-[6.5px] tracking-[0.16em] uppercase px-2 py-[4px] border"
                        style={{ fontFamily: "var(--font-mono)", borderColor: "rgba(255,122,0,0.26)", color: "#808080", background: "rgba(255,122,0,0.05)" }}>
                        {t}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* ═══ MOBILE: vertical accordion ═══ */}
        <div className="md:hidden flex flex-col gap-3">
          {SERVICES.map((sv, i) => {
            const isActive = active === i;
            return (
              <div key={sv.num}
                className="relative overflow-hidden cursor-pointer transition-colors duration-400"
                style={{
                  border: isActive ? "1px solid rgba(255,122,0,0.28)" : "1px solid rgba(255,255,255,0.08)",
                  background: isActive ? "linear-gradient(135deg,rgba(20,20,20,0.95),rgba(12,12,12,0.95))" : "linear-gradient(180deg,rgba(13,13,13,0.92),rgba(10,10,10,0.88))",
                  transition: "border-color 0.3s, background 0.3s, box-shadow 0.3s",
                  boxShadow: isActive ? "inset 0 1px 0 rgba(255,122,0,0.18), 0 10px 20px rgba(0,0,0,0.26)" : "none",
                }}
                onClick={() => setActive(isActive ? -1 : i)}>

                {/* ambient */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background: "radial-gradient(ellipse 80% 70% at 15% 40%, rgba(255,122,0,0.06) 0%, transparent 70%)", opacity: isActive ? 1 : 0.4 }} />

                {/* left accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-[2px] origin-top transition-transform duration-500"
                  style={{ background: "linear-gradient(to bottom,#FF7A00,rgba(255,122,0,0.1))", transform: isActive ? "scaleY(1)" : "scaleY(0)" }} />

                {/* active top line */}
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: "linear-gradient(90deg,#FF7A00,rgba(255,122,0,0.05))" }} />
                )}

                {/* header row */}
                <div className="relative flex items-center gap-4 py-5 pl-6 pr-5">
                  <span style={{
                    fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.22em",
                    color: isActive ? "rgba(255,122,0,0.6)" : "rgba(255,122,0,0.18)",
                    flexShrink: 0, transition: "color 0.3s",
                  }}>
                    {sv.num}
                  </span>

                  <span className="flex-1 leading-none select-none"
                    style={{
                      fontFamily: "var(--font-bebas)", fontSize: "clamp(1.5rem,5vw,2rem)",
                      letterSpacing: "0.03em",
                      color: isActive ? "#E8E8E8" : "#4B4B4B",
                      transition: "color 0.3s",
                    }}>
                    {sv.name}
                  </span>

                  {/* chevron */}
                  <span
                    className="flex items-center justify-center w-7 h-7 border"
                    style={{
                      borderColor: isActive ? "rgba(255,122,0,0.34)" : "rgba(255,255,255,0.08)",
                      color: isActive ? "rgba(255,122,0,0.72)" : "rgba(255,255,255,0.15)",
                      transform: isActive ? "rotate(90deg)" : "rotate(0deg)",
                      transition: "transform 0.4s cubic-bezier(0.77,0,0.175,1), color 0.3s, border-color 0.3s",
                      flexShrink: 0,
                      fontFamily: "var(--font-mono)",
                      fontSize: "10px",
                    }}>
                    →
                  </span>
                </div>

                {/* expanded body */}
                {isActive && (
                  <div className="pl-6 pr-4 pb-6 flex flex-col gap-4">

                    {/* tag + separator row */}
                    <div className="flex items-center gap-3">
                      <div className="h-px flex-1" style={{ background: "rgba(255,122,0,0.1)" }} />
                      <span className="text-[6.5px] tracking-[0.22em] uppercase border px-2 py-[3px]"
                        style={{ fontFamily: "var(--font-mono)", borderColor: "rgba(255,122,0,0.25)", color: "rgba(255,122,0,0.55)", flexShrink: 0 }}>
                        {sv.tag}
                      </span>
                    </div>

                    <p className="text-[12px] font-light leading-[1.8]"
                      style={{ fontFamily: "var(--font-sans)", color: "#8A8A8A" }}>
                      {sv.desc}
                    </p>

                    <div className="flex flex-wrap gap-[6px]">
                      {sv.stack.map((t) => (
                        <span key={t} className="text-[7px] tracking-[0.18em] uppercase px-3 py-[5px] border"
                          style={{ fontFamily: "var(--font-mono)", borderColor: "rgba(255,122,0,0.28)", color: "#8B8B8B", background: "rgba(255,122,0,0.05)" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        #services [style*="flex-grow"] {
          will-change: flex-grow;
        }
      `}</style>

    </section>
  );
}
