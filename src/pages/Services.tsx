import { motion } from "framer-motion";
import { Bot, Database, Eye, Shield, Cpu, Cloud, Code, ArrowRight, CheckCircle2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/cta/CTASection";
import { Link } from "react-router-dom";

const services = [
  {
    id: "aima",
    icon: Bot,
    shortName: "AIMA",
    title: "Artificial Intelligence, Machine Learning & Agents",
    description: "Advanced AI and ML solutions for Industry 4.0 & 5.0, legacy modernization, and intelligent automation.",
    features: [
      "Custom AI/ML Model Development",
      "Intelligent Automation Systems",
      "Chatbots & Virtual Assistants",
      "Natural Language Processing",
      "Predictive Analytics",
      "Legacy System Modernization",
    ],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
  },
  {
    id: "aida",
    icon: Database,
    shortName: "AIDA",
    title: "AI & Data Analysis",
    description: "Comprehensive data analytics solutions including medical data analytics and SaaS platforms.",
    features: [
      "Business Intelligence Dashboards",
      "Medical Data Analytics",
      "SaaS Platform Development",
      "Data Visualization",
      "ETL Pipelines",
      "Real-time Analytics",
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    id: "visionai",
    icon: Eye,
    shortName: "VisionAI",
    title: "Computer Vision Solutions",
    description: "Intelligent chatbot solutions and computer vision applications for visual data processing.",
    features: [
      "Image Recognition & Classification",
      "Object Detection & Tracking",
      "Facial Recognition Systems",
      "Quality Inspection Automation",
      "Video Analytics",
      "OCR & Document Processing",
    ],
    image: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=600&h=400&fit=crop",
  },
  {
    id: "cyti",
    icon: Shield,
    shortName: "CyTI",
    title: "Cyber Tech Innovation",
    description: "Cutting-edge cybersecurity solutions with IoT services and auto-sizing capabilities.",
    features: [
      "Threat Detection & Response",
      "Security Audits & Assessment",
      "Penetration Testing",
      "IoT Security Solutions",
      "Compliance Management",
      "Security Operations Center",
    ],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
  },
  {
    id: "cubebotics",
    icon: Cpu,
    shortName: "Cubebotics",
    title: "Embedded Systems & IoT",
    description: "Innovative embedded systems, IoT solutions, and advanced drone technology.",
    features: [
      "Embedded System Design",
      "IoT Device Development",
      "Drone Technology Solutions",
      "Sensor Integration",
      "Edge Computing",
      "Industrial Automation",
    ],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
  },
  {
    id: "dce",
    icon: Cloud,
    shortName: "DCE",
    title: "Data & Cloud Engineering",
    description: "Scalable data engineering and cloud solutions for modern enterprises.",
    features: [
      "Cloud Migration Services",
      "Data Lake Architecture",
      "AWS/Azure/GCP Solutions",
      "Kubernetes & Containerization",
      "Data Pipeline Development",
      "Cloud Cost Optimization",
    ],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
  },
  {
    id: "tech",
    icon: Code,
    shortName: "Tech Solution",
    title: "Full-Stack Development & Consulting",
    description: "Comprehensive technology solutions including web development, app development, and business consulting.",
    features: [
      "Web Application Development",
      "Mobile App Development",
      "API Development & Integration",
      "Technical Consulting",
      "DevOps Implementation",
      "System Architecture Design",
    ],
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
  },
];

export default function Services() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <motion.div 
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[150px]"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-[120px]"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Floating Tech Icons */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rounded-full bg-primary/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -80, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [0.8, 1.5, 0.8],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
        
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
              Our Services
            </span>
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
              Comprehensive <span className="text-gradient-hero">AI Solutions</span>
            </h1>
            <p className="text-muted-foreground text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto">
              Discover our full range of AI-powered services designed to transform your business 
              operations and drive measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="scroll-mt-32"
              >
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <motion.div 
                      className="flex items-center gap-4 mb-6"
                      initial={{ opacity: 0, x: index % 2 === 1 ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                    >
                      <motion.div 
                        className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center relative overflow-hidden group"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        {/* Animated Background */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 opacity-0 group-hover:opacity-100"
                          animate={{
                            rotate: [0, 360],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        <service.icon className="w-7 h-7 text-primary relative z-10" />
                      </motion.div>
                      <motion.span 
                        className="text-sm font-bold text-primary tracking-wider uppercase"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      >
                        {service.shortName}
                      </motion.span>
                    </motion.div>
                    
                    <h2 className="text-2xl lg:text-4xl font-display font-bold mb-4">
                      {service.title}
                    </h2>
                    
                    <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <motion.div 
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      {service.features.map((feature, featureIndex) => (
                        <motion.div 
                          key={feature} 
                          className="flex items-center gap-3 group/feature"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.4 + featureIndex * 0.05 }}
                          whileHover={{ x: 5 }}
                        >
                          <motion.div
                            animate={{
                              scale: [1, 1.2, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: featureIndex * 0.2,
                            }}
                          >
                            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                          </motion.div>
                          <span className="text-sm group-hover/feature:text-primary transition-colors">{feature}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                    
                    <Link to="/contact">
                      <Button variant="hero" className="group">
                        Get Started
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                  
                  {/* Image */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card variant="glow" className="overflow-hidden group relative">
                        {/* Animated Border Glow */}
                        <motion.div
                          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100"
                          style={{
                            background: "linear-gradient(45deg, hsl(var(--primary)), hsl(var(--secondary)))",
                            filter: "blur(20px)",
                            zIndex: -1,
                          }}
                          animate={{
                            opacity: [0, 0.3, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        />
                        
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <motion.img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                          
                          {/* Animated Overlay Pattern */}
                          <motion.div
                            className="absolute inset-0 opacity-0 group-hover:opacity-100"
                            style={{
                              backgroundImage: "radial-gradient(circle, hsl(var(--primary)/0.1) 1px, transparent 1px)",
                              backgroundSize: "20px 20px",
                            }}
                            animate={{
                              backgroundPosition: ["0% 0%", "100% 100%"],
                            }}
                            transition={{
                              duration: 10,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                          
                          <motion.div 
                            className="absolute bottom-6 left-6 right-6"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                          >
                            <span className="text-xs font-bold text-primary tracking-wider uppercase">
                              {service.shortName}
                            </span>
                          </motion.div>
                        </div>
                      </Card>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Get Started?"
        description="Contact us today to discuss how our AI solutions can transform your business."
      />
    </Layout>
  );
}
