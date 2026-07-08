import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "MagnetMap",
  description:
    "Every city with a fridge magnet on the fridge, plus the restaurant you should eat at in each one.",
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
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="min-h-dvh antialiased">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <header className="sticky top-0 z-40 border-b border-edge bg-surface/90 backdrop-blur">
          <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 md:px-6">
            <div className="flex items-center gap-2">
              <span className="flex flex-col">
                <span className="font-mono text-sm font-semibold leading-tight tracking-tight text-ink">
                  magnet<span className="text-accent">map</span>
                </span>
                <span className="text-[10px] leading-tight text-ink-faint">
                  by Derrick Nguyen
                </span>
              </span>
              <span className="hidden text-xs text-ink-faint sm:inline">
                the fridge, but clickable
              </span>
            </div>
            <ThemeToggle />
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl px-4 pb-20 pt-6 md:px-6">
          {children}
        </main>
        <footer className="border-t border-edge">
          <div className="mx-auto w-full max-w-5xl px-4 py-5 text-xs text-ink-faint md:px-6">
            One magnet per city, one restaurant you shouldn&apos;t skip.
            Currently running on placeholder seed data.
          </div>
        </footer>
      </body>
    </html>
  );
}
