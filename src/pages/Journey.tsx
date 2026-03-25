import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

const milestones = [
  {
    phase: "01",
    title: "Early Interest",
    description:
      "From a young age, I was drawn to understanding how systems work — taking apart hardware, experimenting with software, and building my first programs.",
  },
  {
    phase: "02",
    title: "Learning Phase",
    description:
      "I immersed myself in computer science fundamentals, networking protocols, and cybersecurity principles. Every challenge was a stepping stone toward mastery.",
  },
  {
    phase: "03",
    title: "Building Real Systems",
    description:
      "I transitioned from learning to deploying — creating full-stack applications, configuring enterprise networks, and implementing security architectures.",
  },
  {
    phase: "04",
    title: "Client Work & Professional Growth",
    description:
      "Working with real clients sharpened my ability to deliver reliable, scalable solutions under pressure. Each project expanded my engineering depth and business acumen.",
  },
];

const Journey = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="section-padding pt-32">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-mono text-primary mb-2">// MY JOURNEY</p>
            <h1 className="text-3xl md:text-5xl font-bold mb-12">The Path So Far</h1>
          </motion.div>

          <div className="space-y-10">
            {milestones.map((m, i) => (
              <motion.div
                key={m.phase}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.15 }}
                className="flex gap-6"
              >
                <div className="flex flex-col items-center">
                  <span className="w-10 h-10 rounded-full bg-primary/10 text-primary font-mono text-sm font-bold flex items-center justify-center flex-shrink-0">
                    {m.phase}
                  </span>
                  {i < milestones.length - 1 && (
                    <div className="w-px flex-1 bg-border mt-3" />
                  )}
                </div>
                <div className="pb-2">
                  <h3 className="text-xl font-semibold mb-2">{m.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{m.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16"
          >
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg font-semibold text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              View Gallery
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Journey;
