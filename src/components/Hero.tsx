import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { useState, useEffect } from "react";

const greetings = [
  "Hello", "Habari", "Bonjour", "Hallo", "Ciao",
  "Hola", "你好", "こんにちは", "Привет", "مرحبا"
];

const codeSnippet = `import { Engineer } from 'anthony/career';

class Anthony extends Engineer {
  constructor() {
    super({
      name: "Anthony Deric",
      focus: ["Software", "Cybersecurity"],
      skills: [
        "Python", "JavaScript", "React",
        "Node.js", "Cloud Security",
        "Penetration Testing"
      ]
    });
  }

  solve(problem) {
    return this.analyze(problem)
      .then(this.develop)
      .then(this.secure)
      .then(this.deploy);
  }
}

// Initialize new instance
const developer = new Anthony();
developer.solve(yourChallenge);`;

const Hero = () => {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentGreeting = greetings[greetingIndex];
    
    if (isTyping) {
      if (displayedText.length < currentGreeting.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentGreeting.slice(0, displayedText.length + 1));
        }, 100);
        return () => clearTimeout(timeout);
      } else {
        // Finished typing, wait then move to next
        const timeout = setTimeout(() => {
          setIsTyping(false);
          setDisplayedText("");
          setGreetingIndex((prev) => (prev + 1) % greetings.length);
        }, 1500);
        return () => clearTimeout(timeout);
      }
    } else {
      setIsTyping(true);
    }
  }, [displayedText, greetingIndex, isTyping]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center section-padding pt-32">
      {/* Subtle background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23888' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      }} />

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-lg md:text-xl text-muted-foreground font-mono mb-4">
              <motion.span
                key={greetingIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-accent font-bold"
              >
                {greetings[greetingIndex]}
              </motion.span>
              , I'm
            </p>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 neon-text font-mono">
              ANTHONY<br />DERIC
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed">
              Software Engineer | Cybersecurity Expert
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("projects")}
                className="px-7 py-3 rounded-lg font-semibold text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                View My Work
                <ArrowRight size={16} />
              </button>
              <motion.button
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="px-7 py-3 rounded-lg font-semibold text-sm border border-border text-foreground hover:bg-secondary transition-colors flex items-center gap-2"
              >
                Download CV
                <Download size={16} />
              </motion.button>
            </div>
          </motion.div>

          {/* Right side — Code snippet */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="rounded-xl border border-border bg-card p-6 font-mono text-sm overflow-auto max-h-[500px]">
              <pre className="text-muted-foreground whitespace-pre-wrap">
                {codeSnippet.split('\n').map((line, i) => (
                  <div key={i} className="leading-relaxed">
                    {line.includes('import') || line.includes('class') || line.includes('constructor') || line.includes('solve') || line.includes('const') || line.includes('//') ? (
                      <span className="text-primary">{line}</span>
                    ) : line.includes('"') || line.includes("'") ? (
                      <span className="text-accent">{line}</span>
                    ) : (
                      <span>{line}</span>
                    )}
                  </div>
                ))}
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
