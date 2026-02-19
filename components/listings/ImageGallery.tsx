"use client";

import { useState } from "react";
import Image from "next/image";

interface ImageGalleryProps {
  images: string[];
  title: string;
}

export function ImageGallery({ images, title }: ImageGalleryProps) {
  const [selected, setSelected] = useState(0);
  const list = images.length > 0 ? images : ["/images/placeholder.svg"];

  return (
    <div className="space-y-2">
      <div className="aspect-square relative bg-gray-100 rounded-xl overflow-hidden">
        <Image
          src={list[selected]!.startsWith("http") ? list[selected]! : "/images/placeholder.svg"}
          alt={`${title} - image ${selected + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          unoptimized={list[selected]?.startsWith("http")}
        />
      </div>
      {list.length > 1 && (
        <div className="flex gap-2 overflow-auto">
          {list.map((src, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(i)}
              className={`shrink-0 w-16 h-16 relative rounded-lg overflow-hidden border-2 ${
                selected === i ? "border-brand-neon" : "border-transparent"
              }`}
            >
              <Image
                src={src.startsWith("http") ? src : "/images/placeholder.svg"}
                alt=""
                fill
                className="object-cover"
                unoptimized={src.startsWith("http")}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
