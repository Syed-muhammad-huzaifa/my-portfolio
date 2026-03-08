"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

const NAME = "SYED HUZAIFA";

/* deterministic start positions for each char */
const CHAR_DATA = [
  { a: 0.52, d: 280, rx:  35, ry: -40 },
  { a: 1.10, d: 340, rx: -28, ry:  55 },
  { a: 1.85, d: 210, rx:  52, ry: -32 },
  { a: 2.60, d: 390, rx: -42, ry:  62 },
  { a: 3.30, d: 250, rx:  30, ry: -50 },
  { a: 0.20, d: 300, rx: -55, ry:  35 }, // space — skipped
  { a: 4.00, d: 290, rx:  45, ry: -65 },
  { a: 4.70, d: 360, rx: -32, ry:  40 },
  { a: 5.40, d: 230, rx:  60, ry: -28 },
  { a: 0.95, d: 320, rx: -22, ry:  58 },
  { a: 2.10, d: 275, rx:  42, ry: -46 },
  { a: 3.90, d: 350, rx: -50, ry:  32 },
  { a: 5.00, d: 200, rx:  38, ry: -62 },
];

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  left:  `${4 + i * 4.3}%`,
  top:   `${10 + ((i * 37) % 75)}%`,
  dur:   1.8 + (i % 5) * 0.4,
  delay: (i % 7) * 0.3,
  size:  i % 3 === 0 ? 2 : 1.5,
  op:    0.15 + (i % 4) * 0.08,
}));

