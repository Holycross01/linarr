"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleBlog from "./SingleBlog";
import blogData from "./blogData";
import Link from "next/link";
import { motion } from "framer-motion";
import { easeOut } from "framer-motion";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const Blog = () => {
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
  id="blog"
  className={`${theme === 'light' && '!bg-[var(--color-custom-cream)]'} py-16 md:py-20 lg:py-28`}
>
  <div className="container">
    <div className={`border-t ${theme === 'light' ? '!border-[#D4AF37]' : '!border-[#f0f0f0]'} 
     dark:border-white/10 pt-8`}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div variants={itemVariants}>
          <SectionTitle
            title="Our Latest Blogs"
            paragraph="There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form."
            center
          />
        </motion.div>

        {/* Blog Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 md:gap-x-6 lg:gap-x-8 xl:grid-cols-3"
        >
          {blogData.map((blog) => (
            <motion.div
              key={blog.id}
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="w-full"
            >
              <SingleBlog blog={blog} />
            </motion.div>
          ))}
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
              className="inline-block rounded-md bg-[var(--color-accent)] px-6 py-3 text-white font-medium transition hover:bg-opacity-90"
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
