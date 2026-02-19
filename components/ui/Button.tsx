"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { LoadingSpinner } from "./LoadingSpinner";

type ButtonVariant = "primary" | "secondary" | "neon" | "coral" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-black text-brand-white hover:bg-gray-900 font-space font-medium transition-all duration-200 relative overflow-hidden after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-gradient-to-r after:from-indigo-300 after:via-white/90 after:to-rose-300",
  secondary: "bg-gray-100 text-brand-black hover:bg-gray-200 font-space font-medium",
  neon: "bg-brand-neon text-brand-black hover:bg-success font-space font-semibold",
  coral: "bg-brand-coral text-white hover:bg-error font-space font-semibold",
  ghost: "bg-transparent hover:bg-gray-100 text-gray-600 hover:text-brand-black font-space font-medium",
  outline:
    "border-2 border-brand-black text-brand-black hover:bg-brand-black hover:text-white font-space font-medium transition-all duration-200",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm rounded-lg",
  md: "px-6 py-3 text-base rounded-lg",
  lg: "px-6 py-3 text-lg rounded-lg",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      type = "button",
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={`
          inline-flex items-center justify-center gap-2
          transition-all duration-200 ease-out
          disabled:opacity-50 disabled:cursor-not-allowed
          focus-ring
          ${variantStyles[variant]} ${sizeStyles[size]} ${className}
        `}
        {...props}
      >
        {loading ? <LoadingSpinner size="sm" /> : null}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
