import type { Metadata } from "next";
import localFont from "next/font/local";
import { portfolio } from "@/content/portfolio";
import "./globals.css";

const sans = localFont({
  src: "./fonts/pretendard-latin.woff2",
  variable: "--type-sans",
  weight: "45 920",
  adjustFontFallback: false,
});
const serif = localFont({
  src: "./fonts/instrument-serif-italic.ttf",
  variable: "--type-serif",
  style: "italic",
  adjustFontFallback: false,
});
const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--type-mono",
  preload: false,
  adjustFontFallback: false,
});

const title = portfolio.identity.name
  ? `${portfolio.identity.name} · Engineering Portfolio`
  : "Engineering Portfolio · Software Engineer";

export const metadata: Metadata = {
  title,
  description: portfolio.hero.description,
  openGraph: { title, description: portfolio.hero.description, type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
