"use client";

import BlogUploadForm from "@/components/Admin/BlogUpload";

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
