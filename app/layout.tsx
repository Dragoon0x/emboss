import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  // The hero is text: `optional` paints the metric-matched fallback
  // immediately and never re-triggers LCP with a swap repaint.
  display: "optional",
  adjustFontFallback: true,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "optional",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

/**
 * Runs before first paint: applies the stored or system color scheme, then
 * restores persisted theme overrides. Only whitelisted custom properties
 * with strictly numeric values are ever applied.
 */
const restoreOverrides = `(function(){try{var scheme=localStorage.getItem("emboss-scheme");var dark=scheme==="dark"||(scheme!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",dark);var allowed=["--light-x","--light-y","--depth","--accent-h","--radius-scale"];var raw=localStorage.getItem("emboss-overrides");if(!raw)return;var data=JSON.parse(raw);if(!data||typeof data!=="object")return;var root=document.documentElement;for(var i=0;i<allowed.length;i++){var key=allowed[i];var value=data[key];if(typeof value==="number"&&isFinite(value)){root.style.setProperty(key,String(value));}}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sans.variable} ${mono.variable} flex min-h-svh flex-col font-sans`}
      >
        <Script
          id="emboss-restore-overrides"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: restoreOverrides }}
        />
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-surface-2 px-4 py-2 text-sm font-medium text-ink shadow-float-1 focus-ring focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div className="flex flex-1 flex-col">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
