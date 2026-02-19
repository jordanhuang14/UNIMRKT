import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showDot?: boolean;
  variant?: "light" | "dark";
}

const sizes = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-4xl",
};

export function Logo({ size = "md", showDot = true, variant = "light" }: LogoProps) {
  const uniClass = variant === "dark" ? "text-white" : "text-brand-black";
  const content = (
    <div className={`font-clash font-bold ${sizes[size]} tracking-tight flex items-center`}>
      <span className={uniClass}>UNI</span>
      <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white/90 to-rose-300">MRKT</span>
      {showDot && (
        <span className="w-2 h-2 rounded-full bg-brand-neon ml-1 animate-pulse" aria-hidden />
      )}
    </div>
  );

  return (
    <Link href="/" className="inline-block focus-ring rounded">
      {content}
    </Link>
  );
}
