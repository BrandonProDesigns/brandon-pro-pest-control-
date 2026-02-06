import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ResultsGallery from "@/components/ResultsGallery";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <section id="services">
          <ServicesSection />
        </section>
        <section id="results">
          <ResultsGallery />
        </section>
        <WhyChooseUs />
      </main>
      <Footer />
      <MobileCallBar />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
