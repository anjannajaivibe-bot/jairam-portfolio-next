import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const SITE_URL = "https://jairam.jaivibe.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Jairam Margam | Data Science Graduate & Analytics Portfolio",
    template: "%s | Jairam Margam",
  },
  description:
    "Jairam Margam is a 2025 B.Sc. Mathematical Sciences with Data Science graduate seeking entry-level opportunities in data science, analytics and business intelligence.",
  keywords: [
    "Jairam Margam",
    "data science graduate Hyderabad",
    "entry level data analyst",
    "Python SQL machine learning",
    "business intelligence graduate",
    "data analytics portfolio",
  ],
  authors: [{ name: "Jairam Margam", url: "/" }],
  creator: "Jairam Margam",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Jairam Margam | Data Science Graduate & Analytics Portfolio",
    description:
      "A 2025 data science graduate building practical capability in Python, SQL, machine learning and data visualisation.",
    url: "/",
    siteName: "Jairam Margam Portfolio",
    images: [
      {
        url: "/images/jairam-margam.webp",
        width: 1200,
        height: 1600,
        alt: "Jairam Margam, Data Science Graduate",
      },
    ],
    locale: "en_IN",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jairam Margam | Data Science Graduate",
    description: "Python, SQL, machine learning, analytics and data visualisation portfolio.",
    images: ["/images/jairam-margam.webp"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Jairam Margam",
        url: SITE_URL,
        image: `${SITE_URL}/images/jairam-margam.webp`,
        jobTitle: "Data Science Graduate",
        description:
          "Data science graduate with practical skills in Python, SQL, machine learning, analytics and data visualisation.",
        knowsAbout: [
          "Data science",
          "Data analytics",
          "Python",
          "SQL",
          "Machine learning",
          "Business intelligence",
          "Data visualisation",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Jairam Margam Portfolio",
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-IN",
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: "Jairam Margam Data Science Portfolio",
        mainEntity: { "@id": `${SITE_URL}/#person` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}
