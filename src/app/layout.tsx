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
    "Portfolio of Jairam Margam, a Mathematical Sciences with Data Science graduate skilled in Python, SQL, machine learning and data visualization.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Jairam Margam | Data Science & Analytics Portfolio",
    description:
      "Projects, skills and education across data science, machine learning and business analytics.",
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
    title: "Jairam Margam | Data Science Portfolio",
    description: "Python, SQL, machine learning and data visualization.",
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
