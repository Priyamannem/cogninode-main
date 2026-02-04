import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Users, Target, Brain, Lock, Network, Cloud, FileCheck, Search, Lightbulb } from "lucide-react";

const AboutPage = () => {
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
                                Who We Are
                            </span>
                        </div>
                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                            About <span className="text-gradient">CogniNode</span>
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Pioneering AI-driven cybersecurity to safeguard the digital future of enterprises worldwide.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Story, Mission, Vision */}
            <section className="pb-20 relative">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto space-y-12">
                        {/* Story */}
                        <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-8 md:p-12 card-glow">
                            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
                                <Shield className="w-8 h-8 text-primary" />
                                Our Story
                            </h2>
                            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                                CogniNode Technologies was born out of a critical observation: the traditional "walls and moats" approach to cybersecurity was failing in an era of distributed workloads and sophisticated, AI-driven attacks. Our journey began with a small team of passionate security engineers and AI researchers who believed that defense must be as intelligent and adaptive as the threats it faces.
                            </p>
                            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                                From our early days of experimenting with neural networks for anomaly detection, we have grown into a powerhouse of innovation. We've pivoted from reactive patching to proactive, autonomous defense systems. Today, CogniNode stands at the intersection of deep tech and core security, providing resilient infrastructures for enterprises that cannot afford even a second of compromise.
                            </p>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Our mission remains unchanged: to empower organizations with the intelligence needed to navigate the digital frontier safely. We don't just protect data; we protect the trust that fuels the modern digital economy.
                            </p>
                        </div>

                        {/* Mission & Vision */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-8 card-glow">
                                <h3 className="font-display text-2xl font-bold mb-4 flex items-center gap-3">
                                    <Target className="w-6 h-6 text-primary" />
                                    Our Mission
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    To empower organizations globally with cutting-edge AI-powered cybersecurity solutions that detect, prevent, and respond to threats proactively. We strive to stay ahead of the curve by developing proactive defense mechanisms that safeguard critical digital assets and maintain business continuity in an increasingly complex threat landscape. Our commitment is to provide resilient, scalable, and intelligent security frameworks that protect the trust and integrity of the digital economy.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm p-8 card-glow">
                                <h3 className="font-display text-2xl font-bold mb-4 flex items-center gap-3">
                                    <Lightbulb className="w-6 h-6 text-primary" />
                                    Our Vision
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    To be recognized globally as the leading provider of intelligent cybersecurity solutions, helping businesses thrive in a secure digital world. We envision a future where every digital interaction is secure by default, powered by seamless, adaptive, and autonomous security systems that set the global standard for digital protection. Through continuous innovation, we aim to eliminate cyber risks and enable a safer digital future for everyone.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Approach */}
            <section className="py-20 bg-card/30 border-y border-border/50 relative">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                            Our <span className="text-gradient">Approach</span>
                        </h2>
                    </div>
                    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: "Innovation at the Core", desc: "We don't just follow trends; we set them. By leveraging the latest breakthroughs in machine learning, neural networks, and automated threat modeling, we create security systems that are as dynamic as the threats they face. Our R&D team is constantly pushing the boundaries of what's possible, integrating proprietary AI models that can predict and neutralize zero-day vulnerabilities before they can be exploited.", icon: Brain },
                            { title: "Expert Team", desc: "Our strength lies in our people. CogniNode brings together elite cybersecurity specialists, AI researchers, and data scientists with decades of experience across global industries. Our multidisciplinary approach ensures that every solution we build is grounded in real-world security needs and powered by state-of-the-art technology. We are a team of problem-solvers dedicated to securing the digital world.", icon: Users },
                            { title: "Adaptive Solutions", desc: "Our solutions are designed to be fluid and self-learning, evolving in real-time as they encounter new attack vectors. This approach ensures that your defense posture grows stronger with every data point, creating a defensive shield that learns from the global threat landscape. We provide security that doesn't just block known threats but adapts to the unknown, ensuring long-term resilience.", icon: Shield },
                            { title: "Customer-Centric Mindset", desc: "We put our customers at the heart of everything we do, providing tailored security strategies that align with your unique business goals. Our support doesn't end with implementation; we provide continuous monitoring, regular updates, and strategic consulting to ensure your organization remains protected as it grows. Your security is our priority, and we work as an extension of your team.", icon: Target }
                        ].map((item, index) => (
                            <div key={index} className="rounded-2xl border border-border bg-card p-8 hover:border-primary/30 transition-all">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                        <item.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-display text-xl font-bold mb-2">{item.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-20 relative">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                            Core <span className="text-gradient">Values</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Integrity", desc: "We build trust through transparency and ethical practices." },
                            { title: "Innovation", desc: "Continuously exploring and implementing the latest AI technologies." },
                            { title: "Excellence", desc: "Delivering high-quality solutions that exceed expectations." },
                            { title: "Collaboration", desc: "Working hand-in-hand with clients to achieve cybersecurity goals." }
                        ].map((item, index) => (
                            <div key={index} className="rounded-xl border border-border/50 bg-card/30 p-6 hover:bg-card hover:border-primary/30 transition-all text-center">
                                <h3 className="font-display text-lg font-bold mb-2 text-primary">{item.title}</h3>
                                <p className="text-muted-foreground text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Meet the Team Description Update & Content */}
            <section className="py-20 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 z-0 opacity-20">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center" />
                    <div className="absolute inset-0 bg-[#0a192f]/90" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-white">
                            Meet the <span className="text-[#4CD964]">Team</span>
                        </h2>
                        <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
                            Our team consists of experienced cybersecurity professionals, AI engineers, and data analysts who combine expertise and creativity to develop proactive security solutions.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto">
                        <div className="flex flex-col md:flex-row items-center gap-12">
                            {/* Founder Image */}
                            <div className="shrink-0 relative">
                                <div className="w-72 h-72 md:w-80 md:h-80 rounded-[2.5rem] overflow-hidden border-4 border-white/10 shadow-2xl bg-white">
                                    <img
                                        src="/founder-sravan.png"
                                        alt="Maruthi Sravan Reddy"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Founder Text */}
                            <div className="text-center md:text-left">
                                <h3 className="font-display text-4xl md:text-5xl font-bold mb-2 text-white">Maruthi Sravan Reddy</h3>
                                <p className="text-[#00DC82] font-semibold text-lg mb-6 tracking-wide uppercase">FOUNDER</p>
                                <p className="text-gray-400 leading-relaxed text-lg">
                                    Maruthi Sravan Reddy brings extensive experience in cybersecurity, technology leadership, and business transformation. With a deep understanding of enterprise security challenges and AI-driven solutions, he is committed to protecting your digital future.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default AboutPage;
