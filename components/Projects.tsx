"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    num:   "01",
    name:  "Legal Mark\nExperts",
    year:  "2025",
    tag:   "Full-Stack",
    desc:  "Legal marketing platform with Stripe payments, service booking flows, and a conversion-optimised UI.",
    stack: ["Next.js", "Tailwind CSS", "Stripe", "Vercel"],
    live:  "https://www.legalmarkexperts.com/",
  },
  {
    num:   "02",
    name:  "Amadu Massally\nAuthor",
    year:  "2025",
    tag:   "Web Design",
    desc:  "Cinematic author portfolio showcasing books, biography, and media — built with a premium editorial layout.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    live:  "https://www.amadumassally.com/",
  },
  {
    num:   "03",
    name:  "Blaze\nPublishers",
    year:  "2025",
    tag:   "Publishing",
    desc:  "Book publishing company site with service listings, author submission flows and SEO-optimised architecture.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    live:  "https://www.blazepublishers.com/",
  },
  {
    num:   "04",
    name:  "TokenZ\nBlockchain",
    year:  "2025",
    tag:   "Web3",
    desc:  "Blockchain landing page presenting tokenomics, roadmap and ecosystem features with a dark futuristic aesthetic.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    live:  "https://token-z-dun.vercel.app/",
  },
  {
    num:   "05",
    name:  "Solar Energy\nPlatform",
    year:  "2025",
    tag:   "Landing Page",
    desc:  "High-converting solar energy website with service breakdowns, quote sections and a professional clean design.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    live:  "https://solar-peach-one.vercel.app/",
  },
  {
    num:   "06",
    name:  "SDrive\nRide Platform",
    year:  "2025",
    tag:   "Platform",
    desc:  "Ride-hailing platform with multi-language support, driver and passenger flows, and real-time fare negotiation UI.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    live:  "https://sdrive2.vercel.app/en",
  },
];

const total = PROJECTS.length;

