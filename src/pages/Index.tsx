import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/hero/HeroSection";
import { ServicesSection } from "@/components/services/ServicesSection";
import { IndustriesSection } from "@/components/industries/IndustriesSection";
import { WhyChooseUsSection } from "@/components/about/WhyChooseUsSection";
import { CTASection } from "@/components/cta/CTASection";

const Index = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";

  return (
    <Layout>
      <HeroSection />
      
      {/* Images Section - Light Theme Only */}
      {isLight && (
        <section className="py-16 lg:py-24 relative overflow-hidden bg-gradient-to-b from-background via-card/30 to-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center"
            >
              {/* Humanoid Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative flex items-center justify-center"
              >
                <div className="relative w-full max-w-[400px] md:max-w-[500px] lg:max-w-[600px] mx-auto">
                  <motion.div
                    className="absolute inset-0 bg-primary/20 rounded-3xl blur-3xl -z-10"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <img
                    src="/A stylized humanoid .png"
                    alt="Stylish Humanoid"
                    className="w-full h-auto object-contain"
                    style={{
                      filter: "drop-shadow(0 0 40px hsl(var(--primary) / 0.3))",
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}
      
      <ServicesSection />
      <WhyChooseUsSection />
      <IndustriesSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
