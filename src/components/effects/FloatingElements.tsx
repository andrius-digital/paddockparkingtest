import { cn } from "@/lib/utils";

interface FloatingElementsProps {
  className?: string;
}

const FloatingElements = ({ className = "" }: FloatingElementsProps) => {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {/* Glowing orbs */}
      <div 
        className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-accent animate-float"
        style={{ animationDelay: "0s", animationDuration: "4s" }}
      />
      <div 
        className="absolute top-1/3 right-1/3 w-3 h-3 rounded-full bg-accent/50 animate-float"
        style={{ animationDelay: "1s", animationDuration: "5s" }}
      />
      <div 
        className="absolute bottom-1/4 left-1/3 w-2 h-2 rounded-full bg-primary/30 animate-float"
        style={{ animationDelay: "2s", animationDuration: "6s" }}
      />
      <div 
        className="absolute top-1/2 right-1/4 w-4 h-4 rounded-full bg-accent/30 animate-float"
        style={{ animationDelay: "0.5s", animationDuration: "4.5s" }}
      />
      <div 
        className="absolute bottom-1/3 right-1/2 w-2 h-2 rounded-full bg-primary/20 animate-float"
        style={{ animationDelay: "1.5s", animationDuration: "5.5s" }}
      />
      
      {/* Glowing rings */}
      <div 
        className="absolute top-20 right-32 w-16 h-16 rounded-full border border-accent/20 animate-pulse-slow"
        style={{ animationDelay: "0s" }}
      />
      <div 
        className="absolute bottom-32 left-20 w-24 h-24 rounded-full border border-primary/10 animate-pulse-slow"
        style={{ animationDelay: "1s" }}
      />
    </div>
  );
};

export default FloatingElements;
