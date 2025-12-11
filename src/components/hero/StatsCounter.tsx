import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const stats = [
  { value: 70, suffix: "+", label: "Projects" },
  { value: 40, suffix: "+", label: "Happy Clients" },
  { value: 50, suffix: "+", label: "Collaborations" },
  { value: 150, suffix: "+", label: "AI Product Solutions" },
];

function useCountUp(end: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (!start) return;
    
    let startTime: number | null = null;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start]);
  
  return count;
}

function StatItem({ stat, index, isVisible }: { stat: typeof stats[0]; index: number; isVisible: boolean }) {
  const count = useCountUp(stat.value, 2000, isVisible);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
      className="text-center px-6 py-4"
    >
      <div className="flex items-baseline justify-center gap-1">
        <span className="text-4xl lg:text-5xl font-display font-bold text-gradient">
          {count}
        </span>
        <span className="text-2xl lg:text-3xl font-bold text-primary">
          {stat.suffix}
        </span>
      </div>
      <p className="text-muted-foreground mt-1 text-sm lg:text-base">{stat.label}</p>
    </motion.div>
  );
}

export function StatsCounter() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 p-6 rounded-2xl glass border border-border/50"
    >
      {stats.map((stat, index) => (
        <StatItem key={stat.label} stat={stat} index={index} isVisible={isVisible} />
      ))}
    </motion.div>
  );
}
