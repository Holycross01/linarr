"use client";

import dynamic from "next/dynamic";
import { OutputData } from "@editorjs/editorjs";

// Dynamically import the renderer (to avoid SSR issues)
const EditorRenderer = dynamic(
  () => import("editorjs-react-renderer").then((mod) => mod.default),
  { ssr: false },
);

interface Props {
  content: OutputData;
}

const renderers = {
  paragraph: ({ data }: any) => (
    <p className="mb-4 leading-relaxed text-gray-800 dark:text-gray-300">
      {data.text}
    </p>
  ),
  header: ({ data }: any) => {
    const HeadingTag = `h${data.level}` as keyof React.JSX.IntrinsicElements;

    return (
      <HeadingTag className="mt-6 mb-3 font-bold text-gray-900 dark:text-gray-100">
        {data.text}
      </HeadingTag>
    );
  },
  list: ({ data }: any) => {
    const ListTag = data.style === "unordered" ? "ul" : "ol";
    return (
      <ListTag className="mb-4 list-inside list-disc space-y-1 pl-5 text-gray-800 dark:text-gray-300">
        {data.items.map((item: any, i: number) => (
          <li key={i}>{item.content}</li>
        ))}
      </ListTag>
    );
  },
};

export default function BlogContentRenderer({ content }: Props) {
  if (!content || !content.blocks) return null;

  return (
    <div className="prose dark:prose-invert max-w-none">
      <EditorRenderer data={content} renderers={renderers} />
    </div>
  );
}
