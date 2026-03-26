import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";

const galleryItems = [
  { label: "Learning Phase — Early Coding Sessions", src: gallery1 },
  { label: "First Projects — Building Dashboards", src: gallery2 },
  { label: "Network Setup — Enterprise Configuration", src: gallery3 },
  { label: "Client Deployment — Production Launch", src: gallery4 },
  { label: "IoT Prototyping — Sensor Integration", src: gallery5 },
  { label: "Team Collaboration — Code Reviews", src: gallery6 },
  { label: "Cybersecurity Lab — Security Operations", src: gallery7 },
  { label: "Cloud Architecture — Infrastructure Planning", src: gallery8 },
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
            className="text-center mb-14"
          >
            <h1 className="text-3xl md:text-5xl font-bold font-mono">
              <span className="neon-text">Gallery</span>
            </h1>
            <p className="text-muted-foreground font-mono mt-4">Moments of Growth</p>
            <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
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
                <img
                  src={item.src}
                  alt={item.label}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute inset-0 flex items-end p-4">
                  <p className="text-sm font-medium font-mono text-foreground">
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
