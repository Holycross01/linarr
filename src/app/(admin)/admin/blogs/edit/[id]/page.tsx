"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { UploadCloud, XCircle } from "lucide-react";
import api from "@/lib/api";
// import QuillEditor from "@/components/Admin/QuillEditor";
import dynamic from "next/dynamic";
// import BlogEditor from "./QuillEditor";


const QuillEditor  = dynamic(() => import("@/components/Admin/QuillEditor"), {
  ssr: false,
  loading: () => <p>Loading editor...</p>,
});


interface BlogForm {
  title: string;
  description: string;
  content: string;
  coverImage?: string;
}

export default function EditBlogPage() {
  const router = useRouter();
  const params = useParams();
  const blogId = params?.id as string;

  const [form, setForm] = useState<BlogForm>({
    title: "",
    description: "",
    content: "",
    coverImage: "",
  });

  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch existing blog details
  useEffect(() => {
    if (!blogId) return;
    const fetchBlog = async () => {
      try {
        const { data } = await api.get(`/blogs/${blogId}`);
        setForm({
          title: data.title,
          description: data.description ?? "",
          content: data.content ?? "",
          coverImage: data.imageUrl ?? "",
        });
        if (data.imageUrl) setPreview(data.imageUrl);
      } catch (err) {
        console.error("Failed to fetch blog", err);
        alert("❌ Could not load blog details.");
      }
    };
    fetchBlog();
  }, [blogId]);

  // cleanup preview URL on unmount
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setCoverFile(file);
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setCoverFile(file);
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const handleRemoveImage = () => {
    if (preview && preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    setCoverFile(null);
    setPreview(null);
    setForm((f) => ({ ...f, coverImage: "" }));
  };

  const uploadCoverImage = async (): Promise<string | null> => {
    if (!coverFile) return form.coverImage || null;
    const formData = new FormData();
    formData.append("file", coverFile);

    const { data } = await api.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    console.log(data);

    const url = data?.file?.url ?? data?.file?.url ?? null;
    return url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Please enter a blog title.");
    if (!form.content || !form.content.trim())
      return alert("Please write some content.");

    setLoading(true);
    try {
      let imageUrl = form.coverImage || "";

      if (coverFile) {
        setUploading(true);
        imageUrl = (await uploadCoverImage()) || "";
        setUploading(false);
      }

      await api.patch(
        `/blogs/${blogId}`,
        {
          title: form.title,
          description: form.description,
          content: form.content,
          imageUrl,
        },
        {
          headers: { "Content-Type": "application/json" },
        },
      );

      alert("✅ Blog updated successfully!");
      router.push("/admin/dashboard");
    } catch (err: any) {
      console.error("Update failed:", err);
      const msg =
        err?.response?.data?.message ?? err?.message ?? "Unknown error";
      alert("❌ Failed to update blog: " + msg);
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
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
          ✏️ Edit Blog
        </h2>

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
          placeholder="Short Description..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="focus:border-primary-500 w-full rounded-md border border-gray-300 px-4 py-2 text-sm outline-none focus:ring-1 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        />

        {/* Cover Image */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className={`group relative flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed ${
            preview
              ? "border-transparent bg-transparent"
              : "border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-800"
          } hover:border-primary-400 overflow-hidden transition-all hover:bg-gray-100 dark:hover:bg-gray-700`}
        >
          {!preview ? (
            <>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center text-center"
              >
                <UploadCloud className="group-hover:text-primary-500 mb-3 h-10 w-10 text-gray-400 transition group-hover:scale-110" />
                <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  Drag & drop your cover image
                </p>
                <p className="mt-1 text-xs text-gray-400">or click to browse</p>
              </motion.div>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
            </>
          ) : (
            <motion.div
              className="relative h-full w-full overflow-hidden rounded-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={preview}
                alt="Cover Preview"
                className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/30"></div>

              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/70 px-2 py-1 text-xs text-white opacity-0 transition-all group-hover:opacity-100 hover:bg-black"
              >
                <XCircle className="h-4 w-4" />
                Remove
              </button>
            </motion.div>
          )}
        </div>

        {/* Blog Editor */}
        <QuillEditor
          onChange={(data) => setForm((f) => ({ ...f, content: data }))}
          value={form.content}
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || uploading}
          className="bg-primary hover:bg-primary/80 mt-9 w-full rounded-md px-4 py-2 font-medium text-white transition disabled:opacity-50"
        >
          {loading
            ? "Updating..."
            : uploading
              ? "Uploading image..."
              : "Update Blog"}
        </button>
      </form>
    </motion.section>
  );
}
