"use client";

// Maps next/image requests to the WebP files pre-built in public/img.
// src is "/img/<name>"; the file for each width is "/img/<name>-<width>.webp".
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!src.startsWith("/img/")) return src;
  return `${src}-${width}.webp`;
}
