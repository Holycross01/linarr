"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { UploadCloud, XCircle } from "lucide-react";
import api from "@/lib/api";
import BlogEditor from "./BlogEditor";

interface BlogForm {
  title: string;
  description: string;
  content: any;
  coverImage?: string;
}

export default function AddBlogPage() {
  const router = useRouter();
  const [form, setForm] = useState<BlogForm>({
    title: "",
    content: "",
    description: "",
  });
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : "";

  // ✅ Upload to Cloudinary endpoint
  const uploadCoverImage = async (): Promise<string | null> => {
    if (!coverImage) return null;

    const formData = new FormData();
    formData.append("file", coverImage);

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/upload`, {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Image upload failed");
    const data = await res.json();
    return data?.file?.url;
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setCoverImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setCoverImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setCoverImage(null);
    setPreview(null);
  };

  // ✅ Submit the blog
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Please enter a blog title.");
    if (!form.content) return alert("Please write some content.");

    setLoading(true);
    try {
      let imageUrl = null;
      if (coverImage) {
        setUploading(true);
        imageUrl = await uploadCoverImage();
        setUploading(false);
      }

      await api.post(
        "/blogs",
        {
          title: form.title,
          description: form.description,
          content: JSON.stringify(form.content),
          imageUrl,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      alert("✅ Blog uploaded successfully!");
      router.push("/admin/dashboard");
    } catch (err) {
      console.error("Upload failed:", err);
      alert("❌ Failed to upload blog");
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  return (
    <motion.section
      className="mx-auto pb-8"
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
          className="focus:border-primary-500 w-full rounded-md border border-gray-300 px-4 py-2 text-sm outline-none focus:ring-1 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        />

        <textarea
          rows={3}
          placeholder="Short Description about this blog post..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
          className="focus:border-primary-500 w-full rounded-md border border-gray-300 px-4 py-2 text-sm outline-none focus:ring-1 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        />

        {/* 🖼️ Modern Cover Image Upload */}
        <div
          className="hover:border-primary-400 relative flex h-56 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-4 text-center transition dark:border-gray-700 dark:bg-gray-800"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          {!preview ? (
            <>
              <UploadCloud className="mb-3 h-10 w-10 text-gray-400" />
              <p className="text-sm text-gray-500">
                Drag & drop your cover image here
              </p>
              <p className="text-xs text-gray-400">or click to browse</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
            </>
          ) : (
            <motion.div
              className="relative h-full w-full overflow-hidden rounded-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <img
                src={preview}
                alt="Preview"
                className="h-full w-full rounded-lg object-cover"
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 rounded-full bg-black/60 p-1.5 text-white transition hover:bg-black/80"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </motion.div>
          )}
        </div>

        {/* Blog Editor */}
        <BlogEditor
          onChange={(data) => setForm((f) => ({ ...f, content: data }))}
          initialData={form.content}
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || uploading}
          className="bg-primary hover:bg-primary/80 w-full rounded-md px-4 py-2 font-medium text-white transition disabled:opacity-50"
        >
          {loading
            ? "Publishing..."
            : uploading
              ? "Uploading image..."
              : "Publish Blog"}
        </button>
      </form>
    </motion.section>
  );
}
