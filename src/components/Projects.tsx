import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

const projects = [
  {
    name: "Chimosa Enterprise Limited",
    description: "A modern construction & services website for Chimosa Enterprise — a diversified company offering construction, medical supplies, transport, printing, real estate, and facility services.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    link: "https://chimosa.vercel.app/",
    impact: "Live production site for a multi-service enterprise",
  },
  {
    name: "Grace Collection",
    description: "A modern e-commerce store for Grace Collection — offering a curated selection of fashion, accessories, and lifestyle products with a seamless shopping experience.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    link: "https://gracecollection.vercel.app/",
    impact: "Live production e-commerce store",
  },
  {
    name: "Qnephyxy Photography",
    description: "A stunning photography portfolio website for Qnephyxy — showcasing breathtaking captures, creative storytelling, and professional photography services.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    link: "https://nephiphotography.vercel.app/",
    impact: "Live photography portfolio site",
  },
  {
    name: "Sarah Juice Bar",
    description: "A vibrant website for Sarah Juice Bar — featuring amazing and refreshing juices, smoothies, and healthy beverages that delight customers.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    link: "https://sarahjuicebar.vercel.app/",
    impact: "Live production site for a juice bar",
  },
  {
    name: "Dubai Ndogo — Mambrui Sand Dunes",
    description: "An adventure and tourism website for the famous Mambrui Sand Dunes, also known as Dubai Ndogo — showcasing the breathtaking desert-like landscapes and tour experiences in Kilifi County, Kenya.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    link: "https://coolkid-adventures.vercel.app/",
    impact: "Live tourism & adventure site",
  },
  {
    name: "Black Green",
    description: "A creative agency website for Black Green — specializing in photography, videography, social media content, and all things digital media and storytelling.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
    link: "https://blackgreen.vercel.app/",
    impact: "Live creative agency site",
  },
];

const Projects = () => {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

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
          <AnimatePresence>
            {visibleProjects.map((project, i) => (
              <motion.a
                key={project.name}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group relative p-6 rounded-xl bg-card card-elevated block"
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
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono rounded-md bg-secondary text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mt-10"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={() => setShowAll(!showAll)}
            className="gap-2 font-mono"
          >
            {showAll ? "Show Less" : `See All Projects (${projects.length})`}
            {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
