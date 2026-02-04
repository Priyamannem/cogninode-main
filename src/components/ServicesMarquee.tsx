const services = [
  "Threat Detection",
  "Phishing Protection",
  "Ransomware Prevention",
  "Network Security",
  "Endpoint Protection",
  "Cloud Security",
  "SOC Monitoring",
  "Incident Response",
  "Threat Intelligence",
  "Data Protection",
  "Vulnerability Assessment",
  "Compliance Audit",
  "Security Operations",
  "Malware Detection",
  "Identity & Access Management",
  "Security Analytics",
  "Penetration Testing",
  "cogninode technologies",
];

const ServicesMarquee = () => {
  return (
    <section id="marquee" className="py-8 border-y border-border bg-secondary/30 overflow-hidden">
      <div className="relative">
        {/* First row - left to right */}
        <div className="flex whitespace-nowrap animate-marquee mb-4">
          {[...services, ...services].map((service, index) => (
            <div key={index} className="flex items-center mx-4">
              <span className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-default">
                {service}
              </span>
              <span className="mx-4 text-primary">•</span>
            </div>
          ))}
        </div>

        {/* Second row - right to left */}
        <div className="flex whitespace-nowrap animate-marquee-reverse">
          {[...services, ...services].map((service, index) => (
            <div key={index} className="flex items-center mx-4">
              <span className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-default">
                {service}
              </span>
              <span className="mx-4 text-primary">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesMarquee;
