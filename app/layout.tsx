import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import Navbar          from "@/components/Navbar";
import CinematicCursor from "@/components/CinematicCursor";

/* ── Display / Logo font ── */
const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/* ── Primary UI font — clean, premium, geometric ── */
const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

/* ── Mono — labels, numbers ── */
const dmMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syed Muhammad Huzaifa — Full-Stack Developer & AI Automation Engineer",
  description:
    "Portfolio of Syed Muhammad Huzaifa. Building scalable web applications, backend systems, and AI-driven automation workflows.",
  keywords: [
    "Full-Stack Developer",
    "AI Automation Engineer",
    "Next.js",
    "FastAPI",
    "OpenAI Agent SDK",
    "Karachi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="grain">
      <body
        className={`${bebasNeue.variable} ${dmSans.variable} ${dmMono.variable} antialiased site-bg`}
      >
        <div aria-hidden className="site-bg-overlay" />
        <div aria-hidden className="site-scanlines" />
        <div className="site-content">
          <CinematicCursor />
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
