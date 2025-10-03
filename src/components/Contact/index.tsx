"use client"

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { easeOut } from "framer-motion";

const Contact = () => {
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
      transition: { duration: 0.8, ease: easeOut },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.9, ease: easeOut },
    },
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section id="contact" className="py-16 md:py-20 lg:py-28">
        <div className="container">Loading...</div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      className={`${theme === 'light' && '!bg-[var(--color-custom-cream)]'} overflow-hidden py-16 md:py-20 lg:py-28`}
    >
      <div className="container">
        <div className="border-[#f0f0f0] dark:border-white/10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <motion.div
              variants={cardVariants}
              className="w-full px-4 lg:w-8/12 xl:w-7/12"
            >
              <motion.div
                variants={itemVariants}
                className="mb-12 rounded-md bg-white px-8 py-11 shadow-three dark:bg-gray-dark sm:p-[55px] lg:mb-5 lg:px-10 xl:p-[55px]"
              >
                {/* Title */}
                <motion.h2
                  variants={itemVariants}
                  className="mb-3 text-center text-3xl font-bold text-black dark:text-white sm:text-4xl"
                >
                  Contact Linar Studios
                </motion.h2>
                <motion.p
                  variants={itemVariants}
                  className="mb-12 text-center text-base font-medium text-body-color"
                >
                  Have a project in mind or need support? Reach out to our team and we’ll get back to you as soon as possible.
                </motion.p>

                {/* Form */}
                <motion.form
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="mx-auto max-w-2xl"
                >
                  <div className="-mx-4 flex flex-wrap">
                    {/* Name */}
                    <motion.div variants={itemVariants} className="w-full px-4 md:w-1/2">
                      <div className="mb-8">
                        <label
                          htmlFor="name"
                          className="mb-3 block text-sm font-medium text-dark dark:text-white"
                        >
                          Your Name
                        </label>
                        <input
                          type="text"
                          placeholder="Enter your name"
                          className="border-stroke w-full rounded-md border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-[var(--color-primary)] dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two"
                        />
                      </div>
                    </motion.div>

                    {/* Email */}
                    <motion.div variants={itemVariants} className="w-full px-4 md:w-1/2">
                      <div className="mb-8">
                        <label
                          htmlFor="email"
                          className="mb-3 block text-sm font-medium text-dark dark:text-white"
                        >
                          Your Email
                        </label>
                        <input
                          type="email"
                          placeholder="Enter your email"
                          className="border-stroke w-full rounded-md border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-[var(--color-primary)] dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two"
                        />
                      </div>
                    </motion.div>

                    {/* Message */}
                    <motion.div variants={itemVariants} className="w-full px-4">
                      <div className="mb-8">
                        <label
                          htmlFor="message"
                          className="mb-3 block text-sm font-medium text-dark dark:text-white"
                        >
                          Your Message
                        </label>
                        <textarea
                          name="message"
                          rows={5}
                          placeholder="Enter your message"
                          className="border-stroke w-full resize-none rounded-md border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-[var(--color-primary)] dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two"
                        ></textarea>
                      </div>
                    </motion.div>

                    {/* Button */}
                    <motion.div
                      variants={itemVariants}
                      className="w-full px-4 text-center"
                    >
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="rounded-md bg-[var(--color-accent)] cursor-pointer px-9 py-4 text-base font-medium text-white shadow-md transition duration-300 hover:opacity-90"
                      >
                        Send Message
                      </motion.button>
                    </motion.div>
                  </div>
                </motion.form>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
