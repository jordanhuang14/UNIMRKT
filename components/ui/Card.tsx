"use client";

interface CardProps {
  children: React.ReactNode;
  padding?: "none" | "sm" | "md";
  hover?: boolean;
  onClick?: () => void;
  className?: string;
}

const paddingClasses = { none: "", sm: "p-4", md: "p-6" };

export function Card({
  children,
  padding = "md",
  hover = false,
  onClick,
  className = "",
}: CardProps) {
  const Component = onClick ? "button" : "div";
  return (
    <Component
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`bg-white rounded-xl border border-gray-200 ${paddingClasses[padding]} ${
        hover ? "hover:shadow-soft transition cursor-pointer" : ""
      } ${className}`}
    >
      {children}
    </Component>
  );
}
