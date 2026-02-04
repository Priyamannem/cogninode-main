import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-4">
        <div className="relative rounded-3xl overflow-hidden bg-[#0F172A] p-12 md:p-16 border border-white/10 shadow-2xl">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-blue-500 blur-3xl opacity-20" />
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-blue-400 blur-3xl opacity-20" />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <Sparkles className="w-4 h-4 text-blue-200" />
              <span className="text-sm font-medium text-blue-100">Become a Part of Us</span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Elevate Your Brand with Next-Gen Innovation?
            </h2>

            <p className="text-blue-100/80 text-lg mb-8">
              Ready to take the next step? Join us now and start transforming your
              vision into reality with expert support.
            </p>

            <Link to="/contact">
              <Button variant="cta" size="xl" className="bg-[hsl(142,76%,36%)] text-white hover:bg-[hsl(142,76%,32%)] border-transparent shadow-xl font-bold">
                Book an Appointment
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
