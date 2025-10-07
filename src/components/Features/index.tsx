"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const Features = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <section id="features" className="py-16 md:py-20 lg:py-28">
        <div className="container">Loading...</div>
      </section>
    );
  }

  return (
    <section
      id="features"
      className={`relative overflow-hidden py-20 md:py-28 flex items-center justify-center ${
        theme === "light" ? "bg-[var(--color-custom-cream)]" : "bg-[#0D0D0D]"
      }`}
    >
      {/* 🎥 Background Video */}
     <div className="absolute inset-0 z-0">
  <video
    className="absolute inset-0 w-full h-full object-cover opacity-70"
    autoPlay
    muted
    loop
    playsInline
  >
    <source src="/video/light-vid.mp4" type="video/mp4" />
  </video>

  <video
    className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
    autoPlay
    muted
    loop
    playsInline
  >
    <source src="/video/dark-vid.mp4" type="video/mp4" />
  </video>
</div>



      {/* 🌫 Softer Overlay (for blending text readability) */}
      <div className="absolute inset-0 z-10 bg-black/30 backdrop-blur-[10px]" />

      {/* ✨ Glossy Moving Light Sweep */}
      <motion.div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "linear-gradient(80deg, transparent, rgba(255,255,255,0.1), transparent)",
          mixBlendMode: "screen",
        }}
        animate={{
          backgroundPosition: ["-200% 0%", "200% 0%"],
        }}
        transition={{
          duration: 18,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />

      {/* 🌟 Main Content */}
      <div className="relative z-40 container px-6 md:px-10  ">
        <div className="rounded-2xl border border-white/10 bg-[#0D0D0D] text-white backdrop-blur-[18px] shadow-2xl p-10 md:p-14">
          <div className="-mx-4 flex flex-wrap items-center">
            {/* Left Text Section */}
            <div className="w-full px-4 lg:w-1/2">
              <div className="mb-10 max-w-[500px] lg:mb-0">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                  className="mb-6 text-3xl font-bold leading-snug sm:text-4xl lg:text-[2.5rem]"
                >
                  Who We Are
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
                  className="mb-6 text-base leading-relaxed text-gray-200 sm:text-lg"
                >
                  <span className="font-semibold text-white">Linar Studios</span>{" "}
                  is an indigenous Nigerian animation powerhouse dedicated to
                  telling African stories through premium 3D animation.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 1.0 }}
                  className="mb-6 text-base leading-relaxed text-gray-200 sm:text-lg"
                >
                  At Linar Studios, storytelling is in our DNA. We take Africa’s
                  rich traditions, daily realities, and endless humor, and bring
                  them to life with world-class 3D animation.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 1.4 }}
                  className="mb-8 text-base leading-relaxed text-gray-200 sm:text-lg"
                >
                  Whether it’s side-splitting comedy, family drama, or cultural
                  adventures, our stories are proudly African, yet universal
                  enough to connect with the world.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 1.8 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/about"
                    className="inline-block rounded-md bg-amber-600 px-6 py-3 text-base font-semibold text-white shadow-lg transition duration-300 ease-in-out hover:bg-amber-500"
                  >
                    Learn More →
                  </Link>
                </motion.div>
              </div>
            </div>

            {/* Right Image */}
            <div className="w-full px-4 lg:w-1/2">
              <div className="relative mx-auto max-w-[500px] lg:ml-auto">
                <Image
                  src="/images/anim-image-1.png"
                  alt="Linar Studios Characters"
                  width={500}
                  height={400}
                  priority
                  className="shadow-2xl border border-white/10 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
