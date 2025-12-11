import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Linkedin, 
  Instagram, 
  Facebook, 
  Mail, 
  Phone, 
  MapPin,
  ArrowUpRight,
  Bot
} from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = {
  services: [
    { name: "AI & Machine Learning", path: "/services#aima" },
    { name: "Data Analysis", path: "/services#aida" },
    { name: "Computer Vision", path: "/services#visionai" },
    { name: "Cybersecurity", path: "/services#cyti" },
    { name: "IoT Solutions", path: "/services#cubebotics" },
    { name: "Cloud Engineering", path: "/services#dce" },
  ],
  company: [
    { name: "About Us", path: "/about" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ],
  industries: [
    { name: "Manufacturing", path: "/services" },
    { name: "Healthcare", path: "/services" },
    { name: "Telecom", path: "/services" },
    { name: "Finance", path: "/services" },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/company/cubeaisolutions-tech-pvt-ltd/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/cubeaisolutions_tech", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/share/1FsJnyL9jC/", label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="relative bg-card border-t border-border overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-radial from-primary/10 to-transparent opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-4 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-lg rotate-45" />
                <div className="absolute inset-1 bg-card rounded-md rotate-45" />
                <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-gradient">C</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-display font-bold text-foreground">CubeAI</span>
                <span className="text-xs text-muted-foreground -mt-1">Solutions</span>
              </div>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm leading-relaxed">
              Empowering businesses with intelligent AI solutions. We design and deliver next-generation 
              AI solutions for digital transformation.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-primary/20 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="mailto:info@cubeaisolutions.com"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm flex items-center gap-3"
                >
                  <Mail className="w-4 h-4 text-primary" />
                  info@cubeaisolutions.com
                </a>
              </li>
              <li className="text-muted-foreground text-sm flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span>Enterprise AI Solutions<br />Digital Transformation</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} CubeAI Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
