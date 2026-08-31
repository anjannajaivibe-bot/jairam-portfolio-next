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
  publisher: "Jairam Margam",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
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
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const profilePageId = `${SITE_URL}/#profilepage`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Jairam Margam",
        url: SITE_URL,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/jairam-margam.webp`,
        },
        jobTitle: "Data Science Graduate",
        description:
          "2025 B.Sc. Mathematical Sciences with Data Science graduate with practical skills in Python, SQL, machine learning, analytics and data visualisation.",
        email: "mailto:jairammargam@gmail.com",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Aurora's Degree & PG College",
          parentOrganization: {
            "@type": "CollegeOrUniversity",
            name: "Osmania University",
          },
        },
        knowsAbout: [
          "Data science",
          "Data analytics",
          "Python",
          "SQL",
          "Machine learning",
          "Business intelligence",
          "Data visualisation",
          "Pandas",
          "NumPy",
          "Scikit-learn",
          "Power BI",
          "Tableau",
          "Statistical modelling",
        ],
        seeks: {
          "@type": "Demand",
          name: "Entry-level data science, analytics, machine learning and business intelligence opportunities",
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: "Jairam Margam Portfolio",
        description: "Professional portfolio of Jairam Margam covering data science, analytics, machine learning and business intelligence skills and learning projects.",
        publisher: { "@id": personId },
        about: { "@id": personId },
        inLanguage: "en-IN",
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: SITE_URL,
        name: "Jairam Margam Data Science Portfolio",
        description: "Profile page for Jairam Margam, a 2025 data science graduate seeking entry-level opportunities.",
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        isPartOf: { "@id": websiteId },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
