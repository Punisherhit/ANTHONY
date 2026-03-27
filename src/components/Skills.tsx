import { motion } from "framer-motion";
import { Code2, Shield, Network, Smartphone, Cpu, Wrench } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Skills = () => {
  const { t } = useLanguage();

  const skillCategories = [
    { icon: Code2, title: t("skills.engineering"), skills: ["React", "Node.js", "TypeScript"] },
    { icon: Shield, title: t("skills.cybersecurity"), skills: ["Nmap", "Vulnerability Testing", "Penetration Testing"] },
    { icon: Network, title: t("skills.networking"), skills: ["VLANs", "Routing", "DHCP", "Cisco"] },
    { icon: Smartphone, title: t("skills.mobileDev"), skills: ["React Native"] },
    { icon: Cpu, title: t("skills.emergingTech"), skills: ["IoT", "Robotics"] },
    { icon: Wrench, title: t("skills.itSupport"), skills: ["Troubleshooting", "Hardware", "Technician"] },
  ];

  return (
    <section className="section-padding" id="skills">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-mono">
            <span className="neon-text">{t("skills.title")}</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card card-elevated group"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-primary/10">
                <cat.icon size={20} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-card-foreground font-mono">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 text-xs font-mono rounded-md bg-secondary text-secondary-foreground">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
