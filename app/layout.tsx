import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/site/providers";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

/**
 * Restores persisted theme overrides before first paint. Only whitelisted
 * custom properties with strictly numeric values are ever applied.
 */
const restoreOverrides = `(function(){try{var allowed=["--light-x","--light-y","--depth","--accent-h","--radius-scale"];var raw=localStorage.getItem("emboss-overrides");if(!raw)return;var data=JSON.parse(raw);if(!data||typeof data!=="object")return;var root=document.documentElement;for(var i=0;i<allowed.length;i++){var key=allowed[i];var value=data[key];if(typeof value==="number"&&isFinite(value)){root.style.setProperty(key,String(value));}}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable} font-sans`}>
        <script dangerouslySetInnerHTML={{ __html: restoreOverrides }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
