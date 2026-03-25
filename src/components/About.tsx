import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="section-padding" id="about">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-mono text-primary mb-2">// ABOUT ME</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Who I Am</h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
            <p>
              I engineer secure, scalable systems across software, networks, and infrastructure. I specialize in building real-world solutions that integrate performance, security, and reliability.
            </p>
            <p>
              My goal is to deliver high-impact systems that scale and solve real-world problems.
            </p>
          </div>

          <div className="glow-line mt-12" />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
