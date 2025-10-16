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

// ✅ Load ReactQuill dynamically (client-side only)
const ReactQuill = dynamic(
  async () => {
    const RQ = await import("react-quill");
    await import("react-quill/dist/quill.snow.css"); // ✅ CSS only loads on client
    return RQ.default;
  },
  { ssr: false },
);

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

    // ✅ Expose editor instance to parent
    useImperativeHandle(ref, () => ({
      getEditor: () => quillRef.current?.getEditor?.(),
    }));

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

        const apiUrl =
          uploadUrl ?? process.env.NEXT_PUBLIC_BASE_URL + "/upload";

        try {
          const res = await fetch(apiUrl, { method: "POST", body: form });
          if (!res.ok) throw new Error("Upload failed");

          const data = await res.json();
          const url = data?.file?.url || data?.url;
          if (!url) throw new Error("No URL returned from upload");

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

    // ✅ Quill configuration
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
      <div className="relative w-full overflow-hidden rounded-md border border-gray-300 dark:border-gray-700">
        <ReactQuill
          ref={quillRef as unknown as React.LegacyRef<any>} // ✅ TS-safe ref
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
          className="max-h-[500px] min-h-[300px] overflow-y-auto bg-white dark:bg-gray-800"
        />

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
  },
);

QuillEditor.displayName = "QuillEditor";
export default QuillEditor;
