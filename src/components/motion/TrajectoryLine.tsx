"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface SectionConfig {
  id: string;
  opacity: number;
  thickness: number;
}

// Configuration for trajectory line appearance per section
const sectionConfigs: SectionConfig[] = [
  { id: "entry", opacity: 0.15, thickness: 1 },
  { id: "hero", opacity: 0.4, thickness: 1.5 },
  { id: "author", opacity: 0.25, thickness: 1 },
  { id: "audience", opacity: 0.2, thickness: 1 },
  { id: "identity", opacity: 0.3, thickness: 1.25 },
  { id: "work", opacity: 0.25, thickness: 1 },
  { id: "trajectory", opacity: 0.5, thickness: 2 },
  { id: "closing", opacity: 0.1, thickness: 1 },
];

export function TrajectoryLine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [lineConfig, setLineConfig] = useState({ opacity: 0.15, thickness: 1 });

  const { scrollYProgress } = useScroll();
  
  // Smooth spring for the parallax effect (moves slower than content)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Line moves at 0.8x scroll speed for subtle parallax
  const yOffset = useTransform(smoothProgress, [0, 1], ["0%", "-20%"]);
  
  // Fade in/out at top and bottom
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.02, 0.95, 1],
    [0, lineConfig.opacity, lineConfig.opacity, 0]
  );

  // Update line config based on visible section
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("[data-section]");
      const viewportMiddle = window.innerHeight / 2;

      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= viewportMiddle && rect.bottom >= viewportMiddle) {
          if (currentSection !== index) {
            setCurrentSection(index);
            const config = sectionConfigs[index] || sectionConfigs[0];
            setLineConfig({ opacity: config.opacity, thickness: config.thickness });
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentSection]);

  return (
    <motion.div
      ref={containerRef}
      className="fixed left-[clamp(1rem,4vw,3rem)] top-0 h-screen pointer-events-none z-40"
      style={{ opacity }}
      aria-hidden="true"
    >
      <motion.div
        className="relative h-full"
        style={{ y: yOffset }}
      >
        {/* Main trajectory line */}
        <motion.div
          className="absolute left-0 top-0 h-[120%] bg-accent"
          style={{
            width: lineConfig.thickness,
          }}
          animate={{
            opacity: lineConfig.opacity,
            width: lineConfig.thickness,
          }}
          transition={{
            duration: 0.8,
            ease: [0.4, 0, 0.2, 1],
          }}
        />
        
        {/* Subtle glow effect */}
        <motion.div
          className="absolute left-0 top-0 h-[120%] bg-accent/20 blur-sm"
          style={{
            width: lineConfig.thickness * 3,
            marginLeft: -lineConfig.thickness,
          }}
          animate={{
            opacity: lineConfig.opacity * 0.5,
          }}
          transition={{
            duration: 0.8,
            ease: [0.4, 0, 0.2, 1],
          }}
        />
      </motion.div>
    </motion.div>
  );
}
