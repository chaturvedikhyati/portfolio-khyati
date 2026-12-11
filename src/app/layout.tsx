import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Fraunces, JetBrains_Mono, Montserrat } from "next/font/google";
import { MotionConfig } from "motion/react";
import { Cursor } from "@/components/layout/Cursor";
import { Nav } from "@/components/layout/Nav";
import { SkipLink } from "@/components/layout/SkipLink";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { copy } from "@/content/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bodoni",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-jb",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: copy.metaTitle,
  description: copy.metaDescription,
  authors: [{ name: "Khyati Chaturvedi" }],
  keywords: [
    "Khyati Chaturvedi",
    "AI Developer",
    "Software Development Engineer",
    "AI/ML Engineer",
    "Retrieval-Augmented Generation",
    "FastAPI",
    "Streamlit",
    "Data Science",
    "IIT Madras",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Khyati Chaturvedi",
    title: copy.metaTitle,
    description: copy.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: copy.metaTitle,
    description: copy.metaDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#33493A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${bodoni.variable} ${montserrat.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-full bg-cream text-ink antialiased">
        <MotionConfig reducedMotion="user">
          <SmoothScroll>
            <SkipLink />
            <Cursor />
            <Nav />
            <main id="main">{children}</main>
          </SmoothScroll>
        </MotionConfig>
      </body>
    </html>
  );
}
