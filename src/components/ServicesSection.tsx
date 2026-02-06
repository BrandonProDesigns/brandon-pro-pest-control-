import { Bug, MousePointer2, Shell, Target } from "lucide-react";

interface PestCardProps {
  icon: React.ReactNode;
  title: string;
  pests: string;
  description: string;
}

const PestCard = ({ icon, title, pests, description }: PestCardProps) => (
  <div className="group relative bg-card rounded-2xl p-6 md:p-8 border border-border hover:border-primary/50 hover:shadow-green transition-all duration-300">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="relative">
      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
        <div className="text-primary">{icon}</div>
      </div>
      <h3 className="text-xl font-bold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-primary font-semibold mb-3">{pests}</p>
      <p className="text-muted-foreground">{description}</p>
    </div>
  </div>
);

const ServicesSection = () => {
  const services = [
    {
      icon: <MousePointer2 className="w-7 h-7" />,
      title: "Rodent Control",
      pests: "Rats & Mice",
      description: "Stop the damage and disease. Complete elimination of rodent infestations with preventive measures.",
    },
    {
      icon: <Bug className="w-7 h-7" />,
      title: "Insect Eradication",
      pests: "Cockroaches & Ants",
      description: "Deep cleaning nest removal. We target the source to ensure complete elimination.",
    },
    {
      icon: <Shell className="w-7 h-7" />,
      title: "Spider Removal",
      pests: "All Spider Species",
      description: "Safe removal of dangerous arachnids. Protecting your family from venomous threats.",
    },
    {
      icon: <Target className="w-7 h-7" />,
      title: "Termite Treatment",
      pests: "Wood-Destroying Insects",
      description: "Protect your property investment. Advanced treatments for long-term prevention.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Our Target List
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            No Pest Stands a Chance
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We eliminate every type of pest that threatens your home or business with professional-grade solutions.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
          {services.map((service, index) => (
            <PestCard key={index} {...service} />
          ))}
        </div>

        {/* Service Badge */}
        <div className="flex justify-center mt-10">
          <div className="inline-flex items-center gap-3 bg-foreground text-background px-6 py-3 rounded-full">
            <span className="font-semibold">Residential</span>
            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
            <span className="font-semibold">Commercial</span>
            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
            <span className="font-semibold">Industrial</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
