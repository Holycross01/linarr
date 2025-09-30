import AboutPageComp from "@/components/About/AboutPageComp";
// import AboutSectionOne from "@/components/About/AboutSectionOne";
// import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Breadcrumb from "@/components/Common/Breadcrumb";

import { Metadata } from "next";

export const metadata: Metadata = {
 title: "Linar Studios | About",
  description:
    "Linar Studios is a leading African 3D animation studio bringing indigenous African stories to life. We create world-class animation for Nollywood, YouTube, and beyond.",
  // other metadata
};

const AboutPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="About Page"
        // description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. In varius eros eget sapien consectetur ultrices. Ut quis dapibus libero."
      />
      <AboutPageComp />
      {/* <AboutSectionTwo /> */}
    </>
  );
};

export default AboutPage;
