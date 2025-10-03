"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const Features = () => {
    const { theme } = useTheme();


     const [mounted, setMounted] = useState(false);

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
    <>
      <section id="features" className={`${theme === 'light' && '!bg-[var(--color-custom-cream)]'}  py-16 md:py-20 lg:py-28`}>
        <div className="container">
          <div className="-mx-4 flex flex-wrap items-center">
            {/* Left: Text */}
            <div className="w-full px-4 lg:w-1/2">
              <div className="mb-10 max-w-[500px] lg:mb-0">
                {/* Heading */}
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: false }}
                  className="mb-6 text-3xl font-bold leading-snug text-black dark:text-white sm:text-4xl lg:text-[2.5rem]"
                >
                  Who We Are
                </motion.h2>

                {/* Paragraph 1 */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
                  viewport={{ once: false }}
                  className="mb-6 text-base leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg"
                >
                  <span className="font-semibold">Linar Studios</span> is an
                  indigenous Nigerian animation powerhouse dedicated to telling
                  African stories through premium 3D animation.
                </motion.p>

                {/* Paragraph 2 */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 1.0 }}
                  viewport={{ once: false }}
                  className="mb-6 text-base leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg"
                >
                  At Linar Studios, storytelling is in our DNA. We take Africa’s
                  rich traditions, daily realities, and endless humor, and bring
                  them to life with world-class 3D animation.
                </motion.p>

                {/* Paragraph 3 */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 1.4 }}
                  viewport={{ once: false }}
                  className="mb-8 text-base leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg"
                >
                  Whether it’s side-splitting comedy, family drama, or cultural
                  adventures, our stories are proudly African, yet universal
                  enough to connect with the world.
                </motion.p>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 1.8 }}
                  viewport={{ once: false }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/about"
                    className="inline-block rounded-md bg-[var(--color-accent)] px-6 py-3 text-base font-semibold text-white shadow-md transition duration-300 ease-in-out hover:opacity-90"
                  >
                    Learn More →
                  </Link>
                </motion.div>
              </div>
            </div>

            {/* Right: Image */}
            <div className="w-full px-4 lg:w-1/2">
              <div className="relative mx-auto max-w-[500px] lg:ml-auto">
                <Image
                  src="/images/anim-image-1.png"
                  alt="Linar Studios Characters"
                  width={500}
                  height={400}
                  priority
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Features;
