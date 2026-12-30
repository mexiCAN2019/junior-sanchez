import type { Metadata, Viewport } from "next";
import { Fraunces, JetBrains_Mono, Newsreader } from "next/font/google";
import { LiturgyProvider } from "@/components/LiturgyProvider";
import { Masthead } from "@/components/Masthead";
import { MiniTimer } from "@/components/MiniTimer";
import { RevealObserver } from "@/components/RevealObserver";
import { RoundTimerProvider } from "@/components/RoundTimerProvider";
import { SiteFrame } from "@/components/SiteFrame";
import { Footer } from "@/components/sections/Footer";
import { site } from "@/content/site";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
});

const body = Newsreader({
  variable: "--font-body",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Code, Court, Ring & Altar`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3ecdf" },
    { media: "(prefers-color-scheme: dark)", color: "#14120e" },
  ],
};

// Runs before first paint: restores a saved theme and flags that JS is available
// (scroll-reveal animations only hide content when they can also show it again).
const bootScript = `(function(){var r=document.documentElement;r.dataset.js="1";try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")r.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <div className="grain" aria-hidden="true" />
        <LiturgyProvider>
          <RoundTimerProvider>
            <SiteFrame>
              <Masthead />
              <main id="top">{children}</main>
              <Footer />
              <MiniTimer />
            </SiteFrame>
          </RoundTimerProvider>
          <RevealObserver />
        </LiturgyProvider>
      </body>
    </html>
  );
}
