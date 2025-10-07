"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import api from "@/lib/api";
import BlogEditor from "./BlogEditor"; // ✅ using your external blog editor

interface BlogForm {
  title: string;
  content: any;
}

export default function AddBlogPage() {
  const router = useRouter();
  const [form, setForm] = useState<BlogForm>({
    title: "",
    content: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Please enter a blog title.");
    if (!form.content) return alert("Please write some content.");

    setLoading(true);
    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("content", JSON.stringify(form.content));

      await api.post("/blogs", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Blog uploaded successfully!");
      router.push("/admin/dashboard");
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Failed to upload blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      className="mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <input
          type="text"
          placeholder="Blog Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        />

        {/* ✅ Blog Editor */}
        <BlogEditor
          onChange={(data) => setForm((f) => ({ ...f, content: data }))}
          initialData={form.content}
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="bg-primary hover:bg-primary/90 w-full rounded-md px-4 py-2 text-white transition disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Publish Blog"}
        </button>
      </form>
    </motion.section>
  );
}
