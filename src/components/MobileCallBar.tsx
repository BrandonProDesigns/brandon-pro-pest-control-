import { Phone } from "lucide-react";

const MobileCallBar = () => {
  const phoneNumber = "0721073197";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <a
        href={`tel:${phoneNumber}`}
        className="flex items-center justify-center gap-3 bg-urgent text-urgent-foreground py-4 font-bold text-lg shadow-lg"
      >
        <Phone className="w-5 h-5" />
        <span>Call Now: 072 107 3197</span>
      </a>
    </div>
  );
};

export default MobileCallBar;