export default function Intro() {
  const [visible]   = useState(true);
  const [show, setShow] = useState(true);
  const overlayRef   = useRef<HTMLDivElement>(null);
  const exitCalledRef = useRef(false);

  const exit = useCallback(() => {
    if (exitCalledRef.current || !overlayRef.current) return;
    exitCalledRef.current = true;
    document.body.style.overflow = "";
    gsap.to(overlayRef.current, {
      yPercent: -100,
      duration:  0.9,
      ease:      "power4.inOut",
      onComplete: () => setShow(false),
    });
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const el = overlayRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {

      /* — initial states — */
      gsap.set(".i-char",      { opacity: 0 });
      gsap.set(".i-scanner",   { top: "-3px", opacity: 0 });
      gsap.set(".i-speed",     { scaleX: 0, transformOrigin: "left" });
      gsap.set(".i-rule-t",    { scaleX: 0, transformOrigin: "center" });
      gsap.set(".i-rule-b",    { scaleX: 0, transformOrigin: "center" });
      gsap.set(".i-glow",      { opacity: 0 });
      gsap.set(".i-corner",    { opacity: 0 });
      gsap.set(".i-vline",     { scaleY: 0, transformOrigin: "top" });
      gsap.set(".i-particle",  { opacity: 0 });
      gsap.set(".i-grid",      { opacity: 0 });
      gsap.set(".i-horizon",   { opacity: 0, scaleX: 0, transformOrigin: "center" });
      gsap.set(".i-sub",       { opacity: 0, y: 20 });
      gsap.set(".i-role",      { opacity: 0, y: 20 });
      gsap.set(".i-loc",       { opacity: 0, y: 20 });
      gsap.set(".i-btn",       { opacity: 0, y: 20 });
      gsap.set(".i-prog-fill", { width: "0%" });

      /* — letter burst from 3D — */
      let ci = 0;
      NAME.split("").forEach((ch, i) => {
        if (ch === " ") return;
        const cd = CHAR_DATA[ci] ?? CHAR_DATA[0];
        ci++;
        gsap.fromTo(`.i-char-${i}`,
          {
            x: Math.cos(cd.a) * cd.d,
            y: Math.sin(cd.a) * cd.d * 0.5,
            z: -(260 + (i % 4) * 90),
            rotationX: cd.rx, rotationY: cd.ry,
            opacity: 0, scale: 0.2,
          },
          {
            x: 0, y: 0, z: 0,
            rotationX: 0, rotationY: 0,
            opacity: 1, scale: 1,
            duration: 1.05,
            delay:    0.5 + i * 0.042,
            ease:     "power3.out",
          },
        );
      });

      const tl = gsap.timeline();

      tl
        /* progress bar */
        .to(".i-prog-fill",  { width: "100%", duration: 6.2, ease: "none" }, 0)

        /* scanner */
        .to(".i-scanner",    { opacity: 1, duration: 0.12 }, 0)
        .to(".i-scanner",    { top: "103%", duration: 0.6, ease: "power2.inOut" }, 0.06)
        .to(".i-scanner",    { opacity: 0, duration: 0.15 }, 0.6)

        /* grid + horizon rises */
        .to(".i-grid",       { opacity: 1, duration: 0.8, ease: "power2.out" }, 0.3)
        .to(".i-horizon",    { opacity: 1, scaleX: 1, duration: 0.7, ease: "expo.out" }, 0.5)

        /* side vertical lines */
        .to(".i-vline",      { scaleY: 1, duration: 0.9, stagger: 0.12, ease: "expo.out" }, 0.4)

        /* particles drift in */
        .to(".i-particle",   { opacity: 1, duration: 0.6, stagger: 0.04 }, 0.6)

        /* speed lines */
        .to(".i-speed",      { scaleX: 1, duration: 0.26, stagger: 0.05, ease: "power2.out" }, 0.4)
        .to(".i-speed",      { scaleX: 0, transformOrigin: "right", duration: 0.2, stagger: 0.04, ease: "power2.in" }, 0.95)

        /* orange glow after assembly */
        .to(".i-glow",       { opacity: 1, duration: 0.6 }, 1.35)

        /* glitch burst */
        .to(".i-name-wrap",  { x:  6, duration: 0.04 }, 1.5)
        .to(".i-name-wrap",  { x: -5, duration: 0.04 }, 1.54)
        .to(".i-name-wrap",  { x:  7, duration: 0.04 }, 1.58)
        .to(".i-name-wrap",  { x:  0, duration: 0.05 }, 1.62)

        /* rules */
        .to(".i-rule-t",     { scaleX: 1, duration: 0.7, ease: "expo.inOut" }, 1.6)
        .to(".i-rule-b",     { scaleX: 1, duration: 0.7, ease: "expo.inOut" }, 1.74)

        /* corners + chrome */
        .to(".i-corner",     { opacity: 1, duration: 0.5 }, 1.8)

        /* text */
        .to(".i-sub",        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 1.95)
        .to(".i-role",       { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 2.18)
        .to(".i-loc",        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 2.4)
        .to(".i-btn",        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 2.7)

        /* auto exit */
        .call(() => { gsap.delayedCall(2.8, exit); }, [], 3.2);

    }, overlayRef);

    return () => { ctx.revert(); document.body.style.overflow = ""; };
  }, [exit]);

  if (!show || !visible) return null;

  return (
    <div ref={overlayRef} style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "#000", display: "flex",
      alignItems: "center", justifyContent: "center",
      overflow: "hidden",
    }}>

      {/* GRAIN */}
      <div style={{
        position: "absolute", inset: "-50%", width: "200%", height: "200%",
        opacity: 0.045,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='f'%3E%3CfeTurbulence baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23f)'/%3E%3C/svg%3E")`,
        backgroundSize: "180px 180px", animation: "i-grain 0.4s steps(1) infinite", pointerEvents: "none",
      }} />

      {/* SCANLINES */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1,
        backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.18) 2px,rgba(0,0,0,0.18) 4px)",
      }} />

      {/* ── 3D PERSPECTIVE GRID ── */}
      <div className="i-grid" style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: "52%", overflow: "hidden",
        perspective: "320px", perspectiveOrigin: "50% 0%",
      }}>
        <div style={{
          position: "absolute", inset: "-20% -50% 0",
          transform: "rotateX(72deg)",
          transformOrigin: "top center",
          backgroundImage: `
            repeating-linear-gradient(0deg, rgba(255,122,0,0.1) 0px, rgba(255,122,0,0.1) 1px, transparent 1px, transparent 56px),
            repeating-linear-gradient(90deg, rgba(255,122,0,0.1) 0px, rgba(255,122,0,0.1) 1px, transparent 1px, transparent 56px)
          `,
          backgroundSize: "56px 56px",
          animation: "i-grid-scroll 1.8s linear infinite",
        }} />
        {/* grid vignette */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to bottom, #000 0%, transparent 30%, transparent 70%, #000 100%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right, #000 0%, transparent 15%, transparent 85%, #000 100%)",
          pointerEvents: "none",
        }} />
      </div>

      {/* HORIZON LINE */}
      <div className="i-horizon" style={{
        position: "absolute", top: "48%", left: "5%", right: "5%",
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(255,122,0,0.6) 20%, #FF7A00 50%, rgba(255,122,0,0.6) 80%, transparent)",
        boxShadow: "0 0 20px 2px rgba(255,122,0,0.3), 0 0 60px 4px rgba(255,122,0,0.1)",
        zIndex: 2,
      }} />

      {/* SCANNER LINE */}
      <div className="i-scanner" style={{
        position: "absolute", left: 0, right: 0, height: "2px",
        background: "linear-gradient(90deg,transparent,rgba(255,122,0,0.9) 30%,#FF7A00 50%,rgba(255,122,0,0.9) 70%,transparent)",
        boxShadow: "0 0 20px 6px rgba(255,122,0,0.5)",
        zIndex: 10, pointerEvents: "none",
      }} />

      {/* SPEED LINES */}
      {[11, 24, 36, 50, 62, 74, 86].map((top, i) => (
        <div key={i} className="i-speed" style={{
          position: "absolute", left: 0, right: 0, top: `${top}%`,
          height: i % 2 === 0 ? "1px" : "0.5px",
          background: `linear-gradient(90deg,transparent,rgba(255,122,0,${0.1 + i * 0.025}) 35%,rgba(255,122,0,${0.22 + i * 0.04}) 55%,transparent)`,
          zIndex: 2, pointerEvents: "none",
        }} />
      ))}

      {/* VERTICAL ACCENT LINES */}
      {[
        { left: "8%",  height: "60%", top: "20%" },
        { right: "8%", height: "60%", top: "20%" },
        { left: "4%",  height: "30%", top: "35%" },
        { right: "4%", height: "30%", top: "35%" },
      ].map((s, i) => (
        <div key={i} className="i-vline" style={{
          position: "absolute", width: "1px",
          background: `linear-gradient(to bottom,transparent,rgba(255,122,0,${i < 2 ? 0.18 : 0.08}),transparent)`,
          ...s,
        }} />
      ))}

      {/* ATMOSPHERE GLOWS */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 60% 50% at 50% 45%, rgba(255,122,0,0.09) 0%, transparent 65%)",
      }} />
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 40% 30% at 50% 48%, rgba(255,122,0,0.06) 0%, transparent 60%)",
      }} />

      {/* PARTICLES */}
      {PARTICLES.map((p, i) => (
        <div key={i} className="i-particle" style={{
          position: "absolute",
          width: `${p.size}px`, height: `${p.size}px`,
          borderRadius: "50%",
          background: "#FF7A00",
          left: p.left, top: p.top,
          opacity: p.op,
          animation: `i-float ${p.dur}s ${p.delay}s ease-in-out infinite alternate`,
          zIndex: 2, pointerEvents: "none",
        }} />
      ))}

      {/* CORNER BRACKETS */}
      {[
        { top: "22px",   left:  "22px",  borderTop:    "1px solid rgba(255,122,0,0.45)", borderLeft:   "1px solid rgba(255,122,0,0.45)" },
        { top: "22px",   right: "22px",  borderTop:    "1px solid rgba(255,122,0,0.45)", borderRight:  "1px solid rgba(255,122,0,0.45)" },
        { bottom:"22px", left:  "22px",  borderBottom: "1px solid rgba(255,122,0,0.45)", borderLeft:   "1px solid rgba(255,122,0,0.45)" },
        { bottom:"22px", right: "22px",  borderBottom: "1px solid rgba(255,122,0,0.45)", borderRight:  "1px solid rgba(255,122,0,0.45)" },
      ].map((s, i) => (
        <div key={i} className="i-corner" style={{ position: "absolute", width: "20px", height: "20px", ...s }} />
      ))}

      {/* CHROME TL */}
      <div className="i-corner" style={{ position: "absolute", top: "28px", left: "52px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
          <div style={{ width: "4px", height: "4px", background: "#FF7A00", opacity: 0.8 }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.48rem", letterSpacing: "0.28em", color: "rgba(255,122,0,0.5)", textTransform: "uppercase" }}>
            Portfolio · 2025
          </span>
        </div>
      </div>

      {/* CHROME TR */}
      <div className="i-corner" style={{ position: "absolute", top: "28px", right: "52px", textAlign: "right" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.48rem", letterSpacing: "0.28em", color: "rgba(255,122,0,0.5)", textTransform: "uppercase" }}>
          Karachi, Pakistan
        </span>
      </div>

      {/* CHROME BL */}
      <div className="i-corner" style={{ position: "absolute", bottom: "32px", left: "52px" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.42rem", letterSpacing: "0.24em", color: "rgba(255,122,0,0.2)", textTransform: "uppercase" }}>
          Syed Muhammad Huzaifa
        </span>
      </div>

      {/* ══ MAIN CONTENT ══ */}
      <div style={{
        perspective: "1100px", perspectiveOrigin: "50% 50%",
        width: "100%", display: "flex", justifyContent: "center", zIndex: 5,
      }}>
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "center",
          textAlign: "center", padding: "0 24px", maxWidth: "1040px", width: "100%",
        }}>

          {/* subtitle */}
          <div className="i-sub" style={{
            fontFamily: "var(--font-mono)", fontSize: "clamp(0.42rem,1vw,0.58rem)",
            letterSpacing: "0.44em", color: "rgba(255,122,0,0.45)",
            textTransform: "uppercase", marginBottom: "20px",
          }}>
            Full-Stack Developer &nbsp;·&nbsp; AI Automation Engineer
          </div>

          {/* top rule */}
          <div className="i-rule-t" style={{
            width: "clamp(220px,72vw,880px)", height: "1.5px", flexShrink: 0,
            background: "linear-gradient(90deg,transparent,rgba(255,122,0,0.4) 15%,#FF7A00 50%,rgba(255,122,0,0.4) 85%,transparent)",
            boxShadow: "0 0 12px rgba(255,122,0,0.25)", marginBottom: "14px",
          }} />

          {/* NAME with 3D chars */}
          <div className="i-name-wrap" style={{ position: "relative" }}>
            <div style={{
              fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem,14vw,13rem)",
              letterSpacing: "0.1em", color: "#F0F0F0", lineHeight: 0.88,
              userSelect: "none", display: "flex", transformStyle: "preserve-3d",
            }}>
              {NAME.split("").map((ch, i) => (
                <span
                  key={i}
                  className={`i-char i-char-${i}`}
                  style={{
                    display: "inline-block", transformStyle: "preserve-3d",
                    width: ch === " " ? "0.28em" : undefined,
                  }}>
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </div>

            {/* glow overlay */}
            <div className="i-glow" style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              textShadow: "0 0 30px rgba(255,122,0,0.5), 0 0 80px rgba(255,122,0,0.2), 0 0 120px rgba(255,122,0,0.1)",
              fontFamily: "var(--font-bebas)", fontSize: "clamp(3rem,14vw,13rem)",
              letterSpacing: "0.1em", lineHeight: 0.88, color: "#F0F0F0",
              userSelect: "none", display: "flex",
            }}>
              {NAME.split("").map((ch, i) => (
                <span key={i} style={{ display: "inline-block", width: ch === " " ? "0.28em" : undefined }}>
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </div>
          </div>

          {/* bottom rule */}
          <div className="i-rule-b" style={{
            width: "clamp(220px,72vw,880px)", height: "1.5px", flexShrink: 0,
            background: "linear-gradient(90deg,transparent,rgba(255,122,0,0.4) 15%,#FF7A00 50%,rgba(255,122,0,0.4) 85%,transparent)",
            boxShadow: "0 0 12px rgba(255,122,0,0.25)", marginTop: "14px", marginBottom: "26px",
          }} />

          {/* role */}
          <div className="i-role" style={{
            fontFamily: "var(--font-bebas)", fontSize: "clamp(0.9rem,2.8vw,2.1rem)",
            letterSpacing: "0.22em", color: "transparent",
            WebkitTextStroke: "1px rgba(255,122,0,0.4)",
            userSelect: "none", marginBottom: "18px",
          }}>
            Building AI Systems &nbsp;&amp;&nbsp; Web Applications
          </div>

          {/* location */}
          <div className="i-loc" style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "32px" }}>
            <div style={{ width: "32px", height: "1px", background: "linear-gradient(90deg,transparent,rgba(255,122,0,0.4))" }} />
            <span style={{
              fontFamily: "var(--font-mono)", fontSize: "clamp(0.42rem,0.9vw,0.55rem)",
              letterSpacing: "0.32em", color: "rgba(255,122,0,0.32)", textTransform: "uppercase",
            }}>
              Karachi, Pakistan
            </span>
            <div style={{ width: "32px", height: "1px", background: "linear-gradient(90deg,rgba(255,122,0,0.4),transparent)" }} />
          </div>

          {/* button */}
          <button
            className="i-btn cta-btn"
            onClick={exit}
            style={{
              fontSize: "clamp(0.5rem,1vw,0.62rem)",
              letterSpacing: "0.3em",
              padding: "14px 34px",
              cursor: "pointer",
            }}
          >
            <span className="cta-label">Enter Portfolio</span>
            <span className="cta-arrow">→</span>
          </button>

        </div>
      </div>

      {/* PROGRESS BAR */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1.5px", background: "rgba(255,122,0,0.08)" }}>
        <div className="i-prog-fill" style={{
          height: "100%",
          background: "linear-gradient(90deg,transparent,rgba(255,122,0,0.5) 40%,#FF7A00)",
          width: "0%",
        }} />
      </div>

      <style>{`
        @keyframes i-grain {
          0%,100%{transform:translate(0,0)}11%{transform:translate(-1%,-2%)}
          22%{transform:translate(2%,1%)}33%{transform:translate(-2%,2%)}
          44%{transform:translate(1%,-1%)}55%{transform:translate(-1%,2%)}
          66%{transform:translate(2%,-1%)}77%{transform:translate(-1%,-2%)}
          88%{transform:translate(1%,1%)}
        }
        @keyframes i-grid-scroll {
          0%   { background-position: 0 0; }
          100% { background-position: 0 56px; }
        }
        @keyframes i-float {
          0%   { transform: translateY(0px); }
          100% { transform: translateY(-10px); }
        }
      `}</style>

    </div>
  );
}
