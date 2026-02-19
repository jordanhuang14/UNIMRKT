"use client";

type SkeletonVariant = "text" | "circle" | "rectangle";

interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
  className?: string;
}

export function Skeleton({
  variant = "rectangle",
  width,
  height,
  className = "",
}: SkeletonProps) {
  const style: React.CSSProperties = {};
  if (width) style.width = typeof width === "number" ? `${width}px` : width;
  if (height) style.height = typeof height === "number" ? `${height}px` : height;

  const variantClass =
    variant === "circle"
      ? "rounded-full"
      : variant === "text"
        ? "rounded h-4"
        : "rounded-lg";

  return (
    <div
      className={`animate-pulse bg-gray-200 ${variantClass} ${className}`}
      style={style}
      aria-hidden
    />
  );
}
