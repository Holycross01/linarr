import Breadcrumb from "@/components/Common/Breadcrumb";
import Contact from "@/components/Contact";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Linar Studios | Contact",
  description: "Get in touch with Linar Studios.",
  // other metadata
};

const ContactPage = () => {
  return (
    <>
      <Breadcrumb
        pageName="Contact Page"
        description="Get in touch with Linar Studios."
      />

      <Contact />
    </>
  );
};

export default ContactPage;
