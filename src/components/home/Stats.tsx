import { useEffect, useState, useRef } from "react";
import GrainOverlay from "@/components/effects/GrainOverlay";
import ScrollReveal from "@/components/effects/ScrollReveal";

import parkingAerial from "@/assets/parking-aerial-2.jpg";

const stats = [
  { value: 2200, suffix: "+", label: "Clients Served", description: "Happy customers" },
  { value: 3, suffix: "", label: "Secure Locations", description: "Across Phoenix" },
  { value: 100, suffix: "%", label: "Satisfaction Rate", description: "5-star reviews" },
  { value: 24, suffix: "/7", label: "Access & Support", description: "Always available" },
];

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    stats.forEach((stat, index) => {
      const duration = 2000;
      const steps = 60;
      const increment = stat.value / steps;
      let current = 0;
      const stepTime = duration / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.value) {
          current = stat.value;
          clearInterval(timer);
        }
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[index] = Math.floor(current);
          return newCounts;
        });
      }, stepTime);

      return () => clearInterval(timer);
    });
  }, [isVisible]);

  return (
    <section ref={ref} className="bg-secondary section-padding relative overflow-hidden">
      <GrainOverlay opacity={0.02} />
      
      {/* Background image */}
      <div className="absolute inset-0">
        <img 
          src={parkingAerial} 
          alt="Aerial view of Paddock Parking facility" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/95 to-secondary" />
      </div>
      
      {/* Background decoration */}
      <div 
        className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent"
      />
      <div 
        className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
      />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 100} direction="scale">
              <div className="text-center group">
                <div className="relative inline-block">
                  {/* Glow effect behind number */}
                  <div 
                    className="absolute inset-0 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"
                    style={{
                      background: "radial-gradient(circle, hsl(38, 78%, 55%), transparent)",
                    }}
                  />
                  <div className="stat-number mb-2 relative">
                    <span className="tabular-nums">{counts[index].toLocaleString()}</span>
                    <span className="text-accent">{stat.suffix}</span>
                  </div>
                </div>
                <p className="text-foreground font-heading font-semibold mb-1">{stat.label}</p>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
                
                {/* Decorative underline */}
                <div className="mt-4 mx-auto w-12 h-0.5 bg-accent/30 group-hover:w-20 group-hover:bg-accent transition-all duration-300" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
