"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { easeOut } from "framer-motion";
import api from "@/lib/api"; // ✅ make sure this exists and is your axios instance

const Contact = () => {
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<null | {
    type: "success" | "error";
    message: string;
  }>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);
    try {
      const { data } = await api.post("/contact", formData); // ✅ Backend endpoint
      if (data?.message) {
        setFeedback({
          type: "success",
          message: "Message sent successfully! We'll get back to you soon.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Something went wrong");
      }
    } catch (err) {
      console.error(err);
      setFeedback({
        type: "error",
        message: "Failed to send message. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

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
      className={`${theme === "light" && "!bg-[var(--color-custom-cream)]"} overflow-hidden py-16 md:py-20 lg:py-28`}
    >
      <div className="container">
        <div className="border-[#f0f0f0] dark:border-white/10">
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.9, ease: easeOut },
                },
              }}
              className="w-full px-4 lg:w-8/12 xl:w-7/12"
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: easeOut },
                  },
                }}
                className="shadow-three dark:bg-gray-dark mb-12 rounded-md bg-white px-8 py-11 sm:p-[55px] lg:mb-5 lg:px-10 xl:p-[55px]"
              >
                <motion.h2 className="mb-3 text-center text-3xl font-bold text-black sm:text-4xl dark:text-white">
                  Contact Linar Studios
                </motion.h2>
                <motion.p className="text-body-color mb-12 text-center text-base font-medium">
                  Have a project in mind or need support? Reach out to our team
                  and we’ll get back to you as soon as possible.
                </motion.p>

                <form onSubmit={handleSubmit} className="mx-auto max-w-2xl">
                  <div className="-mx-4 flex flex-wrap">
                    <div className="w-full px-4 md:w-1/2">
                      <div className="mb-8">
                        <label
                          htmlFor="name"
                          className="text-dark mb-3 block text-sm font-medium dark:text-white"
                        >
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          required
                          className="border-stroke text-body-color dark:text-body-color-dark dark:shadow-two w-full rounded-md border bg-[#f8f8f8] px-6 py-3 text-base outline-hidden focus:border-[var(--color-primary)] dark:border-transparent dark:bg-[#2C303B]"
                        />
                      </div>
                    </div>

                    <div className="w-full px-4 md:w-1/2">
                      <div className="mb-8">
                        <label
                          htmlFor="email"
                          className="text-dark mb-3 block text-sm font-medium dark:text-white"
                        >
                          Your Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          required
                          className="border-stroke text-body-color dark:text-body-color-dark dark:shadow-two w-full rounded-md border bg-[#f8f8f8] px-6 py-3 text-base outline-hidden focus:border-[var(--color-primary)] dark:border-transparent dark:bg-[#2C303B]"
                        />
                      </div>
                    </div>

                    <div className="w-full px-4">
                      <div className="mb-8">
                        <label
                          htmlFor="message"
                          className="text-dark mb-3 block text-sm font-medium dark:text-white"
                        >
                          Your Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          placeholder="Enter your message"
                          required
                          className="border-stroke text-body-color dark:text-body-color-dark dark:shadow-two w-full resize-none rounded-md border bg-[#f8f8f8] px-6 py-3 text-base outline-hidden focus:border-[var(--color-primary)] dark:border-transparent dark:bg-[#2C303B]"
                        ></textarea>
                      </div>
                    </div>

                    <div className="w-full px-4 text-center">
                      <button
                        type="submit"
                        disabled={loading}
                        className={`rounded-md bg-[var(--color-accent)] px-9 py-4 text-base font-medium text-white shadow-md transition duration-300 hover:opacity-90 ${
                          loading
                            ? "cursor-not-allowed opacity-60"
                            : "cursor-pointer"
                        }`}
                      >
                        {loading ? "Sending..." : "Send Message"}
                      </button>
                    </div>
                  </div>
                </form>

                {feedback && (
                  <p
                    className={`mt-6 text-center text-sm font-medium ${
                      feedback.type === "success"
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {feedback.message}
                  </p>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
