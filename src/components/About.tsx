import { motion } from "framer-motion";
import { Code2, Shield, Cloud, Bug } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();

  const specialties = [
    { icon: Code2, title: t("about.softwareDev"), desc: t("about.softwareDevDesc") },
    { icon: Shield, title: t("about.cybersecurity"), desc: t("about.cybersecurityDesc") },
    { icon: Cloud, title: t("about.cloudArch"), desc: t("about.cloudArchDesc") },
    { icon: Bug, title: t("about.penTest"), desc: t("about.penTestDesc") },
  ];

  const renderStyledText = (text: string) => {
    return text.split(/(<sw>.*?<\/sw>|<acc>.*?<\/acc>)/g).map((part, i) => {
      if (part.startsWith("<sw>")) {
        return <span key={i} className="text-primary font-semibold">{part.replace(/<\/?sw>/g, "")}</span>;
      }
      if (part.startsWith("<acc>")) {
        return <span key={i} className="text-accent font-semibold">{part.replace(/<\/?acc>/g, "")}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <section className="section-padding" id="about">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono">
            <span className="neon-text">{t("about.title")}</span>{" "}
            <span className="text-foreground">{t("about.titleSuffix")}</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-xl border border-border bg-card"
          >
            <div className="space-y-5 text-muted-foreground leading-relaxed font-mono text-sm">
              <p>{renderStyledText(t("about.p1"))}</p>
              <p>{t("about.p2")}</p>
              <p>{t("about.p3")}</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {specialties.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-6 rounded-xl border border-border bg-card card-elevated"
              >
                <h3 className="text-lg font-semibold text-primary mb-2 font-mono">{s.title}</h3>
                <p className="text-sm text-muted-foreground font-mono">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
