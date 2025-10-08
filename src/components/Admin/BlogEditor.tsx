"use client";

import { useEffect, useRef } from "react";
import EditorJS from "@editorjs/editorjs";
import Header from "@editorjs/header";
import List from "@editorjs/list";
import ImageTool from "@editorjs/image";
import LinkTool from "@editorjs/link";
import Quote from "@editorjs/quote";

interface BlogEditorProps {
  onChange?: (data: any) => void;
  initialData?: any;
}

const BlogEditor: React.FC<BlogEditorProps> = ({ onChange, initialData }) => {
  const editorRef = useRef<EditorJS | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return; // 👈 Prevents SSR error

    const editor = new EditorJS({
      holder: "editorjs",
      tools: {
        header: Header,
        list: List,
        quote: Quote,
        linkTool: {
          class: LinkTool,
          config: {
            endpoint: "/api/fetchUrl", // optional: endpoint for link metadata
          },
        },
        image: {
          class: ImageTool,
          config: {
            endpoints: {
              byFile: "/api/upload", // file upload endpoint
              byUrl: "/api/fetchImage", // URL upload endpoint
            },
          },
        },
      },
      data: initialData || {},
      async onChange(api) {
        const data = await api.saver.save();
        onChange?.(data);
      },
    });

    editorRef.current = editor;

    return () => {
      editor.destroy();
      editorRef.current = null;
    };
  }, []);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div
        id="editorjs"
        className="min-h-[400px] text-gray-900 dark:text-white"
      ></div>
    </div>
  );
};

export default BlogEditor;
