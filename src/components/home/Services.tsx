import { Link } from "react-router-dom";
import { ArrowRight, Truck, HardHat, Container, Warehouse, Caravan, Wrench } from "lucide-react";
import ScrollReveal from "@/components/effects/ScrollReveal";
import GlowCard from "@/components/effects/GlowCard";
import MagneticButton from "@/components/effects/MagneticButton";
import ShimmerButton from "@/components/effects/ShimmerButton";
import GeometricShapes from "@/components/effects/GeometricShapes";
import parkingAerial2 from "@/assets/parking-aerial-2.jpg";
import dumpTrucks from "@/assets/dump-trucks.jpg";
import parkingTrucks from "@/assets/parking-trucks.jpg";
import yardOverview1 from "@/assets/yard-overview-1.jpg";
import parkingFacilities from "@/assets/parking-facilities.jpg";
import containers from "@/assets/containers.jpg";
import yardOverview2 from "@/assets/yard-overview-2.jpg";

const services = [
  {
    icon: HardHat,
    title: "Heavy Equipment Storage",
    description: "Secure outdoor storage for excavators, bulldozers, cranes, and all types of heavy machinery.",
    path: "/services/heavy-equipment-storage",
    image: dumpTrucks,
  },
  {
    icon: Truck,
    title: "Commercial Vehicle Storage",
    description: "Fleet parking solutions for semi-trucks, box trucks, and commercial vehicles of all sizes.",
    path: "/services/commercial-vehicle-storage",
    image: parkingTrucks,
  },
  {
    icon: Wrench,
    title: "Contractor Storage",
    description: "Dedicated space for contractor equipment, tools, trailers, and construction materials.",
    path: "/services/contractor-storage",
    image: yardOverview1,
  },
  {
    icon: Warehouse,
    title: "Machinery Storage",
    description: "Industrial machinery and manufacturing equipment storage with easy loading access.",
    path: "/services/machinery-storage",
    image: parkingFacilities,
  },
  {
    icon: Container,
    title: "Container Storage",
    description: "Shipping container and storage container parking with ample space for large units.",
    path: "/services/container-storage",
    image: containers,
  },
  {
    icon: Caravan,
    title: "RV & Trailer Storage",
    description: "Safe outdoor parking for RVs, boat trailers, and recreational vehicles.",
    path: "/services/rv-trailer-storage",
    image: yardOverview2,
  },
];

const Services = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Blurred background image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={parkingAerial2}
          alt=""
          className="w-full h-full object-cover blur-lg scale-110 opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/97 to-background" />
      </div>
      
      <GeometricShapes variant="subtle" />
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Storage Solutions for <span className="text-accent">Every Need</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From heavy equipment to commercial fleets, we provide secure, accessible storage tailored to your business requirements.
            </p>
          </div>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 100}>
              <GlowCard className="h-full">
                <Link
                  to={service.path}
                  className="group block bg-card rounded-2xl overflow-hidden border border-border h-full"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                        <service.icon className="w-6 h-6 text-accent-foreground" />
                      </div>
                    </div>
                    
                    {/* Scan line effect on hover */}
                    <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                      <div 
                        className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/10 to-transparent"
                        style={{
                          animation: "scan 1.5s ease-in-out infinite",
                          animationPlayState: "paused",
                        }}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-xl text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <div className="flex items-center gap-2 text-accent font-medium">
                      <span className="relative">
                        Learn More
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={300}>
          <div className="mt-16 text-center">
            <MagneticButton>
              <ShimmerButton to="/contact" size="lg" variant="gold">
                Request a Quote
                <ArrowRight className="w-5 h-5" />
              </ShimmerButton>
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Services;
