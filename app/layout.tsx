import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { AppProviders } from "@/components/layout/AppProviders";

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://neerajsingh.dev"),
  title: `${PERSONAL_INFO.name} — AI Engineer | Machine Learning & Full-Stack`,
  description: `${PERSONAL_INFO.shortBio} Solved 159+ DSA problems, 17+ projects built across ML, data analytics (Zomato 45K, Exoplanet 5K), and high-performance web systems.`,
  keywords: [
    "Neeraj Singh",
    "AI Engineer",
    "Machine Learning Engineer",
    "Newton School of Technology",
    "Rishihood University",
    "Full-Stack Developer",
    "Python",
    "Next.js",
    "React",
    "Data Analytics",
    "Tableau",
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.socials.github }],
  creator: PERSONAL_INFO.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://neerajsingh.dev",
    title: `${PERSONAL_INFO.name} — AI Engineer`,
    description: PERSONAL_INFO.bio,
    siteName: `${PERSONAL_INFO.name} Portfolio`,
    images: [
      {
        url: "/avatar.jpg",
        width: 1200,
        height: 630,
        alt: `${PERSONAL_INFO.name} — AI Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSONAL_INFO.name} — AI Engineer`,
    description: PERSONAL_INFO.shortBio,
    images: ["/avatar.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL_INFO.name,
    jobTitle: "AI Engineer",
    description: PERSONAL_INFO.bio,
    url: "https://neerajsingh.dev",
    image: "https://neerajsingh.dev/avatar.jpg",
    email: PERSONAL_INFO.email,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PERSONAL_INFO.university,
    },
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Python",
      "React",
      "Next.js",
      "Full-Stack Development",
      "Data Analytics",
      "Tableau",
      "Data Structures & Algorithms",
    ],
    sameAs: [
      PERSONAL_INFO.socials.github,
      PERSONAL_INFO.socials.linkedin,
      PERSONAL_INFO.socials.leetcode,
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/avatar.jpg" type="image/jpeg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#050505] text-[#FFFFFF] selection:bg-[#E1E4E8]/25 selection:text-[#FFFFFF]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
