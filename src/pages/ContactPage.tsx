import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, Phone, Mail, Clock, MapPin, Send } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import emailjs from '@emailjs/browser';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        organisation: "",
        reason: "Customer Query",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // EmailJS Configuration
    const EMAILJS_SERVICE_ID = 'service_9qd24lj';
    const EMAILJS_TEMPLATE_ID = 'template_7p1b09y';
    const EMAILJS_PUBLIC_KEY = 'seDIJMGlpYyI9tOrw';

    // Initialize EmailJS
    useEffect(() => {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Prepare template parameters for EmailJS
            const templateParams = {
                from_name: formData.name,
                from_email: formData.email,
                phone: formData.phone,
                organisation: formData.organisation,
                reason: formData.reason,
                message: formData.message,
                to_email: 'cogninodetechnologies@gmail.com'
            };

            // Send email using EmailJS
            const response = await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                templateParams,
                EMAILJS_PUBLIC_KEY
            );

            console.log('Email sent successfully:', response);
            toast.success("Message sent successfully! We'll get back to you soon.");

            // Reset form
            setFormData({
                name: "",
                email: "",
                phone: "",
                organisation: "",
                reason: "Customer Query",
                message: ""
            });
        } catch (error: unknown) { // Use unknown for better type safety
            console.error('FAILED...', error);
            // Check if error has text (common in EmailJS)
            const errorMessage = error && typeof error === 'object' && 'text' in error
                ? String(error.text)
                : error instanceof Error
                    ? error.message
                    : "Something went wrong";
            toast.error(`Failed to send: ${errorMessage}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="min-h-screen bg-transparent">
            <Header />

            <section className="pt-32 pb-16 relative">
                {/* Background gradient */}
                <div className="absolute top-0 right-1/2 translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[150px] -z-10" />

                <div className="container mx-auto px-4">
                    {/* Back Button */}
                    <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 group">
                        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
                        {/* Text Content */}
                        {/* Text Content */}
                        <div className="lg:sticky lg:top-32">
                            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium tracking-wider text-primary border border-primary/20 bg-primary/10 mb-6">
                                Get in Touch
                            </span>
                            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                                We are here to <br />
                                <span className="text-gradient">Help You!</span>
                            </h1>
                            <p className="text-xl text-foreground font-medium mb-2">
                                Answer your questions, discuss your unique security challenges, or provide a demo of our AI-powered cybersecurity solutions.
                            </p>

                            <div className="space-y-8 mt-12">
                                <div className="p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm card-glow">
                                    <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                                        <MapPin className="w-5 h-5 text-primary" />
                                        Address
                                    </h3>
                                    <p className="text-muted-foreground">
                                        R Cube Co-Working Space, 4th Floor,<br />
                                        Ayyappa Society Main Road, Madhapur,<br />
                                        Hyderabad, Telangana, India
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <a href="tel:+916302952167" className="p-6 rounded-2xl border border-border bg-card/30 hover:bg-card hover:border-primary/50 transition-all group">
                                        <Phone className="w-6 h-6 text-primary mb-3 group-hover:scale-110 transition-transform" />
                                        <p className="text-sm text-muted-foreground mb-1">Call us at</p>
                                        <p className="text-lg font-bold text-foreground">+91 6302952167</p>
                                    </a>

                                    <a href="mailto: info@cogninodetechnologies.net" className="p-6 rounded-2xl border border-border bg-card/30 hover:bg-card hover:border-primary/50 transition-all group">
                                        <Mail className="w-6 h-6 text-primary mb-3 group-hover:scale-110 transition-transform" />
                                        <p className="text-sm text-muted-foreground mb-1">Email us at</p>
                                        <p className="text-sm font-bold text-foreground break-all">info@cogninodetechnologies.net</p>
                                    </a>
                                </div>

                                {/* Why Contact Us */}
                                <div className="p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-sm">
                                    <h3 className="font-display text-lg font-semibold mb-4 text-primary">Why Contact Us?</h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-2 text-muted-foreground">
                                            <span className="text-primary mt-1">•</span>
                                            Quick and personalized responses
                                        </li>
                                        <li className="flex items-start gap-2 text-muted-foreground">
                                            <span className="text-primary mt-1">•</span>
                                            Consultations for your specific cybersecurity requirements
                                        </li>
                                        <li className="flex items-start gap-2 text-muted-foreground">
                                            <span className="text-primary mt-1">•</span>
                                            Expert guidance on AI-driven protection strategies
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="rounded-3xl border border-border/50 bg-card/40 backdrop-blur-md p-6 md:p-8 lg:p-10 shadow-lg relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

                            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                {/* Name */}
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                                        Name <span className="text-destructive">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                        className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/50"
                                    />
                                </div>

                                {/* Email */}
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-foreground">
                                        Email <span className="text-destructive">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                        className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/50"
                                    />
                                </div>

                                {/* Phone */}
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm font-medium text-foreground">
                                        Phone
                                    </label>
                                    <div className="relative">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-border pr-2">
                                            <span className="text-lg">🇮🇳</span>
                                        </div>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="9876543210"
                                            className="w-full pl-16 px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/50"
                                        />
                                    </div>
                                </div>

                                {/* Company Name */}
                                <div className="space-y-2">
                                    <label htmlFor="organisation" className="text-sm font-medium text-foreground">
                                        Company Name
                                    </label>
                                    <input
                                        type="text"
                                        id="organisation"
                                        name="organisation"
                                        value={formData.organisation}
                                        onChange={handleChange}
                                        placeholder="Enter your company name"
                                        className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/50"
                                    />
                                </div>

                                {/* Message */}
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                                        Message <span className="text-destructive">*</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Enter your message"
                                        required
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/50 resize-none"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    variant="hero"
                                    size="lg"
                                    className="w-full mt-2"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                    <Send className="w-4 h-4 ml-2" />
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Map Section */}
                <div className="container mx-auto px-4 mt-16">
                    <div className="rounded-3xl border border-border/50 overflow-hidden h-[400px] w-full">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1902.123456789!2d78.3892!3d17.4485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI2JzU0LjYiTiA3OMKwMjMnMjEuMSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="CogniNode Technologies Office Location"
                        ></iframe>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ContactPage;
