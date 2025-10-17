// "use client";
import type { Metadata } from "next";
import ScrollToTop from "@/components/ScrollToTop";
import { Montserrat } from "next/font/google";
import "../styles/index.css";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Linar Studios | African 3D Animation Studio",
  description:
    "Linar Studios is a leading African 3D animation studio bringing indigenous African stories to life. We create world-class animation for Nollywood, YouTube, and beyond.",
  keywords: [
    "best African 3D animation studio",
    "Nigerian animation studio",
    "African animation companies",
    "3D animation Africa",
    "indigenous African stories in animation",
    "Nollywood animation studio",
    "African animation YouTube channel",
  ],
  openGraph: {
    title: "Linar Studios | African 3D Animation Studio",
    description:
      "Discover Linar Studios — a Nigerian 3D animation studio creating indigenous African stories for Nollywood, YouTube, and global audiences.",
    url: "https://www.linarstudios.com", // replace with your real domain
    siteName: "Linar Studios",
    images: [
      {
        url: "/images/logo/logo.png", // your OG image path
        width: 1200,
        height: 630,
        alt: "Linar Studios African 3D Animation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Linar Studios | African 3D Animation Studio",
    description:
      "We create African 3D animation and bring indigenous African stories to life through Nollywood and YouTube content.",
    images: ["/images/logo/logo.png"],
    creator: "@linarstudios", // replace with your Twitter handle
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/images/logo/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
  {/* ✅ Favicon and Manifest */}
  <link rel="apple-touch-icon" sizes="180x180" href="/images/logo/logo.png" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#047857" />
  <meta name="msapplication-TileColor" content="#ffffff" />
  <meta name="theme-color" content="#ffffff" />

  {/* ✅ General SEO Meta */}
  <meta name="title" content="Linar Studios | African 3D Animation Studio" />
  <meta
    name="description"
    content="Linar Studios is a leading African 3D animation studio bringing indigenous African stories to life. We create world-class animation for Nollywood, YouTube, and global audiences."
  />
  <meta
    name="keywords"
    content="African animation studio, Nigerian 3D animation, African storytelling, Nollywood animation, 3D animation Africa, indigenous African stories, animation production Nigeria"
  />

  {/* ✅ Open Graph / Facebook / WhatsApp */}
  <meta property="og:title" content="Linar Studios | African 3D Animation Studio" />
  <meta
    property="og:description"
    content="Discover Linar Studios — a Nigerian 3D animation studio creating indigenous African stories for Nollywood, YouTube, and global audiences."
  />
  <meta property="og:image" content="/images/logo/logo.png" />
  <meta property="og:url" content="https://www.linarstudios.com" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Linar Studios" />
  <meta property="og:locale" content="en_US" />
  {/* Optional: <meta property="fb:app_id" content="YOUR_FACEBOOK_APP_ID" /> */}

  {/* ✅ Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Linar Studios | African 3D Animation Studio" />
  <meta
    name="twitter:description"
    content="We create African 3D animation and bring indigenous African stories to life through Nollywood and YouTube content."
  />
  <meta name="twitter:image" content="/images/logo/logo.png" />
  <meta name="twitter:creator" content="@linarstudios" />

  {/* ✅ JSON-LD Structured Data for SEO */}
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Linar Studios",
        alternateName: "Linar 3D Animation Studio",
        url: "https://www.linarstudios.com",
        logo: "https://www.linarstudios.com/images/logo/logo.png",
        description:
          "Linar Studios is a Nigerian 3D animation studio producing authentic African stories for global audiences through Nollywood and YouTube.",
        sameAs: [
          "https://www.instagram.com/linarnimationtv?igsh=NmJza2RkOTRla3Fh&utm_source=qr",
          "https://www.youtube.com/@linarnimationtv",
          "https://twitter.com/linarstudios",
          "https://www.linkedin.com/company/linarstudios",
          "https://www.facebook.com/share/1cSmAymFvC/?mibextid=wwXIfr"
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Customer Support",
          email: "linar.cr8@gmail.com",
          areaServed: "NG",
          availableLanguage: ["English"],
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressRegion: "LA",
          addressCountry: "NG",
        },
        foundingDate: "2022",
      }),
    }}
  />
</head>

      <body className={`bg-[#FCFCFC] dark:bg-black ${montserrat.className}`}>
        <Providers>
          <ConditionalLayout>{children}</ConditionalLayout>
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}

import { Providers } from "./providers";
import ConditionalLayout from "@/components/ConditionalLayout";
