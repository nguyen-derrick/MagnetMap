import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ThemeToggle } from "@/components/theme-toggle";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MagnetMap — Derrick's fridge",
  description:
    "A fridge covered in souvenir magnets, one per city Derrick has been to, each with the restaurant you should eat at when you go.",
};

const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${instrument.variable} ${GeistMono.variable}`}
    >
      <body className="min-h-dvh font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />

        {/* Masthead. Not a nav bar — it sits on the wall, no chrome. */}
        <header className="mx-auto flex w-full max-w-[1480px] items-start justify-between gap-4 px-5 pt-7 md:px-9">
          <div>
            <a
              href="/"
              className="display block text-[26px] leading-none text-ink md:text-[30px]"
            >
              magnet<span className="text-accent">map</span>
            </a>
            <p className="mt-2 max-w-sm text-[13px] leading-snug text-ink-dim">
              Derrick Nguyen&apos;s fridge. One souvenir magnet per city he&apos;s
              been to, and the one place you should eat when you go.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <main className="mx-auto w-full max-w-[1480px] px-5 pb-24 pt-6 md:px-9">
          {children}
        </main>

        <footer className="mx-auto w-full max-w-[1480px] px-5 pb-10 md:px-9">
          <div className="rule flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-5 text-[12px] text-ink-faint">
            <span>
              Magnet artwork drawn for this site. Restaurant notes are seed data
              and still being replaced with the real ones.
            </span>
            <span className="fig">© {new Date().getFullYear()}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
