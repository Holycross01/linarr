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
        description="Explore the range of animation services we offer at Linar Studios."
      />

      <ServicesPageComp />
    </>
  );
};

export default ContactPage;
