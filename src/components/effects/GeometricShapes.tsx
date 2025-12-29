import { cn } from "@/lib/utils";

interface GeometricShapesProps {
  variant?: "hero" | "section" | "subtle";
  className?: string;
}

const GeometricShapes = ({ variant = "section", className = "" }: GeometricShapesProps) => {
  if (variant === "hero") {
    return (
      <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
        {/* Large glowing orb top right */}
        <div 
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full animate-pulse-slow"
          style={{
            background: "radial-gradient(circle, hsla(38, 78%, 55%, 0.1) 0%, transparent 70%)",
          }}
        />
        
        {/* Floating hexagon */}
        <div 
          className="absolute top-1/4 right-1/4 w-20 h-20 animate-float opacity-20"
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            background: "linear-gradient(135deg, hsl(38, 78%, 55%), hsl(210, 35%, 25%))",
          }}
        />

        {/* Grid dots pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle, hsl(210, 35%, 25%) 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />

        {/* Gradient mesh bottom left */}
        <div 
          className="absolute -bottom-64 -left-64 w-[500px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, hsla(210, 35%, 25%, 0.05) 0%, transparent 60%)",
          }}
        />

        {/* Diagonal lines */}
        <svg className="absolute top-0 left-0 w-full h-full opacity-[0.02]" preserveAspectRatio="none">
          <defs>
            <pattern id="diagonal-lines" patternUnits="userSpaceOnUse" width="40" height="40">
              <line x1="0" y1="40" x2="40" y2="0" stroke="hsl(210, 35%, 25%)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagonal-lines)" />
        </svg>
      </div>
    );
  }

  if (variant === "subtle") {
    return (
      <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
        <div 
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-50"
          style={{
            background: "radial-gradient(circle, hsla(38, 78%, 55%, 0.05) 0%, transparent 70%)",
          }}
        />
        <div 
          className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-50"
          style={{
            background: "radial-gradient(circle, hsla(210, 35%, 25%, 0.05) 0%, transparent 70%)",
          }}
        />
      </div>
    );
  }

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {/* Floating circles */}
      <div 
        className="absolute top-10 left-10 w-32 h-32 rounded-full animate-float opacity-10"
        style={{
          background: "linear-gradient(135deg, hsl(38, 78%, 55%), transparent)",
          animationDelay: "0s",
        }}
      />
      <div 
        className="absolute bottom-20 right-20 w-24 h-24 rounded-full animate-float opacity-10"
        style={{
          background: "linear-gradient(135deg, hsl(210, 35%, 25%), transparent)",
          animationDelay: "1s",
        }}
      />
      
      {/* Abstract triangle */}
      <div 
        className="absolute top-1/2 -right-10 w-40 h-40 animate-float opacity-5"
        style={{
          clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
          background: "hsl(38, 78%, 55%)",
          animationDelay: "2s",
        }}
      />
    </div>
  );
};

export default GeometricShapes;
