"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

// ✅ Dynamic import to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

interface QuillEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  uploadUrl?: string;
}

export default function QuillEditor({
  value,
  onChange,
  placeholder = "Write your blog...",
  uploadUrl,
}: QuillEditorProps) {
  const quillRef = useRef<any>(null);
  const [editor, setEditor] = useState<any>(null);

  // ✅ Set editor once mounted
  useEffect(() => {
    if (quillRef.current && !editor) {
      setEditor(quillRef.current.getEditor?.());
    }
  }, [quillRef, editor]);

  // ✅ Image upload handler
  const imageHandler = async () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;

      const form = new FormData();
      form.append("file", file);

      const apiUrl = uploadUrl ?? process.env.NEXT_PUBLIC_BASE_URL + "/upload";

      try {
        const res = await fetch(apiUrl, { method: "POST", body: form });
        if (!res.ok) throw new Error("Upload failed");

        const data = await res.json();
        const url = data?.file?.url;
        if (!url) throw new Error("No URL returned from upload");

        // ✅ Ensure editor and selection exist
        const range = editor?.getSelection(true);
        if (range) {
          editor.insertEmbed(range.index, "image", url);
          editor.setSelection(range.index + 1);
        } else {
          // fallback: insert at end
          editor.insertEmbed(editor.getLength() - 1, "image", url);
        }
      } catch (err) {
        console.error("Image upload error:", err);
        alert("Image upload failed");
      }
    };
  };

  // ✅ Toolbar & formatting options
  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["blockquote", "code-block"],
          [{ align: [] }],
          ["link", "image"],
          ["clean"],
        ],
        handlers: { image: imageHandler },
      },
      clipboard: { matchVisual: false },
    }),
    [editor],
  );

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "blockquote",
    "code-block",
    "list",
    "bullet",
    "indent",
    "link",
    "image",
    "align",
  ];

  return (
    <div className="relative w-full max-w-full overflow-hidden rounded-md border border-gray-300 dark:border-gray-700">
      <ReactQuill
        ref={quillRef as any} // 🧩 safe cast for dynamic import
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        className="max-h-[500px] min-h-[300px] overflow-y-auto bg-white break-words dark:bg-gray-800"
      />

      {/* Small padding fix so content doesn’t hit the bottom edge */}
      <style jsx global>{`
        .ql-container {
          font-size: 15px;
          line-height: 1.6;
          border: none !important;
        }
        .ql-editor {
          overflow-wrap: break-word;
          word-wrap: break-word;
          white-space: pre-wrap;
          min-height: 280px;
          padding-bottom: 2rem;
        }
      `}</style>
    </div>
  );
}
