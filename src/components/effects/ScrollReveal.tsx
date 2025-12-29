import { useEffect, useRef, useState, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
  duration?: number;
  threshold?: number;
}

const ScrollReveal = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 600,
  threshold = 0.1,
}: ScrollRevealProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  const getInitialStyles = () => {
    switch (direction) {
      case "up":
        return { transform: "translateY(40px)", opacity: 0 };
      case "down":
        return { transform: "translateY(-40px)", opacity: 0 };
      case "left":
        return { transform: "translateX(40px)", opacity: 0 };
      case "right":
        return { transform: "translateX(-40px)", opacity: 0 };
      case "scale":
        return { transform: "scale(0.95)", opacity: 0 };
      default:
        return { opacity: 0 };
    }
  };

  const getVisibleStyles = () => ({
    transform: "translateY(0) translateX(0) scale(1)",
    opacity: 1,
  });

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        ...(isVisible ? getVisibleStyles() : getInitialStyles()),
        transition: `all ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: "transform, opacity",
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
