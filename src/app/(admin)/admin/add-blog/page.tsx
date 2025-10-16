"use client";

import nextDynamic from "next/dynamic"; // renamed to avoid collision

export const dynamic = "force-dynamic"; // ✅ use the official key
export const fetchCache = "force-no-store";

const BlogUploadForm = nextDynamic(
  () => import("@/components/Admin/BlogUpload"),
  {
    ssr: false,
    loading: () => <p>Loading form...</p>,
  }
);

const AddBlogPage = () => {
  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
        ✍️ Add New Blog
      </h2>
      <BlogUploadForm />
    </div>
  );
};

export default AddBlogPage;
