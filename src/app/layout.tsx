import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://jairam.jaivibe.com"),
  title: {
    default: "Jairam Margam | Data Science & Analytics Portfolio",
    template: "%s | Jairam Margam",
  },
  description:
    "Jairam Margam is a fresh 2025 B.Sc. Mathematical Sciences with Data Science graduate seeking entry-level opportunities in data science and analytics.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Jairam Margam | Data Science & Analytics Portfolio",
    description:
      "Portfolio of a fresh 2025 data science graduate, featuring academic studies, practical capabilities and education.",
    url: "/",
    siteName: "Jairam Margam Portfolio",
    images: [
      {
        url: "/images/jairam-margam.webp",
        width: 1200,
        height: 1600,
        alt: "Jairam Margam",
      },
    ],
    locale: "en_IN",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jairam Margam | Data Science & Analytics Portfolio",
    description: "Fresh 2025 data science graduate skilled in Python, SQL, analytics and data visualization.",
    images: ["/images/jairam-margam.webp"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
