"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleBlog from "./SingleBlog";
import Link from "next/link";
import { motion, easeOut } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";
import { useTheme } from "next-themes";
import api from "@/lib/api";
import { Blog as BlogType } from "@/types/blog";

interface BlogProps {
  limit?: number; // Number of blog items to display/fetch
}

const Blog = ({ limit = 6 }: BlogProps) => {
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(false);
  const hasFetched = useRef(false);

  const fetchBlogs = useCallback(async () => {
    if (loading || hasFetched.current) return;
    hasFetched.current = true;
    setLoading(true);

    try {
      const res = await api.get(`/blogs?page=1&limit=${limit}`);
      const data = res.data;

      if (data?.data?.length > 0) {
        setBlogs(data.data);
      }
    } catch (err) {
      console.error("Error fetching blogs:", err);
    } finally {
      setLoading(false);
    }
  }, [limit]);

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

  useEffect(() => {
    hasFetched.current = false;
  }, [limit]);

  useEffect(() => {
    if (mounted && !hasFetched.current) {
      fetchBlogs();
    }
  }, [mounted, fetchBlogs]);

  if (!mounted) {
    return (
      <section id="blog" className="py-16 md:py-20 lg:py-28">
        <div className="container">Loading...</div>
      </section>
    );
  }

  return (
    <section
      id="blog"
      className={`${theme === "light" && "!bg-[var(--color-custom-cream)]"} py-16 md:py-20 lg:py-28`}
    >
      <div className="container">
        <div
          className={`border-t ${
            theme === "light" ? "!border-[#D4AF37]" : "!border-[#f0f0f0]"
          } pt-8 dark:border-white/10`}
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Section Title */}
            <motion.div variants={itemVariants}>
              <SectionTitle
                title="Our Latest Blogs"
                paragraph="There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form."
                center
              />
            </motion.div>

            {/* Blog Grid (Fully Responsive) */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 gap-y-8 gap-x-4 sm:gap-x-6 lg:grid-cols-2 xl:grid-cols-3"
            >
              {/* Loading Skeleton */}
              {loading &&
                Array.from({ length: limit }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    variants={cardVariants}
                    className="w-full animate-pulse"
                  >
                    <div className="mb-4 h-48 w-full rounded-md bg-gray-200" />
                    <div className="mb-2 h-6 w-3/4 rounded-md bg-gray-200" />
                    <div className="h-4 w-1/2 rounded-md bg-gray-200" />
                  </motion.div>
                ))}

              {/* Actual Blog Cards */}
              {!loading &&
                blogs.map((blog, index) => (
                  <motion.div
                    key={blog.id}
                    variants={cardVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <SingleBlog blog={blog} />
                  </motion.div>
                ))}

              {/* No Blogs Fallback */}
              {!loading && blogs.length === 0 && (
                <motion.div
                  variants={itemVariants}
                  className="col-span-full flex justify-center"
                >
                  <span className="text-gray-400">No blog posts yet</span>
                </motion.div>
              )}
            </motion.div>

            {/* View More Button */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-12 flex justify-center"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/blog"
                  className="inline-block rounded-md bg-[var(--color-accent)] px-6 py-3 font-medium text-white transition hover:bg-opacity-90"
                >
                  View More
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
