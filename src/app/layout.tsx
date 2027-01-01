import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/seo/json-ld";
import { buildWebSiteJsonLd, isProductionDeployment } from "@/lib/seo";
import { PRODUCT } from "@/lib/constants";
import { getSiteUrl } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();
const allowIndex = isProductionDeployment();

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('fmp-theme');var m=t==='light'||t==='dark'||t==='system'?t:'dark';var d=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.setAttribute('data-theme',d?'dark':'light');r.style.colorScheme=d?'dark':'light';var l=localStorage.getItem('fmp-locale');if(l==='vi'||l==='en'){r.lang=l;}}catch(e){}})();`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F6F8" },
    { media: "(prefers-color-scheme: dark)", color: "#0D0D0D" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PRODUCT.name} — Free Windows Media Player & Local Movie Library`,
    template: `%s | ${PRODUCT.name}`,
  },
  description:
    "Fluent Media Player is a free, local-first Windows media player and movie library manager built in Rust with embedded libVLC, SQLite, subtitles, and a portable edition.",
  applicationName: PRODUCT.name,
  keywords: [
    "Fluent Media Player",
    "Fluent Media Player download",
    "free Windows media player",
    "local video library manager",
    "Windows movie library software",
    "Rust media player",
    "offline video player for Windows",
    "Windows movie collection manager",
    "portable Windows video player",
    "video player with subtitle support",
    "Windows media player alternative",
    "libVLC",
  ],
  authors: [{ name: PRODUCT.authorHandle, url: PRODUCT.authorUrl }],
  creator: PRODUCT.authorHandle,
  publisher: PRODUCT.name,
  category: "multimedia",
  openGraph: {
    type: "website",
    siteName: PRODUCT.name,
    locale: "en_US",
    alternateLocale: ["vi_VN"],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: allowIndex
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : {
        index: false,
        follow: false,
      },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <JsonLd data={buildWebSiteJsonLd()} />
      </head>
      <body className="flex min-h-screen flex-col bg-bg-base text-fg-primary">
        <Providers>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
