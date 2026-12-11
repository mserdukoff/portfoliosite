import type { Metadata, Viewport } from "next";
import {
  Caveat,
  EB_Garamond,
  Instrument_Serif,
  Noto_Naskh_Arabic,
  Noto_Serif_JP,
  Pochaevsk,
  Space_Mono,
} from "next/font/google";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/lib/site";
import "./globals.css";

// Display face. Latin only, so Cyrillic headlines fall through to Garamond.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
});

// Reading face, with Cyrillic.
const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin", "latin-ext", "cyrillic"],
  style: ["normal", "italic"],
});

const spaceMono = Space_Mono({
  variable: "--font-spacemono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

// Margin notes only.
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "cyrillic"],
  preload: false,
});

// Old Slavonic М for the logo and hero (lang="cu").
const pochaevsk = Pochaevsk({
  variable: "--font-pochaevsk",
  subsets: ["cyrillic"],
  weight: "400",
});

// Script specimens for the linguistics pages, so none is worth a preload.
const notoJp = Noto_Serif_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: "400",
});

const notoArabic = Noto_Naskh_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  preload: false,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3e9cf" },
    { media: "(prefers-color-scheme: dark)", color: "#0a2a33" },
  ],
};

// Runs before first paint so a stored theme never flashes the other one.
const themeInit = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description: site.metadata,
  authors: [{ name: site.name }],
  openGraph: {
    title: site.name,
    description: site.metadata,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    creator: site.xHandle,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${garamond.variable} ${spaceMono.variable} ${caveat.variable} ${pochaevsk.variable} ${notoJp.variable} ${notoArabic.variable} h-full scroll-smooth antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="min-h-full font-sans">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
