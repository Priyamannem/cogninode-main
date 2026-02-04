import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { services } from "@/data/aiServices";

const AIServicesPage = () => {
    return (
        <div className="min-h-screen bg-transparent">
            <Header />

            {/* Hero Section */}
            <section className="pt-32 pb-16 relative">
                {/* Background gradient */}
                <div className="absolute top-0 right-1/2 translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[150px] -z-10" />

                <div className="container mx-auto px-4">
                    {/* Back Button */}
                    <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 group">
                        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>

                    {/* Page Header */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 backdrop-blur-sm mb-6">
                            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
                                AI Solutions
                            </span>
                        </div>
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            AI-Powered <span className="text-gradient">Services</span>
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Transform your business with our comprehensive suite of cutting-edge AI technologies and automation solutions.
                        </p>
                    </div>
                </div>
            </section>

            {/* All AI Services Grid */}
            <section className="pb-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service, index) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={index}
                                    className={`group relative rounded-2xl border bg-card overflow-hidden transition-all duration-500 card-glow animate-fade-in-up ${service.featured
                                        ? "border-primary/50 shadow-lg shadow-primary/10"
                                        : "border-border hover:border-primary/30"
                                        }`}
                                    style={{ animationDelay: `${index * 0.1}s` }}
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

                    {/* CTA Section */}
                    <div className="mt-16 text-center">
                        <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm max-w-2xl mx-auto">
                            <h3 className="font-display text-2xl font-bold mb-4">
                                Ready to Innovate?
                            </h3>
                            <p className="text-muted-foreground mb-6">
                                Let's discuss how our AI solutions can address your specific business challenges and drive growth.
                            </p>
                            <Button variant="hero" size="lg">
                                Start Your AI Journey
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default AIServicesPage;
