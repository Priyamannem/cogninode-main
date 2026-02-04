import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What do I need to get started?",
    answer: "Getting started is simple. Contact us for a security assessment, and our team will evaluate your current infrastructure, identify vulnerabilities, and create a customized security roadmap tailored to your organization's needs.",
  },
  {
    question: "What kind of customization is available?",
    answer: "Our solutions are fully customizable to meet your specific security requirements. We offer flexible deployment options, custom integrations with your existing tools, and tailored security policies that align with your business objectives.",
  },
  {
    question: "How easy is it to edit for beginners?",
    answer: "Our security dashboard is designed with user-friendliness in mind. It features an intuitive interface, comprehensive documentation, and 24/7 support to help users of all technical levels manage their security operations effectively.",
  },
  {
    question: "Let me know more about moneyback guarantee?",
    answer: "We offer a 30-day satisfaction guarantee on our services. If you're not completely satisfied with our security solutions within the first 30 days, we'll work with you to address any concerns or provide a full refund.",
  },
  {
    question: "Do I need to know how to code?",
    answer: "No coding knowledge is required. Our platform is designed for security professionals and business users alike, with visual dashboards, automated workflows, and no-code configuration options.",
  },
  {
    question: "What will I get after purchasing the template?",
    answer: "You'll receive full access to our security platform, including threat detection, monitoring tools, incident response capabilities, and comprehensive documentation. Our team will also provide onboarding support and training.",
  },
];

const FAQ = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column */}
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary" />
              FAQ
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Frequently Asked
              <br />
              <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Have questions? Our FAQ section has you covered with quick answers
              to the most common inquiries.
            </p>
          </div>

          {/* Right Column - Accordion */}
          <div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-border rounded-lg mb-3 px-4 bg-card/50 data-[state=open]:border-primary/50 transition-colors"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-5">
                    <span className="font-medium">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
