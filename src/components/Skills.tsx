import { motion } from "framer-motion";
import { Code2, Shield, Network, Smartphone, Cpu, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Engineering",
    skills: ["React", "Node.js", "TypeScript"],
    color: "190 95% 40%",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    skills: ["Nmap", "Vulnerability Testing", "Penetration Testing"],
    color: "0 80% 55%",
  },
  {
    icon: Network,
    title: "Networking",
    skills: ["VLANs", "Routing", "DHCP", "Cisco"],
    color: "210 90% 50%",
  },
  {
    icon: Smartphone,
    title: "Mobile Dev",
    skills: ["React Native"],
    color: "150 70% 40%",
  },
  {
    icon: Cpu,
    title: "Emerging Tech",
    skills: ["IoT", "Robotics"],
    color: "270 70% 55%",
  },
  {
    icon: Wrench,
    title: "IT Support",
    skills: ["Troubleshooting", "Hardware", "Technician"],
    color: "35 90% 50%",
  },
];

const Skills = () => {
  return (
    <section className="section-padding" id="skills">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-sm font-mono text-primary mb-2">// CORE EXPERTISE</p>
          <h2 className="text-3xl md:text-4xl font-bold">Skills & Technologies</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card card-elevated group"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: `hsl(${cat.color} / 0.1)` }}
              >
                <cat.icon size={20} style={{ color: `hsl(${cat.color})` }} />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-card-foreground">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-mono rounded-md bg-secondary text-secondary-foreground"
                  >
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
