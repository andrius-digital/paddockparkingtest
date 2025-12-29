import { Link } from "react-router-dom";
import { Phone, ArrowRight, Sparkles } from "lucide-react";
import ParticlesBackground from "@/components/effects/ParticlesBackground";
import GrainOverlay from "@/components/effects/GrainOverlay";
import MagneticButton from "@/components/effects/MagneticButton";
import ShimmerButton from "@/components/effects/ShimmerButton";
import ScrollReveal from "@/components/effects/ScrollReveal";

import parkingEntrance from "@/assets/parking-entrance.jpg";

const CTA = () => {
  return (
    <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
      <ParticlesBackground particleCount={30} color="gold" />
      <GrainOverlay opacity={0.03} />
      
      {/* Background image */}
      <div className="absolute inset-0">
        <img 
          src={parkingEntrance} 
          alt="Secure entrance to Paddock Parking facility" 
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-primary/80" />
      </div>
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFFFFF' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Ambient glows */}
      <div 
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none animate-pulse-slow"
        style={{
          background: "radial-gradient(circle, hsla(38, 78%, 55%, 0.15) 0%, transparent 60%)",
        }}
      />
      <div 
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none animate-pulse-slow"
        style={{
          background: "radial-gradient(circle, hsla(0, 0%, 100%, 0.05) 0%, transparent 60%)",
          animationDelay: "1s",
        }}
      />

      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full mb-6 animate-pulse-slow">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Limited Availability</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6">
              Ready to Secure Your <span className="text-accent relative inline-block">
                Equipment?
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-accent/50" viewBox="0 0 200 12" preserveAspectRatio="none">
                  <path d="M0,8 Q50,0 100,8 T200,8" stroke="currentColor" strokeWidth="3" fill="none"/>
                </svg>
              </span>
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
              Join over 2,200 satisfied clients who trust Paddock Parking for their heavy equipment and commercial vehicle storage needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <MagneticButton strength={0.15}>
                <ShimmerButton to="/contact" size="lg" variant="gold">
                  Get Started Today
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </ShimmerButton>
              </MagneticButton>
              <MagneticButton strength={0.15}>
                <a
                  href="tel:602-922-3737"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold rounded-lg border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300 group"
                >
                  <Phone className="w-5 h-5 group-hover:animate-pulse" />
                  Call 602-922-3737
                </a>
              </MagneticButton>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-primary-foreground/60">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-sm">No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: "0.3s" }} />
                <span className="text-sm">Month-to-Month Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" style={{ animationDelay: "0.6s" }} />
                <span className="text-sm">Same-Day Setup</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTA;
