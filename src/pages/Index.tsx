import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <div className="glow-line" />
      <About />
      <div className="glow-line" />
      <Skills />
      <div className="glow-line" />
      <Projects />
      <div className="glow-line" />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
