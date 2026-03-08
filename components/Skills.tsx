"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  {
    num:     "01",
    label:   "Languages",
    hero:    "PYTHON",
    mid:     [{ name: "TypeScript", outlined: true }, { name: "JavaScript", outlined: false }],
    small:   [],
  },
  {
    num:     "02",
    label:   "Frontend",
    hero:    "NEXT.JS",
    mid:     [{ name: "React", outlined: false }, { name: "Tailwind CSS", outlined: true }],
    small:   ["HTML & CSS", "Shadcn UI", "Framer Motion"],
  },
  {
    num:     "03",
    label:   "Backend & AI",
    hero:    "FastAPI",
    mid:     [{ name: "OpenAI Agent SDK", outlined: true }, { name: "MCP", outlined: false }],
    small:   ["Docker"],
  },
  {
    num:     "04",
    label:   "Dev Tools",
    hero:    "Claude Code",
    mid:     [{ name: "Git & GitHub", outlined: true }, { name: "Vercel", outlined: false }],
    small:   ["Gemini CLI", "Qwen CLI"],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(".sk-hl",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 1.05, ease: "expo.inOut",
          scrollTrigger: { trigger: ".sk-header", start: "top 86%" } });

      gsap.fromTo(".sk-toprule",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1.1, ease: "expo.inOut",
          scrollTrigger: { trigger: ".sk-toprule", start: "top 90%" } });

      gsap.fromTo(".sk-div",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1.1, ease: "expo.inOut", stagger: 0.12,
          scrollTrigger: { trigger: ".sk-body", start: "top 82%" } });

      gsap.fromTo(".sk-line",
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.055, ease: "power3.out",
          scrollTrigger: { trigger: ".sk-body", start: "top 80%" } });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills"
      className="relative bg-[#0A0A0A] overflow-x-hidden">

      {/* ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 65% 55% at 105% 10%, rgba(255,122,0,0.12) 0%, transparent 58%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 50% 45% at -5% 90%, rgba(255,122,0,0.07) 0%, transparent 60%)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,122,0,0.09) 1px, transparent 1px)", backgroundSize: "48px 48px", opacity: 0.2 }} />
        <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(255,122,0,0.012) 3px,rgba(255,122,0,0.012) 4px)" }} />
        <div className="absolute top-0 inset-x-0 h-32" style={{ background: "linear-gradient(to bottom,rgba(10,10,10,0.7),transparent)" }} />
      </div>

      {/* TOP RULE */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, #FF7A00 30%, rgba(255,122,0,0.15) 60%, transparent)" }} />

      <div className="container-main section-pad-unified">

        {/* HEADER */}
        <div className="sk-header flex flex-col gap-3 mb-7">
          <div className="flex items-center gap-3">
            <div className="w-[4px] h-[4px] bg-[#FF7A00] opacity-60 flex-shrink-0" />
            <span className="text-[8px] tracking-[0.38em] uppercase"
              style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.5)" }}>
              Technical Arsenal
            </span>
          </div>

          <div className="sk-hl overflow-hidden flex items-end justify-between gap-6">
            <div className="flex flex-col leading-none gap-0">
              <h2 className="leading-[0.85] text-[#ECECEC] select-none"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3.5rem,8vw,7rem)", letterSpacing: "0.02em" }}>
                TECHNICAL
              </h2>
              <h2 className="leading-[0.85] select-none"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3.5rem,8vw,7rem)", letterSpacing: "0.02em", color: "transparent", WebkitTextStroke: "clamp(1px,0.13vw,1.5px) #FF7A00" }}>
                SKILLS
              </h2>
            </div>
            <span className="hidden md:block text-[8px] tracking-[0.28em] uppercase pb-3"
              style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.28)" }}>
              19 Technologies
            </span>
          </div>

          <div className="sk-toprule h-px" style={{ background: "linear-gradient(90deg, #FF7A00, rgba(255,122,0,0.08) 40%, transparent 70%)" }} />
        </div>

        {/* BODY */}
        <div className="sk-body flex flex-col" style={{ marginBottom: 0 }}>
          {SECTIONS.map((sec, i) => (
            <div key={sec.num}>

              {/* ── SECTION BLOCK ── */}
              <div
                className="relative overflow-hidden"
                style={{ paddingBottom: i === SECTIONS.length - 1 ? "20px" : "44px" }}
              >

                {/* bg number */}
                <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-end"
                  style={{
                    maskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 55%, transparent 78%)",
                    WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 55%, transparent 78%)",
                  }}>
                  <span style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "clamp(5rem,12vw,10rem)",
                    color: "transparent",
                    WebkitTextStroke: "1px rgba(255,122,0,0.05)",
                    letterSpacing: "0.04em",
                    lineHeight: 1,
                  }}>
                    {sec.num}
                  </span>
                </div>

                {/* category label row */}
                <div className="sk-line relative z-10 flex items-center gap-4 mb-4">
                  <div className="w-[2px] h-5 flex-shrink-0" style={{ background: "linear-gradient(to bottom,#FF7A00,rgba(255,122,0,0.2))" }} />
                  <span className="text-[9px] tracking-[0.38em] uppercase"
                    style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.55)" }}>
                    {sec.label}
                  </span>
                  <div className="flex-1 h-px" style={{ background: "rgba(255,122,0,0.07)" }} />
                  <span className="text-[8px] tracking-[0.28em]"
                    style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.28)" }}>
                    {sec.num} / 04
                  </span>
                </div>

                {/* HERO skill */}
                <div className="sk-line relative z-10 mb-2">
                  <span className="leading-none select-none"
                    style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3.4rem,9vw,7.2rem)", color: "#E2E2E2", letterSpacing: "0.01em", lineHeight: 0.85 }}>
                    {sec.hero}
                  </span>
                </div>

                {/* MID skills */}
                <div className={`sk-line relative z-10 flex items-baseline flex-wrap gap-y-1 ${sec.small.length > 0 ? "mb-2" : ""}`}>
                  {sec.mid.map((s, si) => (
                    <span key={s.name} className="flex items-baseline">
                      <span className="leading-none select-none"
                        style={{
                          fontFamily: "var(--font-bebas)",
                          fontSize: "clamp(1.4rem,3.6vw,2.8rem)",
                          letterSpacing: "0.03em",
                          color: s.outlined ? "transparent" : "#727272",
                          WebkitTextStroke: s.outlined ? "1px rgba(255,122,0,0.55)" : "none",
                        }}>
                        {s.name}
                      </span>
                      {si < sec.mid.length - 1 && (
                        <span className="mx-3" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "rgba(255,122,0,0.3)" }}>✦</span>
                      )}
                    </span>
                  ))}
                </div>

                {/* SMALL skills */}
                {sec.small.length > 0 && (
                  <div className="sk-line relative z-10 flex items-center flex-wrap gap-x-2 gap-y-1" style={{ lineHeight: 1 }}>
                    {sec.small.map((s, si) => (
                      <span key={s} className="flex items-center gap-2">
                        <span className="text-[13px] font-light"
                          style={{ fontFamily: "var(--font-sans)", color: "#565656", letterSpacing: "0.025em", lineHeight: 1 }}>
                          {s}
                        </span>
                        {si < sec.small.length - 1 && (
                          <span style={{ color: "rgba(255,122,0,0.2)", fontSize: "9px" }}>·</span>
                        )}
                      </span>
                    ))}
                  </div>
                )}

              </div>

              {/* divider between sections — not after last */}
              {i < SECTIONS.length - 1 && (
                <div className="sk-div h-px mb-0" style={{
                  background: "linear-gradient(90deg, rgba(255,122,0,0.18), rgba(255,122,0,0.04) 55%, transparent)",
                }} />
              )}

            </div>
          ))}
        </div>

      </div>

      {/* BOTTOM RULE */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, rgba(255,122,0,0.08) 50%, transparent)" }} />

    </section>
  );
}
