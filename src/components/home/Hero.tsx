import { Link } from "react-router-dom";
import { Phone, Play, Shield, Clock, MapPin, Camera, ArrowRight } from "lucide-react";
import ParticlesBackground from "@/components/effects/ParticlesBackground";
import GrainOverlay from "@/components/effects/GrainOverlay";
import GeometricShapes from "@/components/effects/GeometricShapes";
import MagneticButton from "@/components/effects/MagneticButton";
import ShimmerButton from "@/components/effects/ShimmerButton";
import ScrollReveal from "@/components/effects/ScrollReveal";

import heroImage from "@/assets/parking-aerial-1.jpg";
import parkingTrucks from "@/assets/parking-trucks.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Full visible background image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={parkingTrucks}
          alt=""
          className="w-full h-full object-cover"
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
      </div>

      {/* Background effects */}
      <ParticlesBackground particleCount={40} color="gold" />
      <GrainOverlay opacity={0.02} />
      <GeometricShapes variant="hero" />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232B4257' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-custom py-16 md:py-24 lg:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="max-w-2xl">
            {/* Trust badge */}
            <ScrollReveal delay={0}>
              <div className="inline-flex items-center gap-3 mb-6 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
                <div className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium text-white">24/7 Camera Surveillance</span>
                </div>
                <div className="w-px h-4 bg-white/30" />
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium text-white">Secure Access</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Headline */}
            <ScrollReveal delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 drop-shadow-lg">
                Phoenix's Premier{" "}
                <span className="text-accent relative">
                  Heavy Equipment
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-accent/30" viewBox="0 0 200 12" preserveAspectRatio="none">
                    <path d="M0,8 Q50,0 100,8 T200,8" stroke="currentColor" strokeWidth="3" fill="none"/>
                  </svg>
                </span> &{" "}
                <span className="text-accent">Commercial Vehicle</span> Storage
              </h1>
            </ScrollReveal>

            {/* Subheadline */}
            <ScrollReveal delay={200}>
              <p className="text-lg md:text-xl text-white/90 mb-8 drop-shadow-md">
                Secure, 24/7 accessible outdoor storage yards for contractors, fleet operators, and businesses across the Phoenix Valley. Three convenient locations to serve you.
              </p>
            </ScrollReveal>

            {/* CTA Buttons */}
            <ScrollReveal delay={300}>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <MagneticButton strength={0.2}>
                  <ShimmerButton to="/contact" size="lg" variant="gold">
                    Book Your Space Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </ShimmerButton>
                </MagneticButton>
                <MagneticButton strength={0.2}>
                  <ShimmerButton href="tel:602-922-3737" size="lg" variant="outline">
                    <Phone className="w-5 h-5" />
                    602-922-3737
                  </ShimmerButton>
                </MagneticButton>
              </div>
            </ScrollReveal>

            {/* Trust indicators */}
            <ScrollReveal delay={400}>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: Shield, text: "24/7 Security" },
                  { icon: Clock, text: "Flexible Terms" },
                  { icon: MapPin, text: "3 Locations" },
                ].map((item, index) => (
                  <div 
                    key={item.text}
                    className="flex items-center gap-2 group cursor-default"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-300 border border-white/20">
                      <item.icon className="w-4 h-4 text-accent group-hover:text-accent-foreground transition-colors" />
                    </div>
                    <span className="text-sm font-medium text-white drop-shadow-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column - Video Placeholder */}
          <ScrollReveal direction="right" delay={200}>
            <div className="relative">
              <div className="aspect-video rounded-2xl bg-primary/5 border border-border overflow-hidden shadow-card group">
                {/* Video placeholder with play button */}
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img 
                      src={heroImage}
                      alt="Paddock Parking aerial view of truck and trailer storage facility"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
                  </div>
                  <button className="relative z-10 w-20 h-20 rounded-full bg-accent flex items-center justify-center shadow-glow hover:scale-110 transition-transform animate-glow-pulse group/play">
                    <Play className="w-8 h-8 text-accent-foreground fill-accent-foreground ml-1 group-hover/play:scale-110 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-card rounded-xl p-4 shadow-card border border-border animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center animate-pulse-slow">
                    <Shield className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-foreground">100%</p>
                    <p className="text-sm text-muted-foreground">Secure Storage</p>
                  </div>
                </div>
              </div>

              {/* Floating accent - top right */}
              <div 
                className="absolute -top-6 -right-6 w-24 h-24 rounded-full animate-float-slow opacity-20"
                style={{
                  background: "radial-gradient(circle, hsl(38, 78%, 55%) 0%, transparent 70%)",
                  animationDelay: "1s",
                }}
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;
