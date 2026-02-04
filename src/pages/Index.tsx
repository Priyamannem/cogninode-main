import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SecurityServices from "@/components/SecurityServices";
import AIServices from "@/components/AIServices";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-transparent">
      <Header />
      <Hero />
      <About />
      <SecurityServices />
      <AIServices />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
