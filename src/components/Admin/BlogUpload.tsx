"use client";

import { useState } from "react";
import api from "@/lib/api";
import { motion } from "framer-motion";
import { Tags, Upload } from "lucide-react";
import dynamic from "next/dynamic";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
import "react-quill/dist/quill.snow.css";

interface BlogForm {
  title: string;
  content: string;
  image: File | null;
  tags: string[];
}

const BlogUploadForm = () => {
  const [form, setForm] = useState<BlogForm>({
    title: "",
    content: "",
    image: null,
    tags: [],
  });
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("content", form.content);
      if (form.image) data.append("image", form.image);
      data.append("tags", JSON.stringify(form.tags));

      await api.post("/blogs", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Blog created successfully!");
      setForm({ title: "", content: "", image: null, tags: [] });
    } catch (err) {
      console.error("Blog creation failed:", err);
      alert("Failed to create blog");
    } finally {
      setLoading(false);
    }
  };

  const addTag = () => {
    if (tagInput && !form.tags.includes(tagInput)) {
      setForm({ ...form, tags: [...form.tags, tagInput] });
      setTagInput("");
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Title */}
      <input
        type="text"
        placeholder="Blog Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
        className="w-full rounded-md border border-gray-300 px-4 py-2 text-sm outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-white"
      />

      {/* Image Upload */}
      <div className="flex items-center gap-2">
        <Upload size={20} className="text-gray-400" />
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setForm({
              ...form,
              image: e.target.files ? e.target.files[0] : null,
            })
          }
          className="w-full text-sm"
        />
      </div>

      {/* Tags */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <Tags size={20} className="text-gray-400" />
          <input
            type="text"
            placeholder="Add a tag"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            className="flex-1 rounded-md border border-gray-300 px-4 py-2 text-sm outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          />
          <button
            type="button"
            onClick={addTag}
            className="bg-primary hover:bg-primary/90 rounded-md px-3 py-1 text-white transition"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {form.tags.map((tag, i) => (
            <span
              key={i}
              className="rounded-md bg-gray-200 px-2 py-1 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Rich Text Editor */}
      <ReactQuill
        theme="snow"
        value={form.content}
        onChange={(val) => setForm({ ...form, content: val })}
        className="h-60 bg-white dark:bg-gray-800 dark:text-white"
      />

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="bg-primary hover:bg-primary/90 w-full rounded-md px-4 py-2 text-white transition disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload Blog"}
      </button>
    </motion.form>
  );
};

export default BlogUploadForm;
