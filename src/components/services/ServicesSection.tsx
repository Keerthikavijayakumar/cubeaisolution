import { motion } from "framer-motion";
import { Bot, Database, Eye, Shield, Cpu, Cloud, Code, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ServiceCard } from "./ServiceCard";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Bot,
    shortName: "AIMA",
    title: "Artificial Intelligence, Machine Learning & Agents",
    description: "Advanced AI and ML solutions for Industry 4.0 & 5.0, legacy modernization, and intelligent automation.",
    link: "/services#aima",
  },
  {
    icon: Database,
    shortName: "AIDA",
    title: "AI & Data Analysis",
    description: "Comprehensive data analytics solutions including medical data analytics and SaaS platforms.",
    link: "/services#aida",
  },
  {
    icon: Eye,
    shortName: "VisionAI",
    title: "Computer Vision Solutions",
    description: "Intelligent chatbot solutions and computer vision applications for visual data processing.",
    link: "/services#visionai",
  },
  {
    icon: Shield,
    shortName: "CyTI",
    title: "Cyber Tech Innovation",
    description: "Cutting-edge cybersecurity solutions with IoT services and auto-sizing capabilities.",
    link: "/services#cyti",
  },
  {
    icon: Cpu,
    shortName: "Cubebotics",
    title: "Embedded Systems & IoT",
    description: "Innovative embedded systems, IoT solutions, and advanced drone technology.",
    link: "/services#cubebotics",
  },
  {
    icon: Cloud,
    shortName: "DCE",
    title: "Data & Cloud Engineering",
    description: "Scalable data engineering and cloud solutions for modern enterprises.",
    link: "/services#dce",
  },
  {
    icon: Code,
    shortName: "Tech Solution",
    title: "Full-Stack Development & Consulting",
    description: "Comprehensive technology solutions including web development, app development, and business consulting.",
    link: "/services#tech",
  },
];

export function ServicesSection() {
  return (
    <section className="py-16 md:py-20 lg:py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary/10 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4 sm:mb-6">
            Explore Our <span className="text-gradient">AI-Powered Solutions</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Discover our comprehensive range of AI-driven solutions, including machine learning, 
            data analytics, cybersecurity, and IoT, designed to transform your business operations.
          </p>
        </motion.div>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <ServiceCard key={service.shortName} {...service} index={index} />
          ))}
        </div>
        
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <Link to="/services">
            <Button variant="hero" size="lg" className="group">
              View All Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
