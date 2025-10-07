"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import SingleBlog from "@/components/Blog/SingleBlog";
import Breadcrumb from "@/components/Common/Breadcrumb";
import { motion } from "framer-motion";
import api from "@/lib/api";
import Head from "next/head";
import { Blog } from "@/types/blog";

const BlogPage = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef<HTMLDivElement | null>(null);

  const fetchBlogs = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    try {
      const res = await api.get(`/blogs?page=${page}&limit=6`);
      const data = res.data;

      if (data?.data?.length > 0) {
        setBlogs((prev) => [...prev, ...data.data]);
        setHasMore(page < data.lastPage);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      console.error("Error fetching blogs:", err);
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1 },
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [hasMore, loading]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs, page]);

  return (
    <>
      <Head>
        <title>Blog Page | Free Next.js Template for Startup and SaaS</title>
        <meta
          name="description"
          content="This is Blog Page for Startup Nextjs Template"
        />
      </Head>

      <Breadcrumb
        pageName="Blog Grid"
        description="Stay updated with our latest blog posts."
      />

      <section className="pb-[120px]">
        <div className="mx-auto grid w-11/12 grid-cols-3 gap-4">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              className="mx-auto w-full"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <SingleBlog blog={blog} />
            </motion.div>
          ))}
        </div>
        <div className="mx-auto grid w-11/12 grid-cols-3 gap-4">
          {loading &&
            Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="w-full animate-pulse">
                <div className="mb-4 h-48 w-full rounded-md bg-gray-200" />
                <div className="mb-2 h-6 w-3/4 rounded-md bg-gray-200" />
                <div className="h-4 w-1/2 rounded-md bg-gray-200" />
              </div>
            ))}
        </div>

        <div ref={loaderRef} className="mt-8 flex h-10 justify-center">
          {blogs.length === 0 && !loading && (
            <span className="text-gray-400">No blog posts yet</span>
          )}

          {blogs.length > 0 && hasMore && !loading && (
            <span className="text-gray-500">Scroll to load more...</span>
          )}

          {blogs.length > 0 && !hasMore && (
            <span className="text-gray-400">No more blogs to load</span>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogPage;
