import { Button } from "@/components/ui/button";
import { Plus, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "@/data/securityServices";


const SecurityServices = () => {
  // Show only first 3 services on homepage
  const displayedServices = services.slice(0, 3);

  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Security Services</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            AI-driven cybersecurity solutions built to operate at scale for enterprise environments
          </p>
        </div>

        {/* Services Grid - Only 3 services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-500 card-glow"
            >
              {/* Top accent line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient}`} />

              {/* Plus icon */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 z-10">
                <Plus className="w-4 h-4 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>

              {/* Content */}
              <div className="p-6 pt-8">
                <h3 className="font-display text-lg font-semibold mb-3 pr-10 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Image */}
              <div className="h-48 w-full mt-2 overflow-hidden">
                <div className="w-full h-full relative">
                  <div className={`absolute inset-0 bg-gradient-to-t from-card to-transparent z-10`} />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button - Links to All Services page */}
        <div className="flex justify-center mt-12">
          <Link to="/services">
            <Button variant="hero" size="lg" className="group">
              View All Services
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SecurityServices;
