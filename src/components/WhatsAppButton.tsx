import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "0721073197";
  const whatsappLink = `https://wa.me/27${phoneNumber.slice(1)}?text=Hi%20Blested%20Pest%20Control,%20I%20need%20help%20with%20a%20pest%20problem.`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform animate-float"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white" />
    </a>
  );
};

export default WhatsAppButton;
