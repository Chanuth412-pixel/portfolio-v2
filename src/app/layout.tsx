import type { Metadata } from "next";
import localFont from "next/font/local";
import { portfolio } from "@/content/portfolio";
import { themeBootstrap } from "@/content/theme";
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

const title = `${portfolio.identity.name} ? ${portfolio.identity.role}`;

const { introduction, expertise, career, closing } = portfolio.about;
const description = [
  ...introduction,
  ...expertise.flatMap(({ title, blocks }) => [
    title,
    ...blocks.map((block) => block.type === "paragraph"
      ? block.text
      : block.items.map((item) => `• ${item}`).join("\n")),
  ]),
  career.title,
  career.text,
  closing,
].join("\n\n");

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeBootstrap }} /></head>
      <body className={`${sans.variable} ${serif.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
