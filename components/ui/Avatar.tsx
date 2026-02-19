"use client";

import Image from "next/image";

type AvatarSize = "sm" | "md" | "lg";

const sizeClasses: Record<AvatarSize, string> = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-lg",
};

interface AvatarProps {
  src: string | null | undefined;
  alt: string;
  size?: AvatarSize;
  fallback?: string;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((s) => s[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function Avatar({ src, alt, size = "md", fallback }: AvatarProps) {
  const initials = fallback ? getInitials(fallback) : alt.slice(0, 2).toUpperCase();

  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        width={size === "sm" ? 32 : size === "md" ? 40 : 56}
        height={size === "sm" ? 32 : size === "md" ? 40 : 56}
        className={`rounded-full object-cover ${sizeClasses[size]}`}
      />
    );
  }

  return (
    <div
      className={`rounded-full bg-gray-200 text-brand-black flex items-center justify-center font-medium ${sizeClasses[size]}`}
      aria-hidden
    >
      {initials}
    </div>
  );
}
