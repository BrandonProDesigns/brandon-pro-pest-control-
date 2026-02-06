import { Camera } from "lucide-react";
import evidence1 from "@/assets/evidence-1.jpeg";
import evidence2 from "@/assets/evidence-2.jpeg";
import evidence3 from "@/assets/evidence-3.jpeg";
import evidence4 from "@/assets/evidence-4.jpeg";
import evidence5 from "@/assets/evidence-5.jpeg";
import evidence6 from "@/assets/evidence-6.jpeg";

const ResultsGallery = () => {
  const evidenceImages = [
    { src: evidence1, alt: "Cockroach extermination in sink", caption: "Cockroach Elimination" },
    { src: evidence2, alt: "Mice infestation control", caption: "Rodent Control" },
    { src: evidence3, alt: "Mass cockroach extermination", caption: "Commercial Treatment" },
    { src: evidence4, alt: "Rat extermination results", caption: "Rat Removal" },
    { src: evidence5, alt: "Kitchen pest control", caption: "Kitchen Fumigation" },
    { src: evidence6, alt: "Ant colony elimination", caption: "Ant Extermination" },
  ];

  return (
    <section className="py-16 md:py-24 bg-foreground">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 bg-urgent/20 text-urgent px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            <Camera className="w-4 h-4" />
            The Evidence
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Proven Results
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Real photos from our exterminations. We don't hide the evidence – we showcase it.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {evidenceImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-xl border-2 border-white/10 hover:border-urgent/50 transition-all"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-semibold text-sm">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Warning Badge */}
        <div className="flex justify-center mt-10">
          <div className="inline-flex items-center gap-2 bg-urgent/10 border border-urgent/30 text-urgent px-5 py-2.5 rounded-lg">
            <span className="text-sm font-medium">⚠️ Warning: Some images may be graphic</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsGallery;
