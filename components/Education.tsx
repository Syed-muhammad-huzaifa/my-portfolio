"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EDUCATION = [
  {
    index:  "01",
    degree: "Matriculation",
    school: "KBV CAA Model School",
    field:  "Science",
    grade:  96,
    year:   "2021",
    active: false,
  },
  {
    index:  "02",
    degree: "Intermediate",
    school: "Adamjee Govt. Science College",
    field:  "Pre-Medical",
    grade:  80,
    year:   "2023",
    active: false,
  },
  {
    index:  "03",
    degree: "Bachelor's Degree",
    school: "Computer Science",
    field:  "Undergraduate",
    grade:  null,
    year:   "2027",
    active: true,
  },
];

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* heading */
      gsap.fromTo(".ed-headline",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "expo.inOut",
          scrollTrigger: { trigger: ".ed-headline", start: "top 84%" } });

      /* rules */
      gsap.fromTo(".ed-rule",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1.1, ease: "expo.inOut", stagger: 0.12,
          scrollTrigger: { trigger: ".ed-list", start: "top 82%" } });

      /* each row slides in from left */
      gsap.fromTo(".ed-row",
        { opacity: 0, x: -32 },
        { opacity: 1, x: 0, duration: 0.8, stagger: 0.18, ease: "power3.out",
          scrollTrigger: { trigger: ".ed-list", start: "top 80%" } });

      /* grade numbers */
      gsap.fromTo(".ed-grade",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.18, ease: "power2.out",
          scrollTrigger: { trigger: ".ed-list", start: "top 76%" } });

      /* progress bars */
      document.querySelectorAll<HTMLElement>(".ed-bar-fill").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          onEnter: () => {
            gsap.to(el, { scaleX: 1, duration: 1.3, ease: "expo.out", transformOrigin: "left" });
          },
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="education"
      className="relative bg-[#0A0A0A] overflow-hidden">

      {/* ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">

        {/* primary orange bloom — top right */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 70% 55% at 110% 5%, rgba(255,122,0,0.18) 0%, transparent 55%)",
        }} />

        {/* secondary bloom — bottom left */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 50% 45% at -10% 100%, rgba(255,122,0,0.1) 0%, transparent 60%)",
        }} />

        {/* mid accent — center right */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 30% 30% at 100% 55%, rgba(255,122,0,0.06) 0%, transparent 65%)",
        }} />

        {/* dot grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,122,0,0.1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          opacity: 0.22,
        }} />

        {/* subtle horizontal scan lines — very faint */}
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,122,0,0.012) 3px, rgba(255,122,0,0.012) 4px)",
        }} />

        {/* top vignette */}
        <div className="absolute top-0 inset-x-0 h-48" style={{
          background: "linear-gradient(to bottom, rgba(10,10,10,0.7), transparent)",
        }} />

        {/* bottom vignette */}
        <div className="absolute bottom-0 inset-x-0 h-48" style={{
          background: "linear-gradient(to top, rgba(10,10,10,0.8), transparent)",
        }} />

        {/* right accent line */}
        <div className="absolute right-0 top-0 bottom-0 w-[1px]" style={{
          background: "linear-gradient(to bottom, transparent, rgba(255,122,0,0.2) 30%, rgba(255,122,0,0.2) 70%, transparent)",
        }} />

        {/* diagonal light streak */}
        <div className="absolute" style={{
          top: "-20%", right: "-5%",
          width: "1px", height: "70%",
          background: "linear-gradient(to bottom, transparent, rgba(255,122,0,0.15) 40%, rgba(255,122,0,0.15) 60%, transparent)",
          transform: "rotate(-35deg)",
          transformOrigin: "top right",
        }} />

      </div>

      {/* TOP RULE */}
      <div className="h-px w-full" style={{
        background: "linear-gradient(90deg, transparent, #FF7A00 30%, rgba(255,122,0,0.15) 60%, transparent)",
      }} />

      <div className="container-main section-pad-unified">

        {/* ── HEADER ── */}
        <div className="flex flex-col gap-7 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-[4px] h-[4px] bg-[#FF7A00] opacity-60 flex-shrink-0" />
            <span className="text-[8px] tracking-[0.38em] uppercase"
              style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.5)" }}>
              Academic Background
            </span>
          </div>

          <div className="ed-headline overflow-hidden">
            <div className="flex items-end justify-between gap-6">
              <h2 className="leading-[0.88] text-[#ECECEC] select-none"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3.5rem, 8vw, 7rem)", letterSpacing: "0.02em" }}>
                EDUCATION
              </h2>
              <span className="hidden md:block text-[8px] tracking-[0.3em] uppercase pb-3 text-[#242424] flex-shrink-0"
                style={{ fontFamily: "var(--font-mono)" }}>
                Karachi, Pakistan
              </span>
            </div>
          </div>

          <div className="ed-rule h-px" style={{
            background: "linear-gradient(90deg, #FF7A00, rgba(255,122,0,0.08) 40%, transparent 70%)",
          }} />
        </div>

        {/* ── ENTRIES ── */}
        <div className="ed-list flex flex-col">
          {EDUCATION.map((ed, i) => (
            <div key={ed.index} className="ed-row group">

              {/* row top rule */}
              <div className="ed-rule h-px mb-0" style={{
                background: i === 0 ? "transparent" : "rgba(255,255,255,0.04)",
              }} />

              <div className="relative grid grid-cols-1 md:grid-cols-[64px_1fr_auto] gap-0 py-7 md:py-8">

                {/* hover left glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "linear-gradient(90deg, rgba(255,122,0,0.03) 0%, transparent 50%)" }} />

                {/* left accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-[1.5px] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500"
                  style={{ background: "linear-gradient(to bottom, #FF7A00, rgba(255,122,0,0.2))" }} />

                {/* ── INDEX ── */}
                <div className="hidden md:flex items-start pt-1">
                  <span className="text-[#202020] group-hover:text-[rgba(255,122,0,0.3)] transition-colors duration-500"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.2em" }}>
                    {ed.index}
                  </span>
                </div>

                {/* ── MAIN CONTENT ── */}
                <div className="flex flex-col gap-5 pr-6 md:pr-12">

                  {/* degree + status */}
                  <div className="flex items-start gap-4 flex-wrap">
                    <h3 className="leading-none text-[#E8E8E8] group-hover:text-white transition-colors duration-300"
                      style={{
                        fontFamily: "var(--font-bebas)",
                        fontSize: "clamp(2rem, 4vw, 3.2rem)",
                        letterSpacing: "0.03em",
                      }}>
                      {ed.degree}
                    </h3>
                    {ed.active && (
                      <div className="flex items-center gap-[6px] border border-[rgba(255,122,0,0.3)] px-3 py-[5px] self-center flex-shrink-0">
                        <span className="w-[4px] h-[4px] rounded-full bg-[#FF7A00] animate-pulse" />
                        <span className="text-[7px] tracking-[0.22em] uppercase text-[#FF7A00]"
                          style={{ fontFamily: "var(--font-mono)" }}>
                          Ongoing
                        </span>
                      </div>
                    )}
                  </div>

                  {/* school */}
                  <p className="text-[13px] font-light leading-none text-[#606060] group-hover:text-[#808080] transition-colors duration-300"
                    style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.02em" }}>
                    {ed.school}
                  </p>

                  {/* meta tags */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-[8px] tracking-[0.22em] uppercase border border-[#1E1E1E] px-3 py-[5px] text-[#404040] group-hover:border-[rgba(255,122,0,0.18)] group-hover:text-[#606060] transition-all duration-300"
                      style={{ fontFamily: "var(--font-mono)" }}>
                      {ed.field}
                    </span>
                    <span className="text-[#252525]" style={{ fontFamily: "var(--font-mono)", fontSize: "8px" }}>·</span>
                    <span className="text-[8px] tracking-[0.22em] uppercase text-[#303030]"
                      style={{ fontFamily: "var(--font-mono)" }}>
                      {ed.active ? "In Progress" : "Completed"}
                    </span>
                  </div>

                  {/* progress bar */}
                  <div className="flex flex-col gap-2 max-w-[280px]">
                    <div className="h-[1.5px] w-full bg-[#161616] overflow-hidden">
                      {ed.grade !== null ? (
                        <div
                          className="ed-bar-fill h-full"
                          style={{
                            width: `${ed.grade}%`,
                            background: "linear-gradient(90deg, #FF7A00, rgba(255,122,0,0.3))",
                            transform: "scaleX(0)",
                            transformOrigin: "left",
                          }}
                        />
                      ) : (
                        <div style={{
                          position: "relative", height: "100%", overflow: "hidden",
                        }}>
                          <div style={{
                            position: "absolute", inset: "0", width: "40%",
                            background: "linear-gradient(90deg, transparent, rgba(255,122,0,0.5), transparent)",
                            animation: "ed-slide 2.2s ease-in-out infinite",
                          }} />
                        </div>
                      )}
                    </div>
                  </div>

                </div>

                {/* ── RIGHT: grade + year ── */}
                <div className="ed-grade hidden md:flex flex-col items-end justify-between gap-2 pl-6">
                  {ed.grade !== null ? (
                    <>
                      <div className="flex flex-col items-end gap-1">
                        <span className="leading-none"
                          style={{
                            fontFamily: "var(--font-bebas)",
                            fontSize: "clamp(2.5rem, 4vw, 4rem)",
                            color: "transparent",
                            WebkitTextStroke: "1px rgba(255,122,0,0.45)",
                            letterSpacing: "0.02em",
                          }}>
                          {ed.grade}
                          <span style={{ fontSize: "45%", WebkitTextStroke: "1px rgba(255,122,0,0.25)" }}>%</span>
                        </span>
                        <span className="text-[7px] tracking-[0.28em] uppercase text-[#282828]"
                          style={{ fontFamily: "var(--font-mono)" }}>
                          Score
                        </span>
                      </div>
                      <span className="text-[8px] tracking-[0.28em] text-[#2A2A2A]"
                        style={{ fontFamily: "var(--font-mono)" }}>
                        {ed.year}
                      </span>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-col items-end gap-1">
                        <span className="leading-none text-[rgba(255,122,0,0.2)]"
                          style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.5rem, 4vw, 4rem)", letterSpacing: "0.02em" }}>
                          ——
                        </span>
                        <span className="text-[7px] tracking-[0.28em] uppercase"
                          style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.3)" }}>
                          Score
                        </span>
                      </div>
                      <span className="text-[8px] tracking-[0.28em]"
                        style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.4)" }}>
                        {ed.year}
                      </span>
                    </>
                  )}
                </div>

              </div>

              {/* bottom separator */}
              {i < EDUCATION.length - 1 && (
                <div className="h-px" style={{ background: "rgba(255,255,255,0.04)" }} />
              )}

            </div>
          ))}
        </div>

      </div>

      {/* BOTTOM RULE */}
      <div className="h-px w-full" style={{
        background: "linear-gradient(90deg, transparent, rgba(255,122,0,0.08) 50%, transparent)",
      }} />

      <style>{`
        @keyframes ed-slide {
          0%   { left: -45%; }
          100% { left: 110%; }
        }
      `}</style>

    </section>
  );
}
