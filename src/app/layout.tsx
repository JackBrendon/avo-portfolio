import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { getSiteSettings } from "@/lib/data";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  return {
    title: {
      default: s.siteTitle || "AVO — Crypto Ambassador Portfolio",
      template: `%s · ${s.name || "AVO"}`,
    },
    description:
      s.siteDescription ||
      "Portfolio of a Web3 ambassador. Projects, experience, and contacts.",
    icons: {
      icon: "/avo-mascot.png",
      apple: "/avo-mascot.png",
    },
    openGraph: {
      title: s.siteTitle || "AVO — Crypto Ambassador Portfolio",
      description:
        s.siteDescription ||
        "Portfolio of a Web3 ambassador. Projects, experience, and contacts.",
      type: "website",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#07090b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col scroll-smooth">{children}</body>
    </html>
  );
}
