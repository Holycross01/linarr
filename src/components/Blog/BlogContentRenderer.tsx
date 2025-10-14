"use client";

import dynamic from "next/dynamic";
import React from "react";
import { OutputData } from "@editorjs/editorjs";

// dynamic import to avoid SSR issues
const EditorRenderer = dynamic(
  () => import("editorjs-react-renderer").then((mod) => mod.default),
  { ssr: false },
);

interface Props {
  content: OutputData;
}

/**
 * Add link attributes to any <a> inside the HTML string.
 * - target="_blank" and rel="noopener noreferrer" for external links
 * - preserves original HTML otherwise
 */
function addLinkAttributes(html: string): string {
  if (!html) return "";

  // Run only in browser (component is client-only)
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${html}</div>`, "text/html");
    const anchors = doc.querySelectorAll("a");

    anchors.forEach((a) => {
      const href = a.getAttribute("href") ?? "";
      // for http(s) and mailto links, open in new tab and set rel
      if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href)) {
        a.setAttribute("target", "_blank");
        // If rel already present, ensure noopener and noreferrer are included
        const rel = (a.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
        if (!rel.includes("noopener")) rel.push("noopener");
        if (!rel.includes("noreferrer")) rel.push("noreferrer");
        a.setAttribute("rel", rel.join(" "));
      }
    });

    // return inner HTML sans the wrapper div
    const container = doc.body.firstElementChild;
    return container ? container.innerHTML : html;
  } catch (err) {
    // fallback: return original html on any failure
    console.error("addLinkAttributes error:", err);
    return html;
  }
}

const renderers = {
  paragraph: ({ data }: any) => (
    <p
      className="mb-4 leading-relaxed text-gray-800 dark:text-gray-300"
      // Editor.js paragraphs contain HTML strings; we add link attributes before injecting
      dangerouslySetInnerHTML={{ __html: addLinkAttributes(data.text || "") }}
    />
  ),

  header: ({ data }: any) => {
    const level = Math.min(Math.max(Number(data.level) || 2, 1), 6);
    const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;
    return (
      <Tag
        className="mt-6 mb-3 font-bold text-gray-900 dark:text-gray-100"
        dangerouslySetInnerHTML={{ __html: addLinkAttributes(data.text || "") }}
      />
    );
  },

  list: ({ data }: any) => {
    const ListTag = (
      data.style === "ordered" ? "ol" : "ul"
    ) as keyof React.JSX.IntrinsicElements;
    return (
      <ListTag className="mb-4 list-inside list-disc space-y-1 pl-5 text-gray-800 dark:text-gray-300">
        {data.items?.map((item: any, i: number) => {
          // Editor.js list item content might be item.content (HTML) or string
          const html = item.content ?? item;
          return (
            <li
              key={i}
              dangerouslySetInnerHTML={{
                __html: addLinkAttributes(html || ""),
              }}
            />
          );
        })}
      </ListTag>
    );
  },

  quote: ({ data }: any) => (
    <blockquote className="border-primary mb-6 border-l-4 pl-4 text-gray-700 italic dark:text-gray-300">
      <p
        dangerouslySetInnerHTML={{ __html: addLinkAttributes(data.text || "") }}
      />
      {data.caption && (
        <cite className="block text-sm text-gray-500 dark:text-gray-400">
          {data.caption}
        </cite>
      )}
    </blockquote>
  ),
};

export default function BlogContentRenderer({ content }: Props) {
  if (!content || !content.blocks) return null;

  return (
    <div className="prose dark:prose-invert max-w-none">
      <EditorRenderer data={content} renderers={renderers} />
    </div>
  );
}
