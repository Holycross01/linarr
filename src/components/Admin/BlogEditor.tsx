"use client";

import { useEffect, useRef, useState } from "react";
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
  const holderRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [editorId] = useState(
    () => `editorjs-${Math.random().toString(36).substr(2, 9)}`,
  );

  useEffect(() => {
    if (typeof window === "undefined" || !holderRef.current) return;

    let editor: EditorJS | null = null;

    const initEditor = async () => {
      try {
        // Wait a bit to ensure DOM is ready
        await new Promise((resolve) => setTimeout(resolve, 100));

        const holderElement = document.getElementById(editorId);
        if (!holderElement) {
          console.error(`Element with ID "${editorId}" not found`);
          return;
        }

        editor = new EditorJS({
          holder: editorId,
          tools: {
            header: Header,
            list: List,
            quote: Quote,
            linkTool: {
              class: LinkTool,
              config: {
                endpoint: "/api/fetchUrl", // optional metadata endpoint
              },
            },
            image: {
              class: ImageTool,
              config: {
                uploader: {
                  async uploadByFile(file: File) {
                    const formData = new FormData();
                    formData.append("file", file);

                    try {
                      const res = await fetch(
                        `${process.env.NEXT_PUBLIC_BASE_URL}/upload`,
                        {
                          method: "POST",
                          body: formData,
                        },
                      );

                      if (!res.ok) {
                        throw new Error("Upload failed");
                      }

                      const data = await res.json();
                      console.log("Upload response:", data);

                      // EditorJS expects this response shape
                      return {
                        success: 1,
                        file: {
                          url: data?.file?.url, // Cloudinary secure URL
                        },
                      };
                    } catch (err) {
                      console.error("Image upload error:", err);
                      return {
                        success: 0,
                      };
                    }
                  },
                },
              },
            },
          },
          data: initialData || {},
          async onChange(api) {
            try {
              const data = await api.saver.save();
              onChange?.(data);
            } catch (error) {
              console.error("Error saving editor data:", error);
            }
          },
          onReady: () => {
            setIsReady(true);
            editorRef.current = editor;
          },
        });

        await editor.isReady;
      } catch (error) {
        console.error("Error initializing EditorJS:", error);
      }
    };

    initEditor();

    return () => {
      if (editor && typeof editor.destroy === "function") {
        try {
          editor.destroy();
        } catch (error) {
          console.error("Error destroying editor:", error);
        }
      }
      editorRef.current = null;
      setIsReady(false);
    };
  }, [editorId, initialData?.blocks?.length]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      {!isReady && (
        <div className="flex min-h-[400px] items-center justify-center text-gray-500">
          <div className="text-center">
            <div className="mx-auto mb-2 h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"></div>
            Loading Editor...
          </div>
        </div>
      )}
      <div
        ref={holderRef}
        id={editorId}
        className={`min-h-[400px] text-gray-900 dark:text-white ${
          !isReady ? "hidden" : ""
        }`}
      ></div>
    </div>
  );
};

export default BlogEditor;
