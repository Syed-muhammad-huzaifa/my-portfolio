"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);


export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* ── scroll reveals ── */
      gsap.fromTo(".ab-ql",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.95, ease: "expo.inOut", stagger: 0.14,
          scrollTrigger: { trigger: ".ab-quote", start: "top 80%" } });

      gsap.fromTo(".ab-rule",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1.1, ease: "expo.inOut",
          scrollTrigger: { trigger: ".ab-rule", start: "top 90%" } });

      gsap.fromTo(".ab-bio",
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.75, ease: "power2.out",
          scrollTrigger: { trigger: ".ab-bio", start: "top 85%" } });

      gsap.fromTo(".ab-card-wrap",
        { opacity: 0, y: 30, rotateX: 8 },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: ".ab-card-wrap", start: "top 85%" } });


      /* ── scan line loop ── */
      gsap.fromTo(".ab-scan",
        { top: "-10%" },
        { top: "110%", duration: 2.8, ease: "none", repeat: -1, repeatDelay: 1.6 });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about"
      className="relative bg-[#0A0A0A] overflow-hidden">

      {/* ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 65% 55% at 105% 0%, rgba(255,122,0,0.13) 0%, transparent 60%)",
        }} />
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 45% 35% at -5% 45%, rgba(255,122,0,0.05) 0%, transparent 70%)",
        }} />
        <div className="absolute top-0 inset-x-0 h-56" style={{
          background: "linear-gradient(to bottom, rgba(10,10,10,0.7), transparent)",
        }} />
        <div className="absolute bottom-0 inset-x-0 h-56" style={{
          background: "linear-gradient(to top, rgba(10,10,10,0.85), transparent)",
        }} />
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle, rgba(255,122,0,0.09) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          opacity: 0.22,
        }} />
        <div className="absolute right-0 top-0 bottom-0 w-[2px]" style={{
          background: "linear-gradient(to bottom, transparent 0%, #FF7A00 15%, #FF7A00 85%, transparent 100%)",
          opacity: 0.25,
        }} />
      </div>

      {/* TOP SEPARATOR */}
      <div className="ab-rule h-px w-full" style={{
        background: "linear-gradient(90deg, transparent, #FF7A00 30%, rgba(255,122,0,0.2) 60%, transparent)",
      }} />

      <div className="container-main section-pad-unified flex flex-col gap-10">

        {/* STATEMENT */}
        <div className="ab-quote flex flex-col gap-0 leading-none mt-6">
          <div className="ab-ql overflow-hidden">
            <h2 className="leading-[0.85] text-[#ECECEC] select-none"
              style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 8vw, 7.5rem)", letterSpacing: "0.02em" }}>
              ENGINEER
            </h2>
          </div>
          <div className="ab-ql overflow-hidden">
            <h2 className="leading-[0.85] select-none"
              style={{
                fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem, 8vw, 7.5rem)", letterSpacing: "0.02em",
                color: "transparent", WebkitTextStroke: "clamp(1px, 0.13vw, 1.5px) #FF7A00",
              }}>
              BY DESIGN.
            </h2>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="ab-rule h-px" style={{
          background: "linear-gradient(90deg, #FF7A00, rgba(255,122,0,0.1) 50%, transparent 80%)",
        }} />

        {/* BIO + PHOTO */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-16 items-center relative">

          {/* LEFT — bio */}
          <p className="ab-bio text-[13.5px] font-light leading-[1.8] text-[#4A4A4A] max-w-xl"
            style={{ fontFamily: "var(--font-sans)" }}>
            Computer Science undergraduate with hands-on experience building
            full-stack applications and AI automation workflows. I focus on
            reliable backend systems, scalable APIs, and modern web
            interfaces — shipping real software that solves real problems.
            <br /><br />
            My interest sits at the intersection of backend engineering and
            AI-driven systems. I design multi-agent architectures, structured
            outputs, and production-grade automation pipelines — built to
            actually work, not just demo.
          </p>

          {/* RIGHT — photo */}
          <div className="ab-card-wrap flex items-end justify-center lg:justify-end">
            <div className="flex items-end gap-3 relative">

              {/* vertical label left of image */}
              <div className="hidden lg:flex flex-col items-center gap-4 pb-1 self-stretch justify-end">
                <span
                  className="text-[7.5px] tracking-[0.28em] uppercase whitespace-nowrap"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "rgba(255,122,0,0.3)",
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                  }}>
                  Full-Stack · AI Engineer
                </span>
                <div className="w-px flex-1 max-h-[80px]"
                  style={{ background: "linear-gradient(to top, rgba(255,122,0,0.3), transparent)" }} />
              </div>

              {/* image + frame */}
              <div className="relative flex flex-col">

                {/* corner brackets */}
                <div className="absolute -top-[1px] -left-[1px] w-[18px] h-[18px] border-t border-l border-[#FF7A00] z-10" style={{ opacity: 0.55 }} />
                <div className="absolute -top-[1px] -right-[1px] w-[18px] h-[18px] border-t border-r border-[#FF7A00] z-10" style={{ opacity: 0.55 }} />
                <div className="absolute -bottom-[1px] -left-[1px] w-[18px] h-[18px] border-b border-l border-[#FF7A00] z-10" style={{ opacity: 0.55 }} />
                <div className="absolute -bottom-[1px] -right-[1px] w-[18px] h-[18px] border-b border-r border-[#FF7A00] z-10" style={{ opacity: 0.55 }} />

                {/* scan line */}
                <div className="ab-scan absolute left-0 right-0 h-[1px] pointer-events-none z-20"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(255,122,0,0.4), transparent)" }} />

                {/* bottom floor glow */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[200px] h-[60px] pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse 100% 100% at 50% 100%, rgba(255,122,0,0.2) 0%, transparent 70%)",
                    filter: "blur(12px)",
                  }} />

                <Image
                  src="/image.png"
                  alt="Syed Muhammad Huzaifa"
                  width={260}
                  height={360}
                  className="relative z-10 block w-[220px] lg:w-[260px] object-cover object-top"
                  style={{ filter: "contrast(1.06) brightness(0.98)" }}
                  priority
                />
              </div>

              {/* right side — accent line */}
              <div className="hidden lg:flex flex-col justify-end pb-1 self-stretch">
                <div className="w-px h-[80px]"
                  style={{ background: "linear-gradient(to bottom, rgba(255,122,0,0.3), transparent)" }} />
              </div>

            </div>

          </div>
        </div>
        


      </div>

      {/* BOTTOM SEPARATOR */}
      <div className="ab-rule h-px w-full" style={{
        background: "linear-gradient(90deg, transparent, rgba(255,122,0,0.08) 50%, transparent)",
      }} />

    </section>
  );
}
