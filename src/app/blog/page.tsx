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
  const [isClient, setIsClient] = useState(false);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  // ✅ Ensure consistent client render
  useEffect(() => {
    setIsClient(true);
  }, []);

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
  }, [page, hasMore, loading]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [hasMore, loading]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs, page]);

  // 🚫 Avoid hydration mismatches
  if (!isClient) return null;

  return (
    <>
      <Head>
        <title>Blog Page</title>
        <meta name="description" content="This is Blog Page of Linar Studios" />
      </Head>

      <Breadcrumb
        pageName="All Blogs"
        description="Stay updated with our latest blog posts."
      />

      <section className="pb-[120px]">
        {/* ✅ Responsive Blog Grid */}
        <div className="mx-auto w-11/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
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

        {/* ✅ Skeleton Loaders */}
        {loading && (
          <div className="mx-auto mt-8 w-11/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="w-full animate-pulse">
                <div className="mb-4 h-48 w-full rounded-md bg-gray-200" />
                <div className="mb-2 h-6 w-3/4 rounded-md bg-gray-200" />
                <div className="h-4 w-1/2 rounded-md bg-gray-200" />
              </div>
            ))}
          </div>
        )}

        {/* ✅ Loader Indicator */}
        <div ref={loaderRef} className="mt-10 flex h-10 items-center justify-center">
          {blogs.length === 0 && !loading && (
            <span className="text-gray-400">No blog posts yet</span>
          )}

          {blogs.length > 0 && hasMore && !loading && (
            <span className="text-gray-500 animate-pulse">Scroll to load more...</span>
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
