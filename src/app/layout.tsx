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
  title: "Pratyush Chaudhari — AI Safety Researcher & Developer",
  description:
    "Portfolio of Pratyush Chaudhari — AI Safety researcher, published author on adversarial robustness testing of ethical AI, and full-stack developer building at the intersection of ethics, cryptography, and intelligent systems.",
  keywords: [
    "Pratyush Chaudhari", "AI Safety", "Ethical AI", "Portfolio",
    "Developer", "Researcher", "Adversarial Robustness",
  ],
  authors: [{ name: "Pratyush Chaudhari", url: "https://github.com/47combinator" }],
  openGraph: {
    title: "Pratyush Chaudhari — AI Safety Researcher & Developer",
    description: "AI Safety researcher, published author, and full-stack developer.",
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
