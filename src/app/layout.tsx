import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pratyush Chaudhari — Founder & CEO, Bugstex Technologies | AI Safety Researcher & Writer",
  description:
    "Portfolio of Pratyush Chaudhari — Founder & CEO of Bugstex Technologies ($1M valuation, building Ethica AI), Patent Holder (App. No. 2026/10909), published AI Safety researcher, and philosophical essayist on Substack.",
  keywords: [
    "Pratyush Chaudhari", "Bugstex Technologies", "Ethica AI", "Founder", "CEO",
    "AI Safety", "Ethical AI", "Patent 2026/10909", "Substack", "Writer", "Philosophy",
  ],
  authors: [{ name: "Pratyush Chaudhari", url: "https://bugstex.com" }],
  openGraph: {
    title: "Pratyush Chaudhari — Founder & CEO, Bugstex Technologies",
    description:
      "Founder & CEO of Bugstex Technologies (Ethica AI), Patent Holder (App. No. 2026/10909), published AI Safety researcher, and philosophical writer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
