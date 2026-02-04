import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const technologies = [
  { name: "OpenAI", icon: "🤖" },
  { name: "Anthropic", icon: "🧠" },
  { name: "Claude", icon: "💬" },
  { name: "Google", icon: "🔍" },
  { name: "Gemini", icon: "✨" },
  { name: "GitHub", icon: "🐙" },
  { name: "Python", icon: "🐍" },
  { name: "React", icon: "⚛️" },
  { name: "AWS", icon: "☁️" },
  { name: "Azure", icon: "🌐" },
  { name: "Docker", icon: "🐳" },
  { name: "Kubernetes", icon: "⚓" },
  { name: "Git", icon: "📦" },
  { name: "TypeScript", icon: "📘" },
  { name: "Node.js", icon: "💚" },
  { name: "Next.js", icon: "▲" },
  { name: "MongoDB", icon: "🍃" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Redis", icon: "🔴" },
  { name: "TensorFlow", icon: "🧮" },
  { name: "PyTorch", icon: "🔥" },
  { name: "HuggingFace", icon: "🤗" },
  { name: "LangChain", icon: "🔗" },
  { name: "Vercel", icon: "▲" },
  { name: "Firebase", icon: "🔥" },
  { name: "GCP", icon: "☁️" },
  { name: "Terraform", icon: "🏗️" },
  { name: "GraphQL", icon: "◈" },
  { name: "Rust", icon: "🦀" },
  { name: "Go", icon: "🐹" },
];

const Technologies = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Packed with
            <br />
            <span className="text-gradient">Innovation.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            cogninode technologies is powered by cutting-edge technologies designed
            to elevate your business with AI-driven solutions.
          </p>
        </div>

        {/* Technologies Badge */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
            <span className="text-primary text-sm font-medium">Technologies</span>
          </div>
        </div>

        {/* Technologies Marquee */}
        <div className="relative mb-12">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...technologies, ...technologies].map((tech, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center mx-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 min-w-[80px]"
              >
                <span className="text-2xl mb-2">{tech.icon}</span>
                <span className="text-xs text-muted-foreground font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Button variant="hero" size="lg" className="group">
            Get Started
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Technologies;
