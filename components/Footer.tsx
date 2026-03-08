"use client";

const LINKEDIN  = "https://www.linkedin.com/in/syed-muhammad-huzaifa-0ba721351/";
const GITHUB    = "https://github.com/Syed-muhammad-huzaifa";
const TWITTER   = "https://x.com/syeddhuzaifa";
const INSTAGRAM = "https://www.instagram.com/syed_muhammad_huzaifa4?igsh=aHFhN3MzaDBiMGZp";

const NAV = [
  { label: "About",    href: "#about"    },
  { label: "Skills",   href: "#skills"   },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact",  href: "#contact"  },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: GITHUB,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: LINKEDIN,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    href: TWITTER,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: INSTAGRAM,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#060606]">

      {/* top accent line */}
      <div className="h-px w-full"
        style={{ background: "linear-gradient(90deg, transparent, #FF7A00 25%, rgba(255,122,0,0.3) 60%, transparent)" }} />

      {/* top inner glow */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-40 select-none"
        style={{ background: "linear-gradient(to bottom, rgba(255,122,0,0.035), transparent)" }} />

      <div className="container-main relative z-10">

        {/* ── MAIN GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr] gap-y-12 gap-x-10 xl:gap-x-16"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", paddingTop: "72px", paddingBottom: "64px" }}>

          {/* COL 1 — Identity */}
          <div className="flex flex-col gap-7">

            {/* name */}
            <div className="flex flex-col gap-[6px]">
              <span className="select-none leading-none"
                style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2rem,4vw,2.8rem)", letterSpacing: "0.1em", color: "#EFEFEF" }}>
                SYED HUZAIFA
              </span>
              <div className="flex items-center gap-2">
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.26em", color: "#FF7A00", textTransform: "uppercase", opacity: 0.8 }}>
                  Full-Stack Developer
                </span>
                <span style={{ color: "rgba(255,122,0,0.3)", fontSize: "10px" }}>·</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.26em", color: "#FF7A00", textTransform: "uppercase", opacity: 0.8 }}>
                  AI Engineer
                </span>
              </div>
            </div>

            {/* desc */}
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "13px", color: "#7A7A7A", lineHeight: "1.85", maxWidth: "300px" }}>
              Building scalable web applications and AI-powered automation systems. Based in Karachi, Pakistan.
            </p>

            {/* social icons */}
            <div className="flex items-center gap-2">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  title={s.label}
                  className="group flex items-center justify-center w-9 h-9 border transition-all duration-300 hover:border-[rgba(255,122,0,0.55)] hover:bg-[rgba(255,122,0,0.07)]"
                  style={{ borderColor: "rgba(255,255,255,0.09)", color: "#565656", textDecoration: "none" }}>
                  <span className="transition-colors duration-300 group-hover:text-[#FF7A00]">
                    {s.icon}
                  </span>
                </a>
              ))}
            </div>

          </div>

          {/* COL 2 — Navigation */}
          <div className="flex flex-col gap-6">
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.32em", textTransform: "uppercase", color: "rgba(255,122,0,0.65)" }}>
              Navigation
            </span>
            <nav className="flex flex-col gap-4">
              {NAV.map((link) => (
                <a key={link.label} href={link.href}
                  className="group flex items-center gap-3 transition-all duration-300"
                  style={{ textDecoration: "none" }}>
                  <span className="w-3 h-px flex-shrink-0 transition-all duration-300 group-hover:w-5"
                    style={{ background: "rgba(255,122,0,0.35)" }} />
                  <span className="text-[12px] transition-colors duration-300 group-hover:text-[#DDDDDD]"
                    style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.16em", textTransform: "uppercase", color: "#7A7A7A" }}>
                    {link.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          {/* COL 3 — Contact */}
          <div className="flex flex-col gap-6">
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", letterSpacing: "0.32em", textTransform: "uppercase", color: "rgba(255,122,0,0.65)" }}>
              Get In Touch
            </span>
            <div className="flex flex-col gap-5">

              <div className="flex flex-col gap-1">
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "8px", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,122,0,0.4)" }}>
                  Email
                </span>
                <a href="mailto:syedmuhammaddhuzaifa@gmail.com"
                  className="group transition-colors duration-300 hover:text-[#FF7A00]"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "#888888", textDecoration: "none", letterSpacing: "0.02em", wordBreak: "break-all" }}>
                  syedmuhammaddhuzaifa@gmail.com
                </a>
              </div>

              <div className="flex flex-col gap-1">
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "8px", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,122,0,0.4)" }}>
                  Location
                </span>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "13px", color: "#888888", letterSpacing: "0.02em" }}>
                  Karachi, Pakistan
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "8px", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,122,0,0.4)" }}>
                  Status
                </span>
                <div className="flex items-center gap-2">
                  <span className="w-[5px] h-[5px] rounded-full bg-[#FF7A00] animate-pulse flex-shrink-0" />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", color: "#888888", letterSpacing: "0.12em" }}>
                    Available for work
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* ── BOTTOM STRIP ── */}
        <div className="flex items-center justify-center" style={{ padding: "40px 0 48px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#565656" }}>
            © 2025 Syed Muhammad Huzaifa. All rights reserved.
          </span>
        </div>

      </div>

      {/* bottom glow line */}
      <div className="h-px w-full mb-6"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,122,0,0.1) 50%, transparent)" }} />

    </footer>
  );
}
