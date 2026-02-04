import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  // Generate random stars
  const stars = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 3,
    size: Math.random() * 2 + 1,
  }));

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background removed - using GlobalBackground */}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent z-1" />

      {/* Gold glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 rounded-full blur-[120px] z-1" />

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center text-center">
        <div className="max-w-4xl w-full">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 backdrop-blur-sm mb-8 animate-fade-in-up">
            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
              Where Cybersecurity Meets AI
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-8xl font-bold leading-tight mb-7 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Cognitive Defense. <br />
            <span className="text-gradient">Intelligent Nodes.</span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Empowering your digital future with intelligent, AI-driven cybersecurity.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link to="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 rounded-full transition-all duration-300 shadow-lg shadow-primary/20">
                Get Started
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" className="border-primary/50 hover:border-primary text-primary font-bold px-8 py-6 rounded-full transition-all duration-300">
                Explore Our Services
              </Button>
            </Link>
          </div>

          {/* Scroll Indicator */}
          <a
            href="#about"
            className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-primary/30 hover:border-primary transition-colors duration-300 animate-float"
          >
            <ChevronDown className="w-5 h-5 text-primary" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
