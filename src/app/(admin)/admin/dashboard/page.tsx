"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { motion } from "framer-motion";
import Link from "next/link";
interface Blog {
  id: number;
  title: string;
  author: { username: string };
  createdAt: string;
}

const DashboardPage = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await api.get("/blogs");
        setBlogs(res.data.data); // assuming {data, total, page, limit}
      } catch (err) {
        console.error("Failed to fetch blogs", err);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
        👋 Hello, Admin
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="overflow-x-auto rounded-lg bg-white shadow dark:bg-gray-900"
      >
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                Title
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                Author
              </th>
              <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                Date
              </th>
              <th className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr
                key={blog.id}
                className="border-b border-gray-200 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
              >
                <td className="px-4 py-4 text-sm text-gray-900 dark:text-gray-100">
                  {blog.title}
                </td>
                <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-300">
                  {blog.author?.username}
                </td>
                <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-300">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-4 text-left">
                  <Link
                    href={`/blog/${blog.id}`}
                    target="_blank"
                    className="bg-primary hover:bg-primary/90 rounded px-3 py-1 text-white"
                  >
                    Preview
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

export default DashboardPage;
