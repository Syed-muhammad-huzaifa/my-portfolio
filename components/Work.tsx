"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    index: "01",
    title: "Agentic AI\nAutomation",
    tags: ["Python", "OpenAI Agent SDK", "Multi-Agent"],
    desc: "Designed an AI automation system that coordinates multiple tools and agents to complete structured tasks. Includes multi-agent orchestration, structured outputs, and production-grade logging.",
    year: "2025",
    type: "AI System",
  },
  {
    index: "02",
    title: "Full-Stack\nWeb Application",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Docker"],
    desc: "Built a complete web application with a responsive Next.js frontend and scalable FastAPI backend. Containerized with Docker, PostgreSQL database, production-ready API architecture.",
    year: "2025",
    type: "Web App",
  },
];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(".wk-label",
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: ".wk-label", start: "top 88%" } });

      gsap.fromTo(".wk-heading",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 1, ease: "expo.inOut",
          scrollTrigger: { trigger: ".wk-heading", start: "top 82%" } });

      gsap.fromTo(".wk-card",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.18, ease: "power3.out",
          scrollTrigger: { trigger: ".wk-grid", start: "top 80%" } });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work"
      className="relative bg-[#0A0A0A] overflow-hidden">

      {/* ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 60% 50% at -5% 50%, rgba(255,122,0,0.1) 0%, transparent 65%)",
        }} />
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 40% 35% at 105% 80%, rgba(255,122,0,0.05) 0%, transparent 70%)",
        }} />
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,122,0,0.07) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          opacity: 0.18,
        }} />
      </div>

      {/* TOP RULE */}
      <div className="h-px w-full" style={{
        background: "linear-gradient(90deg, transparent, #FF7A00 30%, rgba(255,122,0,0.15) 60%, transparent)",
      }} />

      <div className="container-main section-pad-unified flex flex-col gap-12">

        {/* HEADER */}
        <div className="flex flex-col gap-4">
          <div className="wk-label flex items-center gap-3">
            <div className="w-[4px] h-[4px] bg-[#FF7A00] opacity-60" />
            <span className="text-[8px] tracking-[0.35em] uppercase text-[#FF7A00] opacity-50"
              style={{ fontFamily: "var(--font-mono)" }}>
              Selected Work
            </span>
          </div>
          <div className="wk-heading overflow-hidden">
            <h2 className="leading-[0.88] text-[#ECECEC] select-none"
              style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 7vw, 6rem)", letterSpacing: "0.02em" }}>
              PROJECTS
            </h2>
          </div>
        </div>

        {/* CARDS GRID */}
        <div className="wk-grid flex flex-col gap-px bg-[#111]">
          {PROJECTS.map((p) => (
            <div key={p.index}
              className="wk-card group relative bg-[#0A0A0A] hover:bg-[#0D0D0D] transition-colors duration-500 overflow-hidden">

              {/* hover left accent */}
              <div className="absolute left-0 top-0 bottom-0 w-[2px] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500"
                style={{ background: "#FF7A00" }} />

              <div className="grid grid-cols-1 md:grid-cols-[100px_1fr_1fr] gap-6 md:gap-10 px-7 py-8 items-start">

                {/* INDEX + META */}
                <div className="flex md:flex-col gap-4 md:gap-3">
                  <span className="leading-none text-[#1A1A1A] group-hover:text-[#FF7A00] transition-colors duration-500"
                    style={{ fontFamily: "var(--font-bebas)", fontSize: "3.5rem", lineHeight: 1 }}>
                    {p.index}
                  </span>
                  <div className="flex flex-col gap-[6px] mt-auto">
                    <span className="text-[8px] tracking-[0.25em] uppercase text-[#222]"
                      style={{ fontFamily: "var(--font-mono)" }}>
                      {p.year}
                    </span>
                    <span className="text-[8px] tracking-[0.22em] uppercase"
                      style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.35)" }}>
                      {p.type}
                    </span>
                  </div>
                </div>

                {/* TITLE */}
                <div className="flex flex-col gap-4 justify-center">
                  <h3 className="leading-[0.9] text-[#ECECEC]"
                    style={{
                      fontFamily: "var(--font-bebas)",
                      fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                      letterSpacing: "0.03em",
                      whiteSpace: "pre-line",
                    }}>
                    {p.title}
                  </h3>
                  <div className="flex flex-wrap gap-[6px]">
                    {p.tags.map((tag) => (
                      <span key={tag}
                        className="text-[9px] tracking-[0.18em] uppercase px-3 py-[5px] border border-[#1A1A1A] text-[#333] group-hover:border-[rgba(255,122,0,0.2)] group-hover:text-[#555] transition-all duration-400"
                        style={{ fontFamily: "var(--font-mono)" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* DESC + ARROW */}
                <div className="flex flex-col justify-between gap-6">
                  <p className="text-[12.5px] font-light leading-[1.75] text-[#333] group-hover:text-[#4A4A4A] transition-colors duration-400"
                    style={{ fontFamily: "var(--font-sans)" }}>
                    {p.desc}
                  </p>
                  <div className="flex items-center gap-2 self-start">
                    <span className="text-[9px] tracking-[0.25em] uppercase text-[#1E1E1E] group-hover:text-[#FF7A00] transition-colors duration-300"
                      style={{ fontFamily: "var(--font-mono)" }}>
                      View Project
                    </span>
                    <span className="text-[#1E1E1E] group-hover:text-[#FF7A00] group-hover:translate-x-1 transition-all duration-300 text-sm">
                      →
                    </span>
                  </div>
                </div>

              </div>

              {/* bottom rule */}
              <div className="h-px mx-7" style={{
                background: "linear-gradient(90deg, rgba(255,122,0,0.08), transparent)",
              }} />
            </div>
          ))}
        </div>

      </div>

      {/* BOTTOM RULE */}
      <div className="h-px w-full" style={{
        background: "linear-gradient(90deg, transparent, rgba(255,122,0,0.08) 50%, transparent)",
      }} />

    </section>
  );
}
