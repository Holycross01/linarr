

import { Metadata } from "next";
import WatchNowComp from "@/components/WatchNow";

export const metadata: Metadata = {
  title: "Linar Studios | Watch Now",
  description: "Watch our latest videos and stay updated with our newest content.",
  // other metadata
};


export default function WatchNow() {

  return (
    <WatchNowComp />
  );
}
