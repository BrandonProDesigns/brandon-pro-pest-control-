import { Button } from "@/components/ui/button";
import { Shield, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-technician.jpg";

const HeroSection = () => {
  const phoneNumber = "0737742151";
  const whatsappLink = `https://wa.me/27${phoneNumber.slice(1)}?text=Hi%20Blested%20Pest%20Control,%20I%20would%20like%20to%20book%20an%20inspection.`;

  return (
    <section className="relative min-h-[90vh] md:min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Professional pest control technician"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/80 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="container relative z-10 py-12 md:py-20">
        <div className="max-w-2xl animate-fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground px-4 py-2 rounded-full mb-6">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-semibold">We Make Space Free From Bad Bugs</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6">
            Rats, Roaches, or Ants?{" "}
            <span className="text-primary">We exterminate them.</span>{" "}
            <span className="text-urgent">Fast.</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-xl">
            Professional Residential, Commercial & Industrial Pest Control Services across South Africa.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button variant="hero" size="xl" className="w-full sm:w-auto gap-2">
                Book an Inspection
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
            <a href={`tel:${phoneNumber}`}>
              <Button variant="outline" size="xl" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-foreground">
                Call 073 774 2151
              </Button>
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-white/20">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary rounded-full" />
              <span className="text-white/70 text-sm font-medium">Eco-Friendly</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary rounded-full" />
              <span className="text-white/70 text-sm font-medium">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary rounded-full" />
              <span className="text-white/70 text-sm font-medium">Same-Day Service</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
