import { Star, Quote } from "lucide-react";
import ScrollReveal from "@/components/effects/ScrollReveal";
import GlowCard from "@/components/effects/GlowCard";
import GeometricShapes from "@/components/effects/GeometricShapes";

import parkingAerial from "@/assets/parking-aerial-1.jpg";

const testimonials = [
  {
    name: "Mike Rodriguez",
    role: "Fleet Manager, ABC Construction",
    content: "Paddock Parking has been a game-changer for our fleet. The 24/7 access and security gives us peace of mind knowing our equipment is safe.",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "Owner, Johnson Trucking",
    content: "We've been storing our semi-trucks here for 3 years now. The staff is professional, the facility is well-maintained, and the pricing is competitive.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Operations Director, Pacific Contractors",
    content: "The flexible lease terms and multiple locations make it easy to scale our storage needs as our business grows. Highly recommended!",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Blurred background image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={parkingAerial}
          alt=""
          className="w-full h-full object-cover blur-md scale-105 opacity-8"
          style={{ opacity: 0.08 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/98 to-background/95" />
      </div>
      
      <GeometricShapes variant="subtle" />
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              What Our <span className="text-accent">Clients Say</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what business owners and fleet managers say about our storage facilities.
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.name} delay={index * 150} direction="scale">
              <GlowCard className="h-full">
                <div className="relative bg-card rounded-2xl p-8 border border-border h-full group hover:border-accent/30 transition-colors duration-300">
                  {/* Quote Icon */}
                  <div className="absolute -top-4 -left-2 w-12 h-12 rounded-full bg-accent flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                    <Quote className="w-5 h-5 text-accent-foreground" />
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4 mt-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-5 h-5 fill-accent text-accent"
                        style={{
                          animationDelay: `${i * 100}ms`,
                        }}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-foreground mb-6 leading-relaxed italic">"{testimonial.content}"</p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                      <span className="text-primary-foreground font-bold text-lg group-hover:text-accent-foreground transition-colors">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>

                  {/* Decorative corner accent */}
                  <div className="absolute bottom-0 right-0 w-20 h-20 overflow-hidden rounded-br-2xl">
                    <div 
                      className="absolute bottom-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity"
                      style={{
                        background: "radial-gradient(circle at bottom right, hsl(38, 78%, 55%), transparent 70%)",
                      }}
                    />
                  </div>
                </div>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Google Reviews Badge */}
        <ScrollReveal delay={300}>
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-4 bg-secondary rounded-full px-8 py-4 border border-border group hover:border-accent/30 transition-colors duration-300">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 fill-accent text-accent"
                    style={{ animationDelay: `${i * 100}ms` }}
                  />
                ))}
              </div>
              <span className="text-foreground font-medium">4.9 Average Rating on Google</span>
              <div className="w-px h-4 bg-border" />
              <span className="text-muted-foreground text-sm">150+ Reviews</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Testimonials;
