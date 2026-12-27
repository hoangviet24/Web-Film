import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/providers";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PRODUCT } from "@/lib/constants";
import { getSiteUrl } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();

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
    default: `${PRODUCT.name} — Your Personal Cinema`,
    template: `%s | ${PRODUCT.name}`,
  },
  description: PRODUCT.tagline,
  applicationName: PRODUCT.name,
  keywords: [
    "Fluent Media Player",
    "Windows video player",
    "Rust media player",
    "local movie library",
    "libVLC",
    "SQLite",
    "offline media player",
    "Windows 11",
  ],
  authors: [{ name: PRODUCT.authorHandle, url: PRODUCT.authorUrl }],
  openGraph: {
    type: "website",
    siteName: PRODUCT.name,
    title: `${PRODUCT.name} — Your Personal Cinema`,
    description: PRODUCT.tagline,
    url: siteUrl,
    images: [
      {
        url: "/screenshots/screenshot-1.png",
        width: 1200,
        height: 800,
        alt: "Fluent Media Player playback interface on Windows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PRODUCT.name} — Your Personal Cinema`,
    description: PRODUCT.tagline,
    images: ["/screenshots/screenshot-1.png"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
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
