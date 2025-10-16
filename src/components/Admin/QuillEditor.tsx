"use client";

import React, {
  useRef,
  useMemo,
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import dynamic from "next/dynamic";

let QuillStylesLoaded = false;

// ✅ Load CSS only when window is defined (client-side)
if (typeof window !== "undefined" && !QuillStylesLoaded) {
  import("react-quill-new/dist/quill.snow.css");
  QuillStylesLoaded = true;
}

// ✅ Dynamically import Quill (client-only)
const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <p>Loading editor...</p>,
});

interface QuillEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  uploadUrl?: string;
}

const QuillEditor = forwardRef<any, QuillEditorProps>(
  ({ value, onChange, placeholder = "Write your blog...", uploadUrl }, ref) => {
    const quillRef = useRef<any>(null);
    const [editor, setEditor] = useState<any>(null);

    useImperativeHandle(ref, () => ({
      getEditor: () => quillRef.current?.getEditor?.(),
    }));

    useEffect(() => {
      if (quillRef.current && !editor) {
        setEditor(quillRef.current.getEditor?.());
      }
    }, [quillRef, editor]);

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

        const apiUrl =
          uploadUrl ?? process.env.NEXT_PUBLIC_BASE_URL + "/upload";

        try {
          const res = await fetch(apiUrl, { method: "POST", body: form });
          if (!res.ok) throw new Error("Upload failed");

          const data = await res.json();
          const url = data?.file?.url || data?.url;
          if (!url) throw new Error("No URL returned");

          const range = editor?.getSelection(true);
          if (range) {
            editor.insertEmbed(range.index, "image", url);
            editor.setSelection(range.index + 1);
          } else {
            editor.insertEmbed(editor.getLength() - 1, "image", url);
          }
        } catch (err) {
          console.error("Image upload error:", err);
          alert("Image upload failed");
        }
      };
    };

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
      [editor]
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
      <div className="relative w-full overflow-hidden rounded-md border border-gray-300 dark:border-gray-700">
        {React.createElement(ReactQuill as any, {
          ref: quillRef,
          theme: "snow",
          value,
          onChange,
          modules,
          formats,
          placeholder,
          className:
            "max-h-[500px] min-h-[300px] overflow-y-auto bg-white dark:bg-gray-800",
        })}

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
);

QuillEditor.displayName = "QuillEditor";
export default QuillEditor;
