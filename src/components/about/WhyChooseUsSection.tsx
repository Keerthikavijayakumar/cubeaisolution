import { motion } from "framer-motion";
import { CheckCircle2, Lightbulb, Users, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reasons = [
  {
    icon: Lightbulb,
    title: "Innovation-Driven",
    description: "Cutting-edge AI and machine learning solutions designed to solve real-world problems, driving digital transformation and operational efficiency.",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description: "We partner closely with clients to design scalable AI strategies aligned with specific business goals, ensuring long-term value.",
  },
  {
    icon: Award,
    title: "Proven Success",
    description: "Over 70+ AI projects delivered transforming operations and boosting ROI across industries, including manufacturing, finance, healthcare, and logistics.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-16 md:py-20 lg:py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
              Why CubeAI
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4 sm:mb-6">
              Why Choose Our <span className="text-gradient">AI Agents</span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
              We combine cutting-edge artificial intelligence and machine learning with deep industry 
              expertise to deliver transformative solutions for modern businesses.
            </p>
            
            {/* Features List */}
            <div className="space-y-4">
              {[
                "Enterprise-grade AI solutions",
                "End-to-end digital transformation",
                "24/7 Support & maintenance",
                "Scalable & secure architecture",
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Right Content - Cards */}
          <div className="space-y-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <Card variant="glass" className="group hover:border-primary/30 transition-colors duration-300">
                  <CardContent className="p-6 flex gap-5">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <reason.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                        {reason.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
