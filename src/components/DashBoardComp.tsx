"use client";



import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import api from "@/lib/api";
import { Edit3, Eye, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import ClientOnly from "@/components/ClientOnly/ClientOnly";

// DYNAMIC IMPORT for motion
const MotionDiv = dynamic(() => import("framer-motion").then(mod => mod.motion.div), { ssr: false });
const MotionTr = dynamic(() => import("framer-motion").then(mod => mod.motion.tr), { ssr: false });

interface Blog {
  id: number;
  title: string;
  author: { username: string };
  createdAt: string;
}


function DashBoardComp() {
      const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const res = await api.get("/blogs");
        setBlogs(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return;
    try {
      await api.delete(`/blogs/${id}`);
      setBlogs(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete blog");
    }
  };
    return (
      <ClientOnly>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            👋 Hello, Admin
          </h2>
        </div>

        <MotionDiv
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-x-auto rounded-lg bg-white shadow dark:bg-gray-900"
        >
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Title</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Author</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Date</th>
                <th className="px-4 py-2 text-center text-sm font-medium text-gray-700 dark:text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-gray-500 dark:text-gray-400">
                    Loading blogs...
                  </td>
                </tr>
              ) : blogs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-gray-500 dark:text-gray-400">
                    No blogs found.
                  </td>
                </tr>
              ) : (
                blogs.map(blog => (
                  <MotionTr
                    key={blog.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-b border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
                  >
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">{blog.title}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">{blog.author?.username}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-300">
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </td>
                    <td className="flex justify-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300">
                      <Link href={`/blog/${blog.id}`} target="_blank" className="hover:text-blue-500" title="Preview">
                        <Eye size={18} />
                      </Link>
                      <button onClick={() => router.push(`/admin/blogs/edit/${blog.id}`)} className="hover:text-yellow-500" title="Edit">
                        <Edit3 size={18} />
                      </button>
                      <button onClick={() => handleDelete(blog.id)} className="hover:text-red-500" title="Delete">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </MotionTr>
                ))
              )}
            </tbody>
          </table>
        </MotionDiv>
      </div>
    </ClientOnly>
    )
}

export default DashBoardComp;