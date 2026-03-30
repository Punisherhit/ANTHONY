import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import journeyHero from "@/assets/journey-hero.jpg";
import journeySchool from "@/assets/journey-school.jpg";
import journeyCyber from "@/assets/journey-cyber.jpg";

const Journey = () => {
  const { t } = useLanguage();

  const timelineItems = [
    { year: "2004", titleKey: "journey.tl.2004.title", descKey: "journey.tl.2004" },
    { year: "2010", titleKey: "journey.tl.2010.title", descKey: "journey.tl.2010" },
    { year: "2019", titleKey: "journey.tl.2019.title", descKey: "journey.tl.2019" },
    { year: "2022", titleKey: "journey.tl.2022.title", descKey: "journey.tl.2022" },
    { year: "2024", titleKey: "journey.tl.2024.title", descKey: "journey.tl.2024" },
    { year: "Now", titleKey: "journey.tl.now.title", descKey: "journey.tl.now" },
  ];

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
              <span className="neon-text">{t("journey.title")}</span>
            </h1>
            <p className="text-muted-foreground font-mono text-lg max-w-2xl mx-auto">
              {t("journey.subtitle")}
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
              <h2 className="text-2xl md:text-3xl font-bold neon-text font-mono mb-6">{t("journey.born.title")}</h2>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed mb-4">
                {t("journey.born.p1")}
              </p>
              <p className="text-muted-foreground font-mono text-sm leading-relaxed">
                {t("journey.born.p2")}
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
            <h2 className="text-2xl md:text-3xl font-bold neon-text font-mono mb-8">{t("journey.story.title")}</h2>
            <div className="space-y-6 text-muted-foreground font-mono text-sm leading-relaxed">
              <p>{t("journey.story.p1")}</p>
              <p>{t("journey.story.p2")}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                <img src={journeySchool} alt="School days" className="rounded-xl border border-border w-full h-48 object-cover" />
                <img src={journeyCyber} alt="Cybersecurity learning" className="rounded-xl border border-border w-full h-48 object-cover" />
              </div>

              <p>{t("journey.story.p3")}</p>
              <p>{t("journey.story.p4")}</p>
              <p>{t("journey.story.p5")}</p>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold neon-text font-mono mb-8 text-center">{t("journey.timeline.title")}</h2>
            <div className="space-y-8">
              {timelineItems.map((item, i) => (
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
                    <h3 className="text-xl font-semibold mb-2 font-mono text-foreground">{t(item.titleKey)}</h3>
                    <p className="text-muted-foreground font-mono text-sm">{t(item.descKey)}</p>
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
              {t("journey.viewGallery")}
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
