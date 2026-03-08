"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "syedmuhammaddhuzaifa@gmail.com";

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/Syed-muhammad-huzaifa",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/syed-muhammad-huzaifa-0ba721351/",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: "https://x.com/syeddhuzaifa",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/syed_muhammad_huzaifa4?igsh=aHFhN3MzaDBiMGZp",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.fromTo(".ct-hl",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "expo.inOut",
          scrollTrigger: { trigger: ".ct-header", start: "top 86%" } });

      gsap.fromTo(".ct-toprule",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1.0, ease: "expo.inOut",
          scrollTrigger: { trigger: ".ct-header", start: "top 86%" } });

      gsap.fromTo(".ct-left-item",
        { opacity: 0, x: -24 },
        { opacity: 1, x: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: ".ct-body", start: "top 82%" } });

      gsap.fromTo(".ct-field",
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.09, ease: "power3.out",
          scrollTrigger: { trigger: ".ct-form", start: "top 84%" } });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const borderColor = (name: string) =>
    focused === name ? "#FF7A00" : "rgba(255,255,255,0.18)";

  const labelColor = (name: string) =>
    focused === name ? "rgba(255,122,0,0.95)" : "rgba(255,255,255,0.58)";

  return (
    <section ref={sectionRef} id="contact"
      className="relative bg-[#0A0A0A] overflow-hidden">

      {/* ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0 select-none">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 5% 70%, rgba(255,122,0,0.07) 0%, transparent 58%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 50% at 95% 10%, rgba(255,122,0,0.06) 0%, transparent 60%)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,122,0,0.07) 1px, transparent 1px)", backgroundSize: "48px 48px", opacity: 0.13 }} />
      </div>

      {/* TOP RULE */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg,transparent,#FF7A00 30%,rgba(255,122,0,0.15) 60%,transparent)" }} />

      <div className="container-main section-pad-unified">

        {/* HEADER */}
        <div className="ct-header flex flex-col gap-5 mb-14">
          <div className="flex items-center gap-3">
            <div className="w-[4px] h-[4px] rounded-full bg-[#FF7A00] opacity-70" />
            <span className="text-[8px] tracking-[0.38em] uppercase"
              style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.6)" }}>
              Let&apos;s Collaborate
            </span>
          </div>

          <div className="ct-hl overflow-hidden flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col leading-none">
              <h2 className="leading-[0.85] text-[#ECECEC] select-none"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3.5rem,8vw,7rem)", letterSpacing: "0.02em" }}>
                GET IN
              </h2>
              <h2 className="leading-[0.85] select-none"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(3.5rem,8vw,7rem)", letterSpacing: "0.02em", color: "transparent", WebkitTextStroke: "clamp(1px,0.13vw,1.5px) #FF7A00" }}>
                TOUCH
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-2 border border-[rgba(255,122,0,0.3)] px-4 py-2 mb-2">
              <span className="w-[6px] h-[6px] rounded-full bg-[#FF7A00] animate-pulse" />
              <span className="text-[8px] tracking-[0.24em] uppercase text-[#FF7A00]"
                style={{ fontFamily: "var(--font-mono)" }}>
                Available for Work
              </span>
            </div>
          </div>

          <div className="ct-toprule h-px" style={{ background: "linear-gradient(90deg,#FF7A00,rgba(255,122,0,0.08) 40%,transparent 70%)" }} />
        </div>

        {/* BODY */}
        <div className="ct-body flex flex-col lg:flex-row gap-10 xl:gap-14">

          {/* LEFT INFO */}
          <div className="flex flex-col gap-8 lg:w-[38%] xl:w-[34%] flex-shrink-0">

            <div className="ct-left-item">
              <p className="text-[14px] leading-[1.85] font-light"
                style={{ fontFamily: "var(--font-sans)", color: "#A0A0A0", maxWidth: "380px" }}>
                Have a project in mind? Need a full-stack application, AI automation system, or scalable backend?
              </p>
              <p className="text-[14px] leading-[1.85] font-light mt-3"
                style={{ fontFamily: "var(--font-sans)", color: "#A0A0A0", maxWidth: "380px" }}>
                Let&apos;s build something remarkable together.
              </p>
            </div>

            {/* email */}
            <div className="ct-left-item flex flex-col gap-2">
              <span className="text-[7px] tracking-[0.32em] uppercase"
                style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.5)" }}>
                Email
              </span>
              <a href={`mailto:${EMAIL}`}
                className="group flex items-center gap-2 transition-all duration-300"
                style={{ textDecoration: "none" }}>
                <span className="text-[12.5px] transition-colors duration-300 group-hover:text-[#FF7A00] break-all"
                  style={{ fontFamily: "var(--font-mono)", color: "#D0D0D0", letterSpacing: "0.02em" }}>
                  {EMAIL}
                </span>
                <span className="flex-shrink-0 text-[10px] transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  style={{ color: "rgba(255,122,0,0.7)" }}>↗</span>
              </a>
            </div>

            {/* location */}
            <div className="ct-left-item flex flex-col gap-2">
              <span className="text-[7px] tracking-[0.32em] uppercase"
                style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.5)" }}>
                Location
              </span>
              <span className="text-[13.5px] font-light"
                style={{ fontFamily: "var(--font-sans)", color: "#C8C8C8", letterSpacing: "0.02em" }}>
                Karachi, Pakistan
              </span>
            </div>

            {/* socials */}
            <div className="ct-left-item flex flex-col gap-4">
              <span className="text-[7px] tracking-[0.32em] uppercase"
                style={{ fontFamily: "var(--font-mono)", color: "rgba(255,122,0,0.5)" }}>
                Find Me On
              </span>
              <div className="flex items-center gap-3 flex-wrap">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    title={s.label}
                    className="group flex items-center justify-center w-10 h-10 border transition-all duration-300 hover:border-[rgba(255,122,0,0.55)] hover:bg-[rgba(255,122,0,0.07)]"
                    style={{ borderColor: "rgba(255,255,255,0.14)", color: "#898989", textDecoration: "none" }}>
                    <span className="transition-colors duration-300 group-hover:text-[#FF7A00]">
                      {s.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* mobile available badge */}
            <div className="ct-left-item flex sm:hidden items-center gap-2 border border-[rgba(255,122,0,0.3)] px-4 py-2 self-start">
              <span className="w-[5px] h-[5px] rounded-full bg-[#FF7A00] animate-pulse" />
              <span className="text-[7.5px] tracking-[0.24em] uppercase text-[#FF7A00]"
                style={{ fontFamily: "var(--font-mono)" }}>
                Available for Work
              </span>
            </div>

          </div>

          {/* RIGHT FORM */}
          <div
            className="ct-form relative flex-1 border border-[#1B1B1B] bg-[rgba(11,11,11,0.74)]"
            style={{ padding: "clamp(1.6rem, 3.4vw, 2.7rem)" }}
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(145deg, rgba(255,122,0,0.03), transparent 45%)" }}
            />

            <div className="relative">
              {/* name + email row */}
              <div className="grid grid-cols-1 gap-x-10 gap-y-1 sm:grid-cols-2">
                <div
                  className="ct-field flex flex-col gap-[11px] px-1 pt-2 pb-5 mb-9"
                  style={{ borderBottom: `1px solid ${borderColor("name")}`, transition: "border-color 0.25s" }}
                >
                  <label
                    className="text-[8px] tracking-[0.28em] uppercase"
                    style={{ fontFamily: "var(--font-mono)", color: labelColor("name"), transition: "color 0.25s" }}
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    className="ct-input"
                    placeholder="John Doe"
                    value={form.name}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    style={{
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      color: "#F0F0F0",
                      fontSize: "clamp(14px, 2.1vw, 15px)",
                      letterSpacing: "0.02em",
                      padding: "4px 0 2px",
                      fontFamily: "var(--font-sans)",
                      width: "100%",
                      lineHeight: 1.5,
                    }}
                  />
                </div>

                <div
                  className="ct-field flex flex-col gap-[11px] px-1 pt-2 pb-5 mb-9"
                  style={{ borderBottom: `1px solid ${borderColor("email")}`, transition: "border-color 0.25s" }}
                >
                  <label
                    className="text-[8px] tracking-[0.28em] uppercase"
                    style={{ fontFamily: "var(--font-mono)", color: labelColor("email"), transition: "color 0.25s" }}
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="ct-input"
                    placeholder="john@example.com"
                    value={form.email}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    style={{
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      color: "#F0F0F0",
                      fontSize: "clamp(14px, 2.1vw, 15px)",
                      letterSpacing: "0.02em",
                      padding: "4px 0 2px",
                      fontFamily: "var(--font-sans)",
                      width: "100%",
                      lineHeight: 1.5,
                    }}
                  />
                </div>
              </div>

              <div
                className="ct-field flex flex-col gap-[11px] px-1 pt-2 pb-5 mb-9"
                style={{ borderBottom: `1px solid ${borderColor("subject")}`, transition: "border-color 0.25s" }}
              >
                <label
                  className="text-[8px] tracking-[0.28em] uppercase"
                  style={{ fontFamily: "var(--font-mono)", color: labelColor("subject"), transition: "color 0.25s" }}
                >
                  Subject *
                </label>
                <input
                  type="text"
                  className="ct-input"
                  placeholder="Project inquiry / collaboration / hire"
                  value={form.subject}
                  onFocus={() => setFocused("subject")}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  style={{
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "#F0F0F0",
                    fontSize: "clamp(14px, 2.1vw, 15px)",
                    letterSpacing: "0.02em",
                    padding: "4px 0 2px",
                    fontFamily: "var(--font-sans)",
                    width: "100%",
                    lineHeight: 1.5,
                  }}
                />
              </div>

              <div
                className="ct-field flex flex-col gap-[11px] px-1 pt-2 pb-5 mb-10"
                style={{ borderBottom: `1px solid ${borderColor("message")}`, transition: "border-color 0.25s" }}
              >
                <label
                  className="text-[8px] tracking-[0.28em] uppercase"
                  style={{ fontFamily: "var(--font-mono)", color: labelColor("message"), transition: "color 0.25s" }}
                >
                  Message *
                </label>
                <textarea
                  rows={5}
                  className="ct-input ct-textarea"
                  placeholder="Tell me about your project, timeline, and goals..."
                  value={form.message}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  style={{
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "#F0F0F0",
                    fontSize: "clamp(14px, 2.1vw, 15px)",
                    letterSpacing: "0.02em",
                    padding: "4px 0 2px",
                    fontFamily: "var(--font-sans)",
                    width: "100%",
                    resize: "none",
                    lineHeight: "1.8",
                  }}
                />
              </div>

              <div className="ct-field flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border-t border-[rgba(255,255,255,0.08)] pt-6">
                <span
                  className="text-[7px] tracking-[0.2em] uppercase"
                  style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.38)" }}
                >
                  * All fields are required
                </span>
                <button type="button" className="cta-btn cta-btn--sm" style={{ cursor: "pointer" }}>
                  <span className="cta-label">Send Message</span>
                  <span className="cta-arrow">↗</span>
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="h-px w-full" style={{ background: "linear-gradient(90deg,transparent,rgba(255,122,0,0.1) 50%,transparent)" }} />
    </section>
  );
}
