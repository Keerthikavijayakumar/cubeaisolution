import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function AnimatedRobot() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && theme === "light";
  
  // Color definitions for both themes
  const colors = isLight ? {
    primary: "#0D9488", // Darker teal
    secondary: "#14B8A6", // Medium teal
    accent: "#2DD4BF", // Lighter teal
    dark: "#0F766E", // Dark teal
    light: "#F0FDFA", // Light background
    bodyDark: "#134E4A", // Dark teal for body
    bodyLight: "#CCFBF1", // Light teal for body
    eye: "#0D9488", // Teal eyes
    eyeLight: "#F0FDFA", // Light eye center
  } : {
    primary: "#6366F1", // Purple
    secondary: "#3B82F6", // Blue
    accent: "#0EA5E9", // Light blue
    dark: "#1E1B4B", // Dark purple
    light: "#F0FDFA", // Light
    bodyDark: "#0F172A", // Dark body
    bodyLight: "#1E1B4B", // Light body
    eye: "#0EA5E9", // Blue eyes
    eyeLight: "#F0FDFA", // Light eye center
  };
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main Robot SVG */}
      <motion.div
        className="absolute right-0 bottom-0 w-[600px] h-[700px] opacity-30 lg:opacity-50"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 2, -2, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Robot Head */}
          <motion.g
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Head Base */}
            <rect x="120" y="60" width="160" height="120" rx="20" fill="url(#headGradient)" />
            <rect x="130" y="70" width="140" height="100" rx="15" fill="url(#headInnerGradient)" stroke="url(#glowStroke)" strokeWidth="2" />
            
            {/* Eyes */}
            <motion.g
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <ellipse cx="165" cy="115" rx="20" ry="25" fill={colors.eye} />
              <ellipse cx="235" cy="115" rx="20" ry="25" fill={colors.eye} />
              <ellipse cx="165" cy="115" rx="10" ry="12" fill={colors.eyeLight} />
              <ellipse cx="235" cy="115" rx="10" ry="12" fill={colors.eyeLight} />
            </motion.g>
            
            {/* Antenna */}
            <motion.g
              animate={{ rotate: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ transformOrigin: "200px 60px" }}
            >
              <rect x="195" y="30" width="10" height="35" rx="5" fill="url(#antennaGradient)" />
              <circle cx="200" cy="25" r="12" fill={colors.primary} />
              <motion.circle
                cx="200"
                cy="25"
                r="12"
                fill="none"
                stroke={colors.primary}
                strokeWidth="2"
                animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.g>
          </motion.g>
          
          {/* Neck */}
          <rect x="175" y="175" width="50" height="30" rx="10" fill="url(#bodyGradient)" />
          
          {/* Body */}
          <motion.g
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <rect x="100" y="200" width="200" height="180" rx="25" fill="url(#bodyGradient)" />
            <rect x="110" y="210" width="180" height="160" rx="20" fill="url(#bodyInnerGradient)" stroke="url(#glowStroke)" strokeWidth="2" />
            
            {/* Chest Display */}
            <rect x="140" y="240" width="120" height="80" rx="10" fill={colors.bodyDark} />
            <motion.rect
              x="150"
              y="250"
              width="100"
              height="60"
              rx="5"
              fill={colors.accent}
              opacity="0.3"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            
            {/* Chest Lines */}
            {[0, 1, 2, 3].map((i) => (
              <motion.rect
                key={i}
                x="155"
                y={260 + i * 12}
                width={80 - i * 15}
                height="4"
                rx="2"
                fill={colors.primary}
                animate={{ opacity: [0.5, 1, 0.5], width: [80 - i * 15, 90 - i * 10, 80 - i * 15] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </motion.g>
          
          {/* Left Arm */}
          <motion.g
            animate={{ rotate: [-5, 10, -5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "100px 220px" }}
          >
            <rect x="50" y="220" width="55" height="25" rx="12" fill="url(#armGradient)" />
            <rect x="30" y="240" width="45" height="100" rx="15" fill="url(#armGradient)" />
            {/* Hand */}
            <circle cx="52" cy="350" r="20" fill="url(#handGradient)" />
          </motion.g>
          
          {/* Right Arm */}
          <motion.g
            animate={{ rotate: [5, -10, 5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            style={{ transformOrigin: "300px 220px" }}
          >
            <rect x="295" y="220" width="55" height="25" rx="12" fill="url(#armGradient)" />
            <rect x="325" y="240" width="45" height="100" rx="15" fill="url(#armGradient)" />
            {/* Hand */}
            <circle cx="348" cy="350" r="20" fill="url(#handGradient)" />
          </motion.g>
          
          {/* Legs */}
          <motion.g
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            {/* Left Leg */}
            <rect x="130" y="375" width="50" height="90" rx="15" fill="url(#legGradient)" />
            <rect x="125" y="455" width="60" height="25" rx="10" fill="url(#footGradient)" />
            
            {/* Right Leg */}
            <rect x="220" y="375" width="50" height="90" rx="15" fill="url(#legGradient)" />
            <rect x="215" y="455" width="60" height="25" rx="10" fill="url(#footGradient)" />
          </motion.g>
          
          {/* Gradients */}
          <defs>
            <linearGradient id="headGradient" x1="120" y1="60" x2="280" y2="180" gradientUnits="userSpaceOnUse">
              <stop stopColor={colors.primary} />
              <stop offset="1" stopColor={colors.secondary} />
            </linearGradient>
            <linearGradient id="headInnerGradient" x1="130" y1="70" x2="270" y2="170" gradientUnits="userSpaceOnUse">
              <stop stopColor={colors.bodyDark} />
              <stop offset="1" stopColor={isLight ? colors.dark : colors.bodyDark} />
            </linearGradient>
            <linearGradient id="antennaGradient" x1="195" y1="30" x2="205" y2="65" gradientUnits="userSpaceOnUse">
              <stop stopColor={colors.primary} />
              <stop offset="1" stopColor={colors.secondary} />
            </linearGradient>
            <linearGradient id="bodyGradient" x1="100" y1="200" x2="300" y2="380" gradientUnits="userSpaceOnUse">
              <stop stopColor={colors.primary} />
              <stop offset="1" stopColor={colors.secondary} />
            </linearGradient>
            <linearGradient id="bodyInnerGradient" x1="110" y1="210" x2="290" y2="370" gradientUnits="userSpaceOnUse">
              <stop stopColor={colors.bodyDark} />
              <stop offset="1" stopColor={isLight ? colors.dark : colors.bodyDark} />
            </linearGradient>
            <linearGradient id="armGradient" x1="0" y1="220" x2="100" y2="350" gradientUnits="userSpaceOnUse">
              <stop stopColor={colors.primary} />
              <stop offset="1" stopColor={colors.secondary} />
            </linearGradient>
            <linearGradient id="handGradient" x1="30" y1="330" x2="70" y2="370" gradientUnits="userSpaceOnUse">
              <stop stopColor={colors.secondary} />
              <stop offset="1" stopColor={colors.accent} />
            </linearGradient>
            <linearGradient id="legGradient" x1="130" y1="375" x2="180" y2="465" gradientUnits="userSpaceOnUse">
              <stop stopColor={colors.primary} />
              <stop offset="1" stopColor={colors.secondary} />
            </linearGradient>
            <linearGradient id="footGradient" x1="125" y1="455" x2="185" y2="480" gradientUnits="userSpaceOnUse">
              <stop stopColor={colors.secondary} />
              <stop offset="1" stopColor={colors.dark} />
            </linearGradient>
            <linearGradient id="glowStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop stopColor={colors.primary} stopOpacity="0.5" />
              <stop offset="1" stopColor={colors.accent} stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
      
      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Glowing Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-[80px]"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
