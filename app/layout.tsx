import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NextLoom — AI Automation & IT Consulting",
  description: site.description,
  openGraph: {
    title: "NextLoom — AI Automation & IT Consulting",
    description: "We weave AI into the way your business works: AI agents, workflow automation, ML and data solutions.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f0e0c" },
    { media: "(prefers-color-scheme: light)", color: "#ede8df" },
  ],
};

// Runs before paint:
// - marks JS as available (so .reveal content is only hidden when it can be revealed),
// - applies the saved theme, falling back to the system preference (key matches THEME_KEY in ThemeToggle.tsx),
// - plays the intro curtain once per session on the home page, never with reduced motion,
// - safety net: if no .reveal element got revealed within ~4s (script failed / stale cache), show all content.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');var t;try{t=localStorage.getItem('nextloom-theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.dataset.theme=t;setTimeout(function(){if(!document.querySelector('[data-revealed],.reveal.visible')&&document.querySelector('.reveal'))d.classList.add('reveal-failsafe')},3800);try{var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(location.pathname==='/'&&!rm&&!sessionStorage.getItem('nl-intro')){d.classList.add('intro');sessionStorage.setItem('nl-intro','1')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
