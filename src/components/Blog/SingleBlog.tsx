import { Blog } from "@/types/blog";
import Image from "next/image";
import Link from "next/link";

const SingleBlog = ({ blog }: { blog: Blog }) => {
  const { id, title, content, imageUrl, author, createdAt } = blog;

  return (
    <div className="group shadow-one hover:shadow-two dark:bg-dark dark:hover:shadow-gray-dark relative overflow-hidden rounded-xs bg-white duration-300">
      {/* Blog Cover Image */}
      <Link href={`/blog/${id}`} className="relative block aspect-37/22 w-full">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gray-200">
            <span className="text-sm text-gray-500">No Image</span>
          </div>
        )}
        {/* Tags */}
        {/* {tags && tags.length > 0 && (
          <span className="bg-primary absolute top-6 right-6 z-20 inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium text-white capitalize">
            {tags[0]}
          </span>
        )} */}
      </Link>

      {/* Blog Content */}
      <div className="p-6 sm:p-8 md:px-6 md:py-8 lg:p-8 xl:px-5 xl:py-8 2xl:p-8">
        <h3>
          <Link
            href={`/blog/${id}`}
            className="hover:text-primary dark:hover:text-primary mb-4 block text-xl font-bold text-black sm:text-2xl dark:text-white"
          >
            {title}
          </Link>
        </h3>

        {/* Shortened blog content */}
        <p
          dangerouslySetInnerHTML={{ __html: content }}
          className="border-body-color/10 text-body-color mb-6 line-clamp-3 border-b pb-6 text-base font-medium dark:border-white/10"
        ></p>

        {/* Author + Date */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-8 w-8 overflow-hidden rounded-full">
              <Image
                src={author?.profilePhoto || "/images/blog/author-02.png"}
                alt={author?.username || "Author"}
                fill
                className="object-cover"
              />
            </div>
            <h4 className="text-dark text-sm font-medium dark:text-white">
              {author?.username || "Unknown"}
            </h4>
          </div>

          <div className="inline-block text-right">
            <h4 className="text-dark mb-1 text-sm font-medium dark:text-white">
              Date
            </h4>
            <p className="text-body-color text-xs">
              {createdAt ? new Date(createdAt).toLocaleDateString() : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleBlog;
