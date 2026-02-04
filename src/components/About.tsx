const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-secondary/50 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000"
                alt="AI Cybersecurity"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>

            {/* Floating Stats or Element */}
            <div className="absolute -bottom-6 -right-6 bg-card/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl animate-float hidden md:block">
              <div className="text-3xl font-bold text-primary mb-1">99.9%</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Threat Detection</div>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-widest mb-6">
              Our Expertise
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Pioneering <span className="text-gradient">Intelligent</span> Security
            </h2>

            <div className="space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                We specialize in{" "}
                <span className="text-white font-medium">AI-driven cybersecurity solutions</span>{" "}
                that help organizations safeguard their networks, applications, and data with unprecedented precision.
              </p>

              <p className="text-muted-foreground text-lg leading-relaxed">
                By combining advanced machine learning analytics with robust security engineering, we deliver
                accurate threat detection and autonomous response capabilities that evolve in real-time.
              </p>

              <p className="text-muted-foreground text-lg leading-relaxed">
                Our technology is architected to operate at global scale, meeting the most rigorous security and
                compliance requirements of enterprise and high-assurance environments.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-medium">AI-Powered</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                <span className="text-sm font-medium">Cloud Native</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span className="text-sm font-medium">Real-time Response</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Section */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all card-glow group">
            <h3 className="font-display text-2xl font-bold mb-4 text-primary flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-2">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
              Our Mission
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To empower organizations globally with cutting-edge AI-powered cybersecurity solutions that detect, prevent, and respond to threats proactively. We strive to stay ahead of the curve by developing proactive defense mechanisms that safeguard critical digital assets and maintain business continuity in an increasingly complex threat landscape.
            </p>
          </div>
          <div className="p-8 rounded-2xl border border-white/10 bg-card/50 backdrop-blur-sm hover:border-secondary/30 transition-all card-glow group">
            <h3 className="font-display text-2xl font-bold mb-4 text-secondary flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              Our Vision
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              To be recognized globally as the leading provider of intelligent cybersecurity solutions, helping businesses thrive in a secure digital world. We envision a future where every digital interaction is secure by default, powered by seamless, adaptive, and autonomous security systems that set the global standard for digital protection.
            </p>
          </div>
        </div>

        {/* Our Approach Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl font-bold mb-4">
              Our <span className="text-gradient">Approach</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Innovation at the Core",
                desc: "We don't just follow trends; we set them. By leveraging the latest breakthroughs in machine learning, neural networks, and automated threat modeling, we create security systems that are as dynamic as the threats they face."
              },
              {
                title: "Expert Team",
                desc: "Our strength lies in our people. CogniNode brings together elite cybersecurity specialists, AI researchers, and data scientists with decades of experience across global industries."
              },
              {
                title: "Adaptive Solutions",
                desc: "Our solutions are designed to be fluid and self-learning, evolving in real-time as they encounter new attack vectors. This approach ensures that your defense posture grows stronger with every data point."
              },
              {
                title: "Customer-Centric Mindset",
                desc: "We put our customers at the heart of everything we do, providing tailored security strategies that align with your unique business goals and providing continuous support."
              }
            ].map((item, index) => (
              <div key={index} className="p-6 rounded-xl border border-white/5 bg-white/5 hover:border-primary/20 hover:bg-white/10 transition-all">
                <h4 className="font-display font-bold text-lg mb-3 text-white">{item.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
