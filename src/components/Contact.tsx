import { motion } from "framer-motion";
import { Mail, Github, MessageCircle, Instagram, Facebook } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const contacts = [
  { icon: Mail, label: "Email", value: "antondewin457@gmail.com", href: "mailto:antondewin457@gmail.com" },
  { icon: Github, label: "GitHub", value: "github.com/Punisherhit", href: "https://github.com/Punisherhit" },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat on WhatsApp", href: "https://wa.me/245103120054" },
  { icon: Instagram, label: "Instagram", value: "@maasai_de_punisher", href: "https://www.instagram.com/maasai_de_punisher/" },
  { icon: Facebook, label: "Facebook", value: "Anthony Deric", href: "https://web.facebook.com/anton.dewin.1" },
];

const Contact = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding" id="contact">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-sm font-mono text-primary mb-2">{t("contact.label")}</p>
          <h2 className="text-3xl md:text-4xl font-bold">{t("contact.title")}</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/50 transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <c.icon size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{c.label}</p>
                <p className="text-sm font-medium text-card-foreground group-hover:text-primary transition-colors">
                  {c.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
