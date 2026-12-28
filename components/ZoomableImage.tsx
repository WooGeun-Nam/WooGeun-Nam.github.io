"use client";

import React from "react";
import ImgPrefixed from "./ImgPrefixed";

export type ZoomTarget = { src: string; alt: string };

/** 누르면 크게 보는 16:9 그림 칸. 크게 보는 창은 부모가 띄웁니다. */
export default function ZoomableImage({
  src,
  alt,
  caption,
  onZoom,
}: {
  src: string;
  alt: string;
  caption?: string;
  onZoom: (img: ZoomTarget) => void;
}) {
  return (
    <div className="space-y-1.5">
      <button
        type="button"
        onClick={() => onZoom({ src, alt })}
        className="group relative block w-full aspect-video rounded-xl overflow-hidden bg-slate-950 border border-gray-200 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        <ImgPrefixed
          src={src}
          alt={alt}
          className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
        />
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
          클릭하여 크게 보기
        </span>
      </button>
      {caption && (
        <p className="text-xs font-medium text-gray-500 text-center">{caption}</p>
      )}
    </div>
  );
}
