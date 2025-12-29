import { Link } from "react-router-dom";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  className?: string;
  size?: "default" | "lg";
  variant?: "gold" | "outline";
  onClick?: () => void;
}

const ShimmerButton = ({
  children,
  to,
  href,
  className = "",
  size = "default",
  variant = "gold",
  onClick,
}: ShimmerButtonProps) => {
  const sizeClasses = size === "lg" ? "px-8 py-4 text-lg" : "px-6 py-3";
  
  const variantClasses = variant === "gold" 
    ? "bg-accent text-accent-foreground hover:bg-accent/90 shadow-button hover:shadow-glow"
    : "border-2 border-white text-white hover:bg-white hover:text-primary bg-white/10 backdrop-blur-sm";

  const baseClasses = cn(
    "relative inline-flex items-center justify-center gap-2 font-semibold rounded-lg overflow-hidden transition-all duration-300 group",
    sizeClasses,
    variantClasses,
    className
  );

  const shimmerElement = (
    <span className="absolute inset-0 overflow-hidden rounded-lg">
      <span 
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer"
        style={{ animationDuration: "1.5s" }}
      />
    </span>
  );

  const content = (
    <>
      {shimmerElement}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {content}
    </button>
  );
};

export default ShimmerButton;
