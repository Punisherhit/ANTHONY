import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import journeyHero from "@/assets/journey-hero.jpg";
import journeySchool from "@/assets/journey-school.jpg";
import journeyCyber from "@/assets/journey-cyber.jpg";

const Journey = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="section-padding pt-32">
        <div className="container mx-auto max-w-5xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold font-mono mb-4">
              <span className="neon-text">My Journey</span>
            </h1>
            <p className="text-muted-foreground font-mono text-lg max-w-2xl mx-auto">
              From a curious child in Malindi to a passionate cybersecurity expert and software engineer
            </p>
          </motion.div>

          {/* Born in Malindi */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-xl overflow-hidden border border-border bg-card mb-16"
          >
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-bold neon-text font-mono mb-6">Born in Malindi</h2>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed mb-4">
                My journey began in 2004 in the beautiful coastal town of Malindi, Kenya. The shores of the Indian Ocean were my first playground, and the sounds of the waves became my first lullaby.
              </p>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                Growing up by the ocean shaped my perspective and gave me a deep appreciation for nature's wonders. The endless horizon taught me to dream without limits.
              </p>
            </div>
            <div className="aspect-video lg:aspect-auto">
              <img src={journeyHero} alt="Malindi coast" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          {/* My Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold neon-text font-mono mb-8">My Story</h2>
            <div className="space-y-6 text-muted-foreground font-mono text-sm leading-relaxed">
              <p>
                Born in the coastal town of Malindi, Kenya in 2004, I've always been fascinated by how things work. My journey into technology began when I was just six years old when my uncle brought home an old computer. While most kids my age were playing outside, I spent hours exploring this mysterious machine, captivated by its potential.
              </p>
              <p>
                Growing up in Malindi gave me a unique perspective on how technology could bridge gaps and connect communities. During my time at Upweoni Primary School, I was fortunate to have teachers who recognized my passion and encouraged me to pursue it. I would often stay after school to learn more about computers in the small lab they had.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <img src={journeySchool} alt="School days" className="rounded-xl border border-border w-full h-48 object-cover" />
                <img src={journeyCyber} alt="Cybersecurity learning" className="rounded-xl border border-border w-full h-48 object-cover" />
              </div>

              <p>
                In 2019, I began my secondary education at Ganze Boys Secondary School. It was here that my interest in cybersecurity first emerged. After our school's simple website was defaced by hackers, I became determined to understand how to prevent such attacks. I formed a small tech club where we would share knowledge and learn together using the limited resources available.
              </p>
              <p>
                After completing my secondary education in 2022, I took various online courses to expand my knowledge. In February 2024, I was thrilled to join Elimu Resource Center to pursue a pico degree in Cybersecurity and Software Engineering. This formal education has helped me structure my self-taught knowledge and opened doors to exciting opportunities.
              </p>
              <p>
                Today, at 20 years old, I'm building a career at the intersection of software development and cybersecurity. My journey from a curious child to a tech professional hasn't always been easy, but every challenge has only strengthened my resolve. I believe that technology should be secure, accessible, and beneficial to all, and I'm committed to contributing to this vision through my work.
              </p>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold neon-text font-mono mb-8 text-center">My Timeline</h2>
            <div className="space-y-8">
              {[
                { year: "2004", title: "Born in Malindi", desc: "Started my journey in the beautiful coastal town of Malindi, Kenya." },
                { year: "2010", title: "First Computer", desc: "Got my hands on my first computer and discovered a passion for technology." },
                { year: "2019", title: "Secondary School", desc: "Began at Ganze Boys Secondary School, formed a tech club, discovered cybersecurity." },
                { year: "2022", title: "Self-Learning", desc: "Completed secondary education and dove deep into online courses and certifications." },
                { year: "2024", title: "Formal Education", desc: "Joined Elimu Resource Center for Cybersecurity and Software Engineering." },
                { year: "Now", title: "Building the Future", desc: "Actively building projects, solving real-world problems, and growing as an engineer." },
              ].map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="flex flex-col items-center">
                    <span className="w-12 h-12 rounded-full bg-primary/10 text-primary font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 border border-primary/30">
                      {item.year}
                    </span>
                    {i < 5 && <div className="w-px flex-1 bg-border mt-3" />}
                  </div>
                  <div className="pb-2">
                    <h3 className="text-xl font-semibold mb-2 font-mono text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground font-mono text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-center"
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
