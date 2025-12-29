import { Check, Shield, Camera, Clock, Fence, DoorOpen, Truck, FileText, Headphones } from "lucide-react";
import GrainOverlay from "@/components/effects/GrainOverlay";
import ScrollReveal from "@/components/effects/ScrollReveal";
import GlowCard from "@/components/effects/GlowCard";
import FloatingElements from "@/components/effects/FloatingElements";

import yardOverview from "@/assets/yard-overview-3.jpg";

const features = [
  {
    icon: Shield,
    title: "24/7 Security Monitoring",
    description: "Round-the-clock surveillance and security personnel to protect your valuable assets.",
  },
  {
    icon: Camera,
    title: "Live Camera Access",
    description: "View your equipment anytime from anywhere with our secure camera feed access.",
  },
  {
    icon: DoorOpen,
    title: "Automated Gate Access",
    description: "Personal access codes for convenient entry and exit at any hour of the day.",
  },
  {
    icon: Fence,
    title: "Barbwire Fencing",
    description: "Complete perimeter protection with commercial-grade security fencing.",
  },
  {
    icon: Clock,
    title: "Flexible Lease Terms",
    description: "Month-to-month or long-term options to fit your business needs.",
  },
  {
    icon: Truck,
    title: "Easy Access Roads",
    description: "Wide, well-maintained roads for easy maneuvering of large equipment.",
  },
  {
    icon: FileText,
    title: "Simple Contracts",
    description: "Straightforward agreements with transparent pricing and no hidden fees.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description: "Professional team available to assist with any storage needs or questions.",
  },
];

const Features = () => {
  return (
    <section className="bg-primary text-primary-foreground section-padding relative overflow-hidden">
      <GrainOverlay opacity={0.03} />
      <FloatingElements />
      
      {/* Background image */}
      <div className="absolute inset-0">
        <img 
          src={yardOverview} 
          alt="Overview of Paddock Parking yard with trucks" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-primary/90" />
      </div>
      
      {/* Ambient glow spots */}
      <div 
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsla(38, 78%, 55%, 0.1) 0%, transparent 60%)",
        }}
      />
      <div 
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsla(0, 0%, 100%, 0.05) 0%, transparent 60%)",
        }}
      />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium mb-4 animate-pulse-slow">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6">
              Premium Security & <span className="text-accent">Amenities</span>
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Our facilities are designed with your equipment's security and your convenience in mind.
            </p>
          </div>
        </ScrollReveal>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} delay={index * 75} direction="scale">
              <GlowCard glowColor="gold" className="h-full">
                <div className="p-6 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 h-full group hover:bg-primary-foreground/10 transition-all duration-300">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-primary-foreground/70 text-sm">{feature.description}</p>
                </div>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={400}>
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-8 flex-wrap justify-center bg-primary-foreground/5 rounded-full px-8 py-4 border border-primary-foreground/10">
              {["Heavy Equipment", "Commercial Trucks", "Trailers", "Containers"].map((item, index) => (
                <div 
                  key={item} 
                  className="flex items-center gap-2 group cursor-default"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center group-hover:bg-accent transition-colors">
                    <Check className="w-3 h-3 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <span className="text-primary-foreground/90 group-hover:text-primary-foreground transition-colors">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Features;
