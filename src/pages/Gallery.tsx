import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const galleryItems = [
  { label: "Learning Phase — Early Coding Sessions", color: "190 95% 40%" },
  { label: "First Projects — Building from Scratch", color: "210 90% 50%" },
  { label: "Network Setup — Enterprise Configuration", color: "150 70% 40%" },
  { label: "Client Deployment — Production Launch", color: "270 70% 55%" },
  { label: "Cybersecurity Lab — Penetration Testing", color: "0 80% 55%" },
  { label: "IoT Prototyping — Sensor Integration", color: "35 90% 50%" },
  { label: "Team Collaboration — Code Reviews", color: "190 95% 40%" },
  { label: "Server Room — Infrastructure at Scale", color: "210 90% 50%" },
];

const Gallery = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="section-padding pt-32">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-14"
          >
            <p className="text-sm font-mono text-primary mb-2">// GALLERY</p>
            <h1 className="text-3xl md:text-5xl font-bold">Moments of Growth</h1>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {galleryItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-border bg-card card-elevated cursor-pointer"
              >
                <div
                  className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity"
                  style={{
                    background: `linear-gradient(135deg, hsl(${item.color} / 0.4), hsl(${item.color} / 0.1))`,
                  }}
                />
                <div className="absolute inset-0 flex items-end p-4">
                  <p className="text-sm font-medium text-card-foreground">
                    {item.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Gallery;
