import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpeg";

const Header = () => {
  const phoneNumber = "0721073197";
  const whatsappLink = `https://wa.me/27${phoneNumber.slice(1)}?text=Hi%20Blested%20Pest%20Control,%20I%20need%20help%20with%20a%20pest%20problem.`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 md:h-20 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Blested Pest Control Logo"
            className="h-12 md:h-16 w-auto"
          />
        </div>

        {/* Phone & CTA */}
        <div className="flex items-center gap-2 md:gap-4">
          <a
            href={`tel:${phoneNumber}`}
            className="hidden md:flex items-center gap-2 text-foreground hover:text-primary transition-colors"
          >
            <Phone className="w-5 h-5 text-primary" />
            <span className="font-bold text-lg">072 107 3197</span>
          </a>

          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
            <Button variant="headerCta" size="default" className="gap-2">
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Get Immediate Help</span>
              <span className="sm:hidden">Help</span>
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
