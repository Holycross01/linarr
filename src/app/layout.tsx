// "use client";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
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
    <html suppressHydrationWarning lang="en">
      {/*
        <head /> will contain the components returned by the nearest parent
        head.js. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
      */}
      <head />

      <body className={`bg-[#FCFCFC] dark:bg-black ${montserrat.className}`}>
        <Providers>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}

import { Providers } from "./providers";

