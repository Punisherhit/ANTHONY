import { motion } from "framer-motion";
import { Code2, Shield, Cloud, Bug } from "lucide-react";

const specialties = [
  { icon: Code2, title: "Software Development", desc: "Crafting elegant code solutions with modern frameworks and technologies." },
  { icon: Shield, title: "Cybersecurity", desc: "Implementing robust security measures to protect against evolving threats." },
  { icon: Cloud, title: "Cloud Architecture", desc: "Designing scalable and secure cloud infrastructure for modern applications." },
  { icon: Bug, title: "Penetration Testing", desc: "Identifying and remediating vulnerabilities before they can be exploited." },
];

const About = () => {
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
            <span className="neon-text">About</span>{" "}
            <span className="text-foreground">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left — Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-xl border border-border bg-card"
          >
            <div className="space-y-5 text-muted-foreground leading-relaxed font-mono text-sm">
              <p>
                I'm a passionate <span className="text-primary font-semibold">Software Engineer</span> and{" "}
                <span className="text-accent font-semibold">Cybersecurity</span> professional with expertise in building secure, scalable, and efficient systems.
              </p>
              <p>
                I specialize in software engineering, cloud security, and penetration testing, with a focus on developing robust applications that can withstand modern security threats.
              </p>
              <p>
                My approach combines technical excellence with a deep understanding of security principles, allowing me to create solutions that are not only functional but also highly secure.
              </p>
            </div>
          </motion.div>

          {/* Right — Specialty cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {specialties.map((s, i) => (
              <motion.div
                key={s.title}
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
