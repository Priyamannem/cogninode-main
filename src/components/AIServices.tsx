import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/aiServices";
import { Link } from "react-router-dom";



const AIServices = () => {
  // Show only first 3 services on homepage
  const displayedServices = services.slice(0, 3);

  return (
    <section className="py-24 relative bg-card/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium tracking-wider text-muted-foreground border border-border mb-4">
            Services
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            AI-Powered Services for
            <br />
            <span className="text-gradient">Future-Driven Businesses</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Our cutting-edge AI solutions are designed to transform businesses,
            enhance efficiency, and drive innovation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {displayedServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group relative rounded-2xl border bg-card overflow-hidden transition-all duration-500 card-glow ${service.featured
                  ? "border-primary/50 shadow-lg shadow-primary/10"
                  : "border-border hover:border-primary/30"
                  }`}
              >
                {/* Icon */}
                <div className="absolute top-4 right-4 z-10">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${service.featured
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/10 text-primary"
                    }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold mb-1">
                    {service.title}
                  </h3>
                  <p className="text-primary text-sm mb-3">{service.subtitle}</p>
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
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-12">
          <Link to="/ai-services">
            <Button variant="hero" size="lg" className="group">
              View All AI Services
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AIServices;
