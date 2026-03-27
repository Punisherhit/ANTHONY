import { Github, Phone, Mail, Instagram, Facebook, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const socialLinks = [
  { icon: Github, href: "https://github.com/Punisherhit", label: "GitHub" },
  { icon: Phone, href: "tel:+245103120054", label: "Phone" },
  { icon: Mail, href: "mailto:antondewin457@gmail.com", label: "Email" },
  { icon: MessageCircle, href: "https://wa.me/245103120054", label: "WhatsApp" },
  { icon: Instagram, href: "https://www.instagram.com/maasai_de_punisher/", label: "Instagram" },
  { icon: Facebook, href: "https://web.facebook.com/anton.dewin.1", label: "Facebook" },
];

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border py-8 px-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Anthony Deric. {t("footer.rights")}</p>
        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-primary transition-colors"
              aria-label={link.label}
            >
              <link.icon size={18} />
            </a>
          ))}
        </div>
        <p className="font-mono text-xs text-muted-foreground">{t("footer.built")}</p>
      </div>
    </footer>
  );
};

export default Footer;
