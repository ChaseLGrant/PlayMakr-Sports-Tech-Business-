import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import { brand, siteUrl } from "@/lib/brand";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const archivo = Archivo({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono-face", display: "swap" });

const title = `${brand.name} | AI Automation & Growth Systems`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${brand.name}` },
  description: brand.description,
  applicationName: brand.name,
  keywords: [
    "AI automation for small businesses",
    "AI receptionist",
    "lead follow-up automation",
    "appointment booking automation",
    "custom business automation",
    "AI automation partners",
    "sports technology",
    "sports facility software",
    "youth sports operations",
    "sports business automation",
    "custom software for sports organizations",
    "registration automation",
    "league management automation",
    "sports camp registration software",
    "college athletics revenue",
    "sports business consulting",
    "youth sports marketing automation",
    "sports facility booking software",
    "camp registration automation",
    "tournament registration software",
    "sports club retention",
    "PlayMakr",
  ],
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  category: "technology",
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: brand.name,
    title,
    description: brand.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: brand.description },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable} ${mono.variable}`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
