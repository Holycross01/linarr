"use client";

import { useEffect, useState } from "react";
import SharePost from "@/components/Blog/SharePost";
// import TagButton from "@/components/Blog/TagButton";
import Image from "next/image";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import { Blog } from "@/types/blog";

const BlogDetailsPage = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchBlog = async () => {
      try {
        const res = await api.get(`/blogs/${id}`);
        setBlog(res.data);
      } catch (err) {
        console.error("Failed to fetch blog details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <section className="pt-12 pb-[120px]">
        <div className="container animate-pulse">
          <div className="mx-auto w-full px-4 lg:w-8/12">
            <div className="mb-6 h-8 w-3/4 rounded bg-gray-300 dark:bg-gray-700"></div>
            <div className="mb-4 h-4 w-1/3 rounded bg-gray-300 dark:bg-gray-700"></div>
            <div className="mb-6 h-60 w-full rounded bg-gray-300 dark:bg-gray-700"></div>
            <div className="space-y-4">
              <div className="h-4 rounded bg-gray-300 dark:bg-gray-700"></div>
              <div className="h-4 rounded bg-gray-300 dark:bg-gray-700"></div>
              <div className="h-4 rounded bg-gray-300 dark:bg-gray-700"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!blog) {
    return (
      <section className="pt-12 pb-[120px]">
        <div className="container text-center">
          <p className="text-lg font-semibold text-red-500">Blog not found.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-12 pb-[120px]">
      <div className="container">
        <div className="-mx-4 flex flex-wrap justify-center">
          <div className="w-full px-4 lg:w-8/12">
            <div>
              <h2 className="mb-8 text-3xl leading-tight font-bold text-black sm:text-4xl dark:text-white">
                {blog.title}
              </h2>

              {/* Author + Date */}
              <div className="border-body-color/10 mb-10 flex flex-wrap items-center justify-between border-b pb-4 dark:border-white/10">
                <div className="mb-5 flex items-center">
                  <div className="relative mr-4 h-10 w-10 overflow-hidden rounded-full">
                    <Image
                      src={
                        blog.author.profilePhoto || "/images/blog/author-02.png"
                      }
                      alt={blog.author.username}
                      fill
                    />
                  </div>
                  <div>
                    <span className="text-body-color text-base font-medium">
                      By <span>{blog.author.username}</span>
                    </span>
                  </div>
                </div>
                <p className="text-body-color text-base font-medium">
                  {new Date(blog.createdAt).toDateString()}
                </p>
              </div>

              <p className="mb-5">{blog?.description}</p>
              {/* Cover Image */}
              {blog.imageUrl && (
                <div className="mb-10 w-full overflow-hidden rounded-sm">
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={blog.imageUrl}
                      alt={blog.title}
                      fill
                      className="object-cover object-center"
                    />
                    {/* <img src={blog.imageUrl} alt={blog.title} /> */}
                  </div>
                </div>
              )}

              {/* Blog Content */}
              <div
                className="prose dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />

              {/* Tags + Share */}
              <div className="items-center justify-between sm:flex">
                {/* <div className="mb-5">
                  <h4 className="text-body-color mb-3 text-sm font-medium">
                    Popular Tags :
                  </h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {blog.tags.map((tag, i) => (
                      <TagButton key={i} text={tag} />
                    ))}
                  </div>
                </div> */}
                <div className="mt-6 mb-5">
                  <h5 className="text-body-color mb-3 text-sm font-medium">
                    Share this post :
                  </h5>
                  <div className="flex items-center sm:justify-end">
                    <SharePost />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetailsPage;
