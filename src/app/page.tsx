import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Blog from "@/components/Blog";
import Brands from "@/components/Brands";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Video from "@/components/Video";
// import YouTubeSlideShow from "@/components/YouTubeSlideShow/YouTubeSlideShow";
import YouTubeSlideShowClient from "@/components/YouTubeSlideShow/YouTubeSlideShowClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Linar-Studios",
  description: "",
  // other metadata
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <div className="mt-[6rem]">
        <YouTubeSlideShowClient />
      </div>
      <Hero />
      <Features />
      <Video />
      <Brands />
      <AboutSectionOne />
      <AboutSectionTwo />
      <Testimonials />
      <Pricing />
      <Blog />
      <Contact />
    </>
  );
}
