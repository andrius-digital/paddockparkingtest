import { ReactNode, useRef, useState, MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "gold" | "navy" | "white";
}

const GlowCard = ({
  children,
  className = "",
  glowColor = "gold",
}: GlowCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [glowPosition, setGlowPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setGlowPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const glowColors = {
    gold: "38, 78%, 55%",
    navy: "210, 35%, 25%",
    white: "0, 0%, 100%",
  };

  return (
    <div
      ref={ref}
      className={cn(
        "relative rounded-2xl overflow-hidden transition-all duration-300",
        isHovering && "scale-[1.02]",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(400px circle at ${glowPosition.x}px ${glowPosition.y}px, hsla(${glowColors[glowColor]}, 0.15), transparent 40%)`,
          opacity: isHovering ? 1 : 0,
        }}
      />
      
      {/* Border glow */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
        style={{
          boxShadow: `inset 0 0 0 1px hsla(${glowColors[glowColor]}, ${isHovering ? 0.5 : 0.1})`,
          opacity: 1,
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default GlowCard;
