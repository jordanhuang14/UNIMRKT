"use client";

type BadgeVariant = "default" | "success" | "warning" | "error";
type BadgeSize = "sm" | "md";

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-gray-100 text-gray-600 border border-gray-200",
  success: "bg-brand-neon/10 text-success border border-brand-neon/20",
  warning: "bg-warning/20 text-gray-900 border border-warning/40",
  error: "bg-error/10 text-error border border-error/20",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "text-xs px-2 py-0.5",
  md: "text-sm px-2.5 py-1",
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  size = "md",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </span>
  );
}
