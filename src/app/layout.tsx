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

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
  colorScheme: "dark",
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
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="flex min-h-screen flex-col bg-[#0D0D0D] text-[#F5F5F5]">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#0078D4] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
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
