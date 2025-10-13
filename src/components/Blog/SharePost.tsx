"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Twitter,
  Linkedin,
  Link as LinkIcon,
  Share2,
  MessageCircle,
} from "lucide-react";

const BASE_URL =
  process.env.NEXT_PUBLIC_FRONTEND_URL || "https://yourdomain.com";

const SharePost = () => {
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);

  const shareUrl = `${BASE_URL}${pathname}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const socials = [
    {
      name: "Facebook",
      icon: <Facebook className="h-5 w-5" />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      color: "hover:text-blue-600",
    },
    {
      name: "Twitter",
      icon: <Twitter className="h-5 w-5" />,
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}`,
      color: "hover:text-sky-500",
    },
    {
      name: "LinkedIn",
      icon: <Linkedin className="h-5 w-5" />,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      color: "hover:text-blue-700",
    },
    {
      name: "WhatsApp",
      icon: <MessageCircle className="h-5 w-5" />,
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareUrl)}`,
      color: "hover:text-green-600",
    },
  ];

  return (
    <motion.div
      className="flex items-center gap-4"
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-gray-500 transition ${social.color}`}
          title={`Share on ${social.name}`}
        >
          {social.icon}
        </a>
      ))}

      {/* Copy link button */}
      <button
        onClick={handleCopy}
        className="relative text-gray-500 transition hover:text-purple-600"
        title="Copy link"
      >
        {copied ? (
          <motion.span
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-purple-600 px-2 py-1 text-xs text-white"
          >
            Copied!
          </motion.span>
        ) : null}
        <LinkIcon className="h-5 w-5" />
      </button>

      {/* General share (mobile) */}
      {typeof navigator !== "undefined" && (navigator as any).share && (
        <button
          onClick={() =>
            (navigator as any).share({
              title: "Check out this blog post!",
              url: shareUrl,
            })
          }
          className="text-gray-500 transition hover:text-orange-600"
          title="Share"
        >
          <Share2 className="h-5 w-5" />
        </button>
      )}
    </motion.div>
  );
};

export default SharePost;
