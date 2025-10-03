import Breadcrumb from "@/components/Common/Breadcrumb";
import ServicesPageComp from "@/components/Services";
// import Contact from "@/components/Contact";

import { Metadata } from "next";

export const metadata: Metadata = {
 title: "Linar Studios | Services",
  description:
    "Linar Studios is a leading African 3D animation studio bringing indigenous African stories to life. We create world-class animation for Nollywood, YouTube, and beyond.",
  // other metadata
};


const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Services Page"
        // description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. In varius eros eget sapien consectetur ultrices. Ut quis dapibus libero."
      />

      <ServicesPageComp />
    </>
  );
};

export default ContactPage;
