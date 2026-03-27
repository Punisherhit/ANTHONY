import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const projects = [
  {
    name: "Chimosa Enterprise Limited",
    description: "A modern construction & services website for Chimosa Enterprise — a diversified company offering construction, medical supplies, transport, printing, real estate, and facility services.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    link: "https://chimosa.vercel.app/",
    impact: "Live production site for a multi-service enterprise",
  },
  {
    name: "CloudSync CRM",
    description: "Full-stack customer relationship management platform with automated workflows and analytics.",
    tech: ["TypeScript", "React", "PostgreSQL", "REST API"],
    link: "#",
    impact: "Managed 5,000+ customer records",
  },
  {
    name: "InfraMap Pro",
    description: "Network infrastructure mapping tool that visualizes VLANs, routing tables, and device topology.",
    tech: ["React", "D3.js", "Cisco APIs", "Node.js"],
    link: "#",
    impact: "Deployed across 3 enterprise networks",
  },
  {
    name: "MedPortal",
    description: "Patient appointment and records management system for a healthcare provider.",
    tech: ["React Native", "Firebase", "Node.js"],
    link: "#",
    impact: "Serving 2,000+ active patients",
  },
  {
    name: "EduTrack LMS",
    description: "Learning management system with course tracking, assessments, and progress analytics.",
    tech: ["React", "TypeScript", "Supabase", "Tailwind"],
    link: "#",
    impact: "Used by 500+ students",
  },
  {
    name: "SmartBuild IoT",
    description: "IoT-enabled building management system for monitoring energy, HVAC, and security sensors.",
    tech: ["React", "MQTT", "Raspberry Pi", "Python"],
    link: "#",
    impact: "15% reduction in energy costs",
  },
];

const Projects = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding" id="projects">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-sm font-mono text-primary mb-2">{t("projects.label")}</p>
          <h2 className="text-3xl md:text-4xl font-bold">{t("projects.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.a
              key={project.name}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative p-6 rounded-xl border border-border bg-card card-elevated block"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <ArrowUpRight
                  size={18}
                  className="text-muted-foreground group-hover:text-primary transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>
              {project.impact && (
                <p className="text-xs font-mono text-primary mb-4">↗ {project.impact}</p>
              )}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs font-mono rounded-md bg-secondary text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
