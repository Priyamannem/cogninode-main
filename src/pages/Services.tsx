import { Button } from "@/components/ui/button";
import { Plus, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { services as securityServices } from "@/data/securityServices";
import { services as aiServices } from "@/data/aiServices";

const Services = () => {
    return (
        <div className="min-h-screen bg-transparent">
            <Header />

            {/* Hero Section */}
            <section className="pt-32 pb-16 relative">
                {/* Background gradient */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[150px] -z-10" />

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
                                Complete Solutions
                            </span>
                        </div>
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            All <span className="text-gradient">Security Services</span>
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Explore our comprehensive suite of AI-driven cybersecurity solutions designed to protect your enterprise from modern threats.
                        </p>
                    </div>
                </div>
            </section>

            {/* All Services Grid */}
            <section className="pb-24">
                <div className="container mx-auto px-4">
                    {/* Security Services */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                        {securityServices.map((service, index) => (
                            <div
                                key={`sec-${index}`}
                                className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-500 card-glow animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient}`} />
                                <div className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 z-10">
                                    <Plus className="w-4 h-4 text-primary group-hover:text-primary-foreground transition-colors" />
                                </div>
                                <div className="p-6 pt-8">
                                    <h3 className="font-display text-lg font-semibold mb-3 pr-10 group-hover:text-primary transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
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

                    {/* AI Services Header */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/10 backdrop-blur-sm mb-6">
                            <span className="text-xs font-semibold tracking-widest text-primary uppercase">
                                AI Solutions
                            </span>
                        </div>
                        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                            AI-Powered Services for <span className="text-gradient">Future-Driven Businesses</span>
                        </h2>
                    </div>

                    {/* AI Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {aiServices.map((service, index) => (
                            <div
                                key={`ai-${index}`}
                                className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-500 card-glow animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 z-10">
                                    <Plus className="w-4 h-4 text-primary group-hover:text-primary-foreground transition-colors" />
                                </div>
                                <div className="p-6 pt-8">
                                    <div className="mb-4">
                                        <service.icon className="w-10 h-10 text-primary mb-2" />
                                    </div>
                                    <h3 className="font-display text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-primary text-xs font-medium mb-3">{service.subtitle}</p>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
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

                    {/* CTA Section */}
                    <div className="mt-16 text-center">
                        <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm max-w-2xl mx-auto">
                            <h3 className="font-display text-2xl font-bold mb-4">
                                Need a Custom Solution?
                            </h3>
                            <p className="text-muted-foreground mb-6">
                                Contact us to discuss your specific security requirements and get a tailored solution for your organization.
                            </p>
                            <Link to="/contact">
                                <Button variant="hero" size="lg">
                                    Get Free Consultation
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Services;
