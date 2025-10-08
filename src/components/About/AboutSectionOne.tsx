"use client";

import { CheckCircle, Globe2, Sparkles } from "lucide-react";
import { motion, easeOut } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";


const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.8, ease: easeOut },
  }),
};


const AboutSectionOne = () => {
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
  id="about"
  className={`${theme === 'light' && '!bg-[var(--color-custom-cream)]'} pt-16 md:pt-20 lg:pt-28`}
>
  <div className="container">
    {/* Border updated to faint cream in light mode */}
    <div className={`border-t ${theme === 'light' ? '!border-[#D4AF37]' : '!border-[#f0f0f0]'}  dark:border-white/10 pt-8`}>
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="mx-auto mb-12 max-w-[600px] text-center"
      >
        <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
          Why Choose Us?
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          At Linar Studios, we combine <em>authentic African storytelling</em> with{" "}
          <em>world-class creativity</em> and a <em>global outlook</em>.
        </p>
      </motion.div>

      {/* 3 Column Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: "Authentic",
            text: "Rooted in African culture, relatable to all. African storytelling delivered at global standards.",
            Icon: CheckCircle,
          },
          {
            title: "Creative",
            text: "Bold storytelling with a unique African voice, blending comedy, drama, and culture.",
            Icon: Sparkles,
          },
          {
            title: "Global",
            text: "World-class quality with an African heart. Stories that entertain, educate, and inspire pride.",
            Icon: Globe2,
          },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-lg bg-[var(--color-primary)] p-6 text-center shadow-md"
          >
            <div className="mb-4 flex items-center justify-center">
              <item.Icon className="h-10 w-10 text-white" />
            </div>
            <h3 className="mb-3 text-xl font-semibold text-white">{item.title}</h3>
            <p className="text-white/90">{item.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Extra qualities */}
      <div className="mt-16 pb-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-left">
          {[
            { label: "Entertaining", text: "Engaging dramas & hilarious comedies." },
            { label: "Resourced", text: "Advanced infrastructure for scalable projects." },
            { label: "Innovation", text: "State-of-the-art 3D production." },
            { label: "Scale", text: "Episodic shows, feature films, pan-African reach." },
            { label: "Impact", text: "Content that inspires pride globally." },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-start space-x-3 rounded-lg p-4 transition-colors duration-300 hover:bg-[var(--color-primary)] hover:shadow-md"
            >
              <CheckCircle className="h-6 w-6 text-[var(--color-accent)] shrink-0 mt-1" />
              <p className="text-gray-700 dark:text-gray-300">
                <strong>{item.label}:</strong> {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </div>
</section>


  );
};

export default AboutSectionOne;