export default function Projects() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const goTo = (idx: number) => {
    if (animating || idx === current) return;
    setAnimating(true);
    const el = contentRef.current;
    if (!el) return;
    const dir = idx > current ? 1 : -1;
    gsap.to(el, {
      opacity: 0, x: dir * 32,
      duration: 0.28, ease: "power2.in",
      onComplete: () => {
        setCurrent(idx);
        gsap.fromTo(el,
          { opacity: 0, x: -dir * 32 },
          { opacity: 1, x: 0, duration: 0.4, ease: "power3.out",
            onComplete: () => setAnimating(false) });
      },
    });
  };

  const prev = () => goTo((current - 1 + total) % total);
  const next = () => goTo((current + 1) % total);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(".pj-hl",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 1.05, ease: "expo.inOut",
          scrollTrigger: { trigger: ".pj-header", start: "top 86%" } });

      gsap.fromTo(".pj-hdrule",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1.1, ease: "expo.inOut",
          scrollTrigger: { trigger: ".pj-hdrule", start: "top 90%" } });

      gsap.fromTo(".pj-card",
        { opacity: 0, y: 56 },
        { opacity: 1, y: 0, duration: 1.0, ease: "power3.out",
          scrollTrigger: { trigger: ".pj-card", start: "top 82%" } });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const p = PROJECTS[current];

  return (
    <section ref={sectionRef} id="projects"
      className="relative bg-[#0A0A0A] overflow-hidden">

      {/* ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 55% at 10% 50%, rgba(255,122,0,0.07) 0%, transparent 60%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 50% 45% at 95% 20%, rgba(255,122,0,0.05) 0%, transparent 60%)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,122,0,0.07) 1px, transparent 1px)", backgroundSize: "48px 48px", opacity: 0.13 }} />
      </div>

      {/* TOP RULE */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg,transparent,#FF7A00 30%,rgba(255,122,0,0.15) 60%,transparent)" }} />

      <div className="container-main section-pad-unified">

        {/* HEADER */}
        <div className="pj-header flex flex-col gap-4 mb-14">
          <div className="flex items-center gap-3">
            <div className="w-[4px] h-[4px] bg-[#FF7A00] opacity-60 flex-shrink-0" />
            <span className="text-[8px] tracking-[0.38em] uppercase"
              style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.5)" }}>
              Completed Projects
            </span>
          </div>
          <div className="pj-hl overflow-hidden flex items-end justify-between gap-6">
            <div className="flex flex-col leading-none">
              <h2 className="leading-[0.85] text-[#ECECEC] select-none"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3.5rem,8vw,7rem)", letterSpacing: "0.02em" }}>
                COMPLETED
              </h2>
              <h2 className="leading-[0.85] select-none"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3.5rem,8vw,7rem)", letterSpacing: "0.02em", color: "transparent", WebkitTextStroke: "clamp(1px,0.13vw,1.5px) #FF7A00" }}>
                PROJECTS
              </h2>
            </div>
            <span className="hidden md:block text-[8px] tracking-[0.28em] uppercase pb-3"
              style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.25)" }}>
              {String(total).padStart(2, "0")} Projects
            </span>
          </div>
          <div className="pj-hdrule h-px" style={{ background: "linear-gradient(90deg,#FF7A00,rgba(255,122,0,0.08) 40%,transparent 70%)" }} />
        </div>

        {/* CARD */}
        <div className="pj-card relative overflow-hidden"
          style={{ border: "1px solid rgba(255,122,0,0.1)", background: "#0C0C0C" }}>

          {/* top orange bar */}
          <div className="absolute top-0 left-0 right-0 h-[1px]"
            style={{ background: "linear-gradient(90deg,#FF7A00 0%,rgba(255,122,0,0.1) 50%,transparent)" }} />

          {/* corner brackets */}
          <div className="absolute top-3 left-3 w-3 h-3 border-t border-l" style={{ borderColor: "rgba(255,122,0,0.22)" }} />
          <div className="absolute top-3 right-3 w-3 h-3 border-t border-r" style={{ borderColor: "rgba(255,122,0,0.22)" }} />
          <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l" style={{ borderColor: "rgba(255,122,0,0.22)" }} />
          <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r" style={{ borderColor: "rgba(255,122,0,0.22)" }} />

          {/* animated content */}
          <div ref={contentRef} className="relative z-10 flex flex-col lg:flex-row">

            {/* LEFT — main info */}
            <div className="flex-1 flex flex-col justify-between"
              style={{ padding: "clamp(2rem,4vw,4rem)", borderRight: "1px solid rgba(255,255,255,0.04)" }}>

              {/* tag + year */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-[7px] tracking-[0.3em] uppercase border px-3 py-[5px]"
                  style={{ fontFamily: "var(--font-mono)", borderColor: "rgba(255,122,0,0.3)", color: "rgba(255,122,0,0.7)" }}>
                  {p.tag}
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.15)" }}>
                  {p.year}
                </span>
              </div>

              {/* project name */}
              <h3 className="select-none leading-[0.85] mb-8"
                style={{
                  fontFamily: "var(--font-bebas)",
                  fontSize: "clamp(3.2rem,7vw,6rem)",
                  letterSpacing: "0.02em",
                  color: "#EEEEEE",
                  whiteSpace: "pre-line",
                }}>
                {p.name}
              </h3>

              {/* desc */}
              <p className="text-[13px] font-light leading-[1.85] mb-10"
                style={{ fontFamily: "var(--font-sans)", color: "#777777", maxWidth: "420px" }}>
                {p.desc}
              </p>

              {/* view button */}
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn cta-btn--sm self-start"
                aria-label={`View ${p.name.replace(/\n/g, " ")} live project`}>
                <span className="cta-label">View Live</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </a>

            </div>

            {/* RIGHT — number + stack */}
            <div className="flex flex-col justify-between lg:w-[300px] xl:w-[340px] flex-shrink-0 relative overflow-hidden"
              style={{ padding: "clamp(2rem,4vw,3.5rem)" }}>

              {/* big ghost number */}
              <div className="absolute bottom-0 right-0 pointer-events-none select-none leading-none">
                <span style={{
                  fontFamily:       "var(--font-bebas)",
                  fontSize:         "clamp(9rem,16vw,14rem)",
                  color:            "transparent",
                  WebkitTextStroke: "1px rgba(255,122,0,0.06)",
                  letterSpacing:    "0.04em",
                  lineHeight:       0.85,
                }}>
                  {p.num}
                </span>
              </div>

              {/* counter */}
              <div className="relative z-10 flex items-center gap-2 mb-10">
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.16em", color: "#FF7A00", opacity: 0.6 }}>
                  {p.num}
                </span>
                <span style={{ color: "rgba(255,122,0,0.2)", fontSize: "10px" }}>/</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.16em", color: "rgba(255,255,255,0.15)" }}>
                  {String(total).padStart(2, "0")}
                </span>
              </div>

              {/* stack */}
              <div className="relative z-10 flex flex-col gap-2 mt-auto pb-6">
                <span className="text-[7px] tracking-[0.32em] uppercase mb-3"
                  style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.4)" }}>
                  Tech Stack
                </span>
                {p.stack.map((t) => (
                  <div key={t} className="flex items-center gap-3">
                    <span className="w-[3px] h-[3px] rounded-full flex-shrink-0"
                      style={{ background: "rgba(255,122,0,0.35)" }} />
                    <span className="text-[11px]"
                      style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em", color: "#666666" }}>
                      {t}
                    </span>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>

        {/* NAVIGATION */}
        <div className="flex items-center justify-between mt-10">

          {/* dots */}
          <div className="flex items-center gap-[6px]">
            {PROJECTS.map((_, i) => (
              <button key={i} onClick={() => goTo(i)}
                className="transition-all duration-300"
                style={{
                  width:      i === current ? "28px" : "5px",
                  height:     "2px",
                  background: i === current ? "#FF7A00" : "rgba(255,122,0,0.2)",
                  border:     "none",
                  cursor:     "pointer",
                  padding:    0,
                }} />
            ))}
          </div>

          {/* arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="flex items-center justify-center transition-all duration-300"
              style={{
                width: "38px",
                height: "38px",
                border: "1px solid rgba(255,122,0,0.18)",
                color: "rgba(255,122,0,0.5)",
                background: "transparent",
                cursor: "pointer",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,122,0,0.55)";
                (e.currentTarget as HTMLElement).style.color = "#FF7A00";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,122,0,0.18)";
                (e.currentTarget as HTMLElement).style.color = "rgba(255,122,0,0.5)";
              }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px" }}>←</span>
            </button>
            <button
              onClick={next}
              className="flex items-center justify-center transition-all duration-300"
              style={{
                width: "38px",
                height: "38px",
                border: "1px solid rgba(255,122,0,0.18)",
                color: "rgba(255,122,0,0.5)",
                background: "transparent",
                cursor: "pointer",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,122,0,0.55)";
                (e.currentTarget as HTMLElement).style.color = "#FF7A00";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,122,0,0.18)";
                (e.currentTarget as HTMLElement).style.color = "rgba(255,122,0,0.5)";
              }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px" }}>→</span>
            </button>
          </div>

        </div>

      </div>

    </section>
  );
}
