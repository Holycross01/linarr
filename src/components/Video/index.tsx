"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { easeOut } from "framer-motion"; // ✅ Import easing function
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Video() {
   const [mounted, setMounted] = useState(false);
   const { theme } = useTheme();
  
  
  
   
  // Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: easeOut }, // ✅ fixed
    },
  };

  const videoVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.9, ease: easeOut }, // ✅ fixed
    },
  };


   // Ensure theme is known before rendering UI
    useEffect(() => {
      setMounted(true);
    }, []);
  
    if (!mounted) {
      // Render a fallback (SSR-safe, same both sides)
      return (
        <section id="features" className="py-16 md:py-20 lg:py-28">
          <div className="container">Loading...</div>
        </section>
      );
    }



  return (
  <section
  className={`${theme === 'light' && '!bg-[var(--color-custom-cream)]'} relative z-10 py-16 md:py-20 lg:py-28`}
>
  <div className="container">
    {/* Border wrapper with side margins */}
    <div className={`border-t ${theme === 'light' ? '!border-[#D4AF37]' : '!border-[#f0f0f0]'}  dark:border-white/10 relative`}>
      {/* Text Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        className="mx-auto max-w-[700px] text-center mb-12 pt-8"
      >
        <motion.h2
          variants={itemVariants}
          className="mb-6 text-3xl font-bold leading-snug text-black dark:text-white sm:text-4xl lg:text-[2.5rem]"
        >
          Featured Work / Latest Episodes
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="mt-4 text-base text-body-color dark:text-body-color-dark sm:text-lg"
        >
          <span className="font-semibold">
            Dive into our world of 3D animation – from our polished studio
            showreel to original stories from Linarnimation TV.
          </span>
        </motion.p>
      </motion.div>

      {/* Video Grid */}
<motion.div
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: false }}
  className="-mx-4 flex flex-wrap relative z-10" // add z-10 here
>
  {/* Left: Showreel */}
  <motion.div variants={itemVariants} className="w-full px-4 lg:w-1/2 mb-10 lg:mb-0 relative z-10">
    <motion.div
      variants={videoVariants}
      className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg z-10" // ensure z-index
    >
      <iframe
        className="absolute top-0 left-0 h-full w-full"
        src="https://www.youtube.com/embed/NaKmcIIiyWk"
        title="Linar Studios Showreel"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </motion.div>
    <p className="mt-4 text-base text-body-color dark:text-body-color-dark">
      <span className="font-semibold">Our Showreel</span> – A glimpse of our finest animation work, showcasing storytelling rooted in African culture.
    </p>
  </motion.div>

  {/* Right: Linarnimation TV Video */}
  <motion.div variants={itemVariants} className="w-full px-4 lg:w-1/2 relative z-10">
    <motion.div
      variants={videoVariants}
      className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg z-10"
    >
      <iframe
        className="absolute top-0 left-0 h-full w-full"
        src="https://www.youtube.com/embed/SD1tk-0F4FA?list=PL1Vp4zNVZRKwh-VlvfgQfV4y5eqp5FOUP"
        title="Linarnimation TV Episode"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </motion.div>
    <p className="mt-4 text-base text-body-color dark:text-body-color-dark">
      <span className="font-semibold">Linarnimation TV</span> – Step into our world of original series and animated shorts from our flagship platform for African stories.
    </p>
  </motion.div>
</motion.div>


      {/* CTA */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        className="mt-12 text-center"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            href="/watch-now"
            className="inline-block rounded-md bg-[var(--color-accent)] px-8 py-4 text-base font-semibold text-white shadow-md transition duration-300 ease-in-out hover:opacity-90"
          >
            See More on Watch Page →
          </Link>
        </motion.div>
      </motion.div>
      {/* Decorative SVGs (Gold, top-left and bottom-right) */}

<div className="absolute top-[-80px] left-[-60px] z-0 opacity-70 pointer-events-none">
  <svg
    width="239"
    height="601"
    viewBox="0 0 239 601"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[160px] sm:w-[200px] md:w-[240px]"
  >
    <rect
      x="-184.451"
      y="600.973"
      width="196"
      height="541.607"
      rx="2"
      transform="rotate(-128.7 -184.451 600.973)"
      fill="url(#goldGradient1)"
    />
    <rect
      x="-188.201"
      y="385.272"
      width="59.7544"
      height="541.607"
      rx="2"
      transform="rotate(-128.7 -188.201 385.272)"
      fill="url(#goldGradient2)"
    />
    <defs>
      <linearGradient
        id="goldGradient1"
        x1="-90.1184"
        y1="420.414"
        x2="-90.1184"
        y2="1131.65"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#D4AF37" stopOpacity="0.9" />
        <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
      </linearGradient>
      <linearGradient
        id="goldGradient2"
        x1="-159.441"
        y1="204.714"
        x2="-159.441"
        y2="915.952"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#D4AF37" stopOpacity="0.9" />
        <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
</div>

<div className="absolute bottom-[-100px] right-[-80px] z-0 opacity-70 pointer-events-none">
  <svg
    width="239"
    height="601"
    viewBox="0 0 239 601"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[160px] sm:w-[200px] md:w-[260px]"
  >
    <rect
      x="-184.451"
      y="600.973"
      width="196"
      height="541.607"
      rx="2"
      transform="rotate(-128.7 -184.451 600.973)"
      fill="url(#goldGradient3)"
    />
    <rect
      x="-188.201"
      y="385.272"
      width="59.7544"
      height="541.607"
      rx="2"
      transform="rotate(-128.7 -188.201 385.272)"
      fill="url(#goldGradient4)"
    />
    <defs>
      <linearGradient
        id="goldGradient3"
        x1="-90.1184"
        y1="420.414"
        x2="-90.1184"
        y2="1131.65"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#D4AF37" stopOpacity="0.9" />
        <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
      </linearGradient>
      <linearGradient
        id="goldGradient4"
        x1="-159.441"
        y1="204.714"
        x2="-159.441"
        y2="915.952"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#D4AF37" stopOpacity="0.9" />
        <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
</div>

    </div>
  </div>
  </section>

  );
}
