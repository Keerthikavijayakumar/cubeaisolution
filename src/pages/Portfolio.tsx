import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/cta/CTASection";

const projects = [
  {
    title: "Smart Manufacturing AI",
    category: "Manufacturing",
    description: "Implemented predictive maintenance and quality control AI system reducing downtime by 40%.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    tags: ["Machine Learning", "IoT", "Automation"],
  },
  {
    title: "Healthcare Analytics Platform",
    category: "Healthcare",
    description: "Built an AI-powered diagnostic support system for early disease detection with 95% accuracy.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    tags: ["AI", "Data Analytics", "Medical"],
  },
  {
    title: "Telecom Network Optimizer",
    category: "Telecom",
    description: "Developed AI solution for network traffic optimization improving efficiency by 35%.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
    tags: ["Deep Learning", "Optimization", "Networks"],
  },
  {
    title: "Financial Risk Assessment",
    category: "Finance",
    description: "Created ML-based fraud detection system reducing fraudulent transactions by 60%.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
    tags: ["ML", "Security", "Fintech"],
  },
  {
    title: "Intelligent HR Platform",
    category: "Human Resources",
    description: "Built AI-driven talent acquisition platform streamlining recruitment process.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop",
    tags: ["NLP", "Automation", "HR Tech"],
  },
  {
    title: "Industrial Automation System",
    category: "Industry",
    description: "Deployed end-to-end automation solution for production line optimization.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
    tags: ["Robotics", "IoT", "AI"],
  },
  {
    title: "Computer Vision QC System",
    category: "Manufacturing",
    description: "Implemented visual inspection AI achieving 99.5% defect detection rate.",
    image: "https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?w=600&h=400&fit=crop",
    tags: ["Computer Vision", "Deep Learning", "QA"],
  },
  {
    title: "Cloud Data Platform",
    category: "Enterprise",
    description: "Architected scalable data lake solution processing 10TB+ data daily.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
    tags: ["Cloud", "Big Data", "AWS"],
  },
];

const categories = ["All", "Manufacturing", "Healthcare", "Telecom", "Finance", "Enterprise"];

export default function Portfolio() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <motion.div 
          className="absolute top-1/3 left-1/3 w-96 h-96 bg-secondary/20 rounded-full blur-[150px]"
          animate={{
            scale: [1, 1.4, 1],
            x: [0, 60, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div 
          className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-primary/20 rounded-full blur-[120px]"
          animate={{
            scale: [1.3, 1, 1.3],
            x: [0, -60, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Animated Grid Lines */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-full bg-primary/10"
            style={{
              left: `${(i + 1) * 12.5}%`,
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scaleY: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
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
              Our Work
            </span>
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
              Project <span className="text-gradient-hero">Portfolio</span>
            </h1>
            <p className="text-muted-foreground text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto">
              Explore our successful AI implementations across diverse industries. Each project 
              represents our commitment to delivering transformative solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border/50 bg-card/30 relative overflow-hidden">
        {/* Animated Background Pattern */}
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle, hsl(var(--primary)/0.2) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: "70+", label: "Projects Delivered" },
              { value: "40+", label: "Happy Clients" },
              { value: "15+", label: "Industries Served" },
              { value: "99%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
              >
                <motion.div 
                  className="text-3xl lg:text-4xl font-display font-bold text-gradient relative"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-muted-foreground text-sm mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <Card variant="glow" className="h-full overflow-hidden group relative">
                  {/* Animated Glow Effect */}
                  <motion.div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 -z-10"
                    style={{
                      background: "linear-gradient(135deg, hsl(var(--primary)/0.3), hsl(var(--secondary)/0.3))",
                      filter: "blur(30px)",
                    }}
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0, 0.5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                  
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                    
                    {/* Animated Overlay Pattern */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100"
                      style={{
                        backgroundImage: "linear-gradient(45deg, transparent 30%, hsl(var(--primary)/0.1) 50%, transparent 70%)",
                      }}
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    
                    <motion.div 
                      className="absolute top-4 left-4"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 + 0.2 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <span className="px-3 py-1 text-xs font-semibold bg-primary/90 text-primary-foreground rounded-full backdrop-blur-sm">
                        {project.category}
                      </span>
                    </motion.div>
                  </div>
                  
                  <CardContent className="p-5">
                    <motion.h3 
                      className="text-lg font-bold mb-2 group-hover:text-primary transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      {project.title}
                    </motion.h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    
                    {/* Tags */}
                    <motion.div 
                      className="flex flex-wrap gap-2 mb-4"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 + 0.3 }}
                    >
                      {project.tags.map((tag, tagIndex) => (
                        <motion.span 
                          key={tag}
                          className="px-2 py-1 text-xs bg-muted rounded text-muted-foreground"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.2, delay: index * 0.05 + 0.4 + tagIndex * 0.05 }}
                          whileHover={{ scale: 1.1, backgroundColor: "hsl(var(--primary)/0.2)" }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </motion.div>
                    
                    <motion.div whileHover={{ x: 5 }}>
                      <Button variant="ghost" size="sm" className="p-0 h-auto text-primary group/btn">
                        View Details
                        <motion.span
                          animate={{ x: [0, 5, 0] }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: index * 0.1,
                          }}
                        >
                          <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                        </motion.span>
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Have a Project in Mind?"
        description="Let's discuss how we can help bring your AI vision to life."
        primaryCTA="Start a Project"
      />
    </Layout>
  );
}
