"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";

// Lazy load TypeAnimation
const TypeAnimation = dynamic(
  () => import("react-type-animation").then((mod) => mod.TypeAnimation),
  { ssr: false }
);

const Hero = () => {
  return (
    <section
      id="home"
      className="relative z-10 overflow-hidden bg-gradient-to-r from-amber-600 to-emerald-600 pb-16 pt-[120px] md:pb-[120px] md:pt-[150px] xl:pb-[160px] xl:pt-[180px] 2xl:pb-[200px] 2xl:pt-[210px]"
    >
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto max-w-[900px] text-center text-white">
              {/* Headline with typing effect */}
              <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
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
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                viewport={{ once: false }}
                className="mb-12 text-lg leading-relaxed sm:text-xl md:text-2xl text-white/90"
              >
                <em>World-class animation. Rooted in African culture.</em>
              </motion.p>

              {/* Paragraph 2 */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 1.0 }}
                viewport={{ once: false }}
                className="mb-12 text-base leading-relaxed sm:text-lg md:text-xl text-white/80"
              >
                We are{" "}
                <span className="font-semibold italic">Linar Studios</span> —{" "}
                the <em>heartbeat of African animation</em>. From Lagos to the
                world, we craft unforgettable 3D animated stories that blend{" "}
                <em>culture</em>, <em>comedy</em>, and <em>creativity</em> the
                African way — <em>entertaining</em>, <em>authentic</em>, and{" "}
                <em>unforgettable</em>.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 1.8 }}
                viewport={{ once: false }}
                className="flex flex-col items-center justify-center gap-4 sm:flex-row"
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/watch-now"
                    className="rounded-md bg-white px-8 py-4 text-base font-semibold text-emerald-700 shadow-md transition duration-300 ease-in-out hover:bg-gray-100"
                  >
                    🎬 Watch Animations
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/contact"
                    className="rounded-md border border-white px-8 py-4 text-base font-semibold text-white transition duration-300 ease-in-out hover:bg-white/10"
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
