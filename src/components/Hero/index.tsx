"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
// import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

// Lazy load TypeAnimation
const TypeAnimation = dynamic(
  () => import("react-type-animation").then((mod) => mod.TypeAnimation),
  { ssr: false }
);

const Hero = () => {
   const [mounted, setMounted] = useState(false);
    const { theme } = useTheme();
      
   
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
      id="home"
      className={`${theme === 'light' 
        ? '!bg-[var(--color-custom-cream)] text-black' 
        : '!bg-white text-black'
      } relative z-10 overflow-hidden min-h-[50vh] sm:min-h-[60vh] md:min-h-[70vh] flex items-center border-t  border-gray-200`}
    >
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto max-w-[650px] text-center">
              {/* Headline */}
              <h1 className="mb-3 text-xl font-bold leading-snug sm:text-2xl md:text-3xl">
                <TypeAnimation
                  sequence={[
                    "Africa’s 3D Animation Giant", 2000,
                    "Authentic African Storytelling", 2000,
                    "World-Class Creativity", 2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </h1>

              {/* Paragraph 1 */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                viewport={{ once: false }}
                className="mb-3 text-sm leading-snug sm:text-base md:text-lg"
              >
                <em>World-class animation. Rooted in African culture.</em>
              </motion.p>

              {/* Paragraph 2 */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                viewport={{ once: false }}
                className="mb-4 text-xs leading-snug sm:text-sm md:text-base"
              >
                We are <span className="font-semibold italic">Linar Studios</span> — 
                the <em>heartbeat of African animation</em>. From Lagos to the world, 
                we craft unforgettable 3D animated stories that blend <em>culture</em>, 
                <em>comedy</em>, and <em>creativity</em> the African way — 
                <em>entertaining</em>, <em>authentic</em>, and <em>unforgettable</em>.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 1.0 }}
                viewport={{ once: false }}
                className="flex flex-col items-center justify-center gap-2 sm:flex-row"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/watch-now"
                    className="rounded-md bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-700 shadow-md transition duration-300 ease-in-out hover:bg-gray-100"
                  >
                    🎬 Watch Animations
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/contact"
                    className="rounded-md bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-emerald-700 shadow-md transition duration-300 ease-in-out hover:bg-gray-100"
                  >
                    🤝 Work With Us
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
