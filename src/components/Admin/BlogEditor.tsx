"use client";

import { useEffect, useRef, useState } from "react";

interface BlogEditorProps {
  onChange?: (data: any) => void;
  initialData?: any;
}

const BlogEditor: React.FC<BlogEditorProps> = ({ onChange, initialData }) => {
  const editorRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [editorId] = useState(
    () => `editorjs-${Math.random().toString(36).substr(2, 9)}`,
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    let editor: any = null;

    const initEditor = async () => {
      try {
        const EditorJS = (await import("@editorjs/editorjs")).default;
        const Header = (await import("@editorjs/header")).default;
        const List = (await import("@editorjs/list")).default;
        const Quote = (await import("@editorjs/quote")).default;
        const LinkTool = (await import("@editorjs/link")).default;
        const ImageTool = (await import("@editorjs/image")).default;

        const holderElement = document.getElementById(editorId);
        if (!holderElement) return;

        editor = new EditorJS({
          holder: editorId,
          tools: {
            header: Header,
            list: List,
            quote: Quote,
            linkTool: {
              class: LinkTool,
              config: {
                endpoint: "/api/fetchUrl",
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
                        `${process.env.NEXT_PUBLIC_BASE_URL}upload`,
                        {
                          method: "POST",
                          body: formData,
                        },
                      );

                      if (!res.ok) {
                        throw new Error("Upload failed");
                      }

                      const data = await res.json();
                      return {
                        success: 1,
                        file: { url: data?.file?.url },
                      };
                    } catch (err) {
                      console.error("Image upload error:", err);
                      return { success: 0 };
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
            } catch (err) {
              console.error("Error saving data:", err);
            }
          },
          onReady: () => {
            setIsReady(true);
            editorRef.current = editor;
          },
        });

        await editor.isReady;
      } catch (error) {
        console.error("Editor init error:", error);
      }
    };

    initEditor();

    return () => {
      if (editor && typeof editor.destroy === "function") {
        editor.destroy();
      }
      editorRef.current = null;
      setIsReady(false);
    };
  }, [editorId, initialData]);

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
        id={editorId}
        className={`min-h-[400px] text-gray-900 dark:text-white ${!isReady ? "hidden" : ""}`}
      />
    </div>
  );
};

export default BlogEditor;
