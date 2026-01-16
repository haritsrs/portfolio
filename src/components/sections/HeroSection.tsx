"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

// Dynamic import for 3D component to prevent SSR issues
const HeroObject = dynamic(
  () => import("@/components/three/HeroObject").then((mod) => mod.HeroObject),
  { ssr: false }
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle parallax for headline
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center bg-surface-light overflow-hidden"
      data-section="hero"
    >
      <div className="editorial-container w-full py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column - Headline (60%) */}
          <motion.div
            className="lg:col-span-7 relative z-10"
            style={{ y: headlineY, opacity: headlineOpacity }}
          >
            <ScrollReveal delay={0.2}>
              <p className="text-label text-accent-muted mb-6">
                AI/ML Researcher
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <h1 className="heading-display text-primary mb-8">
                {/* TODO: Replace with your headline - 2-3 lines max */}
                Building the foundations for
                <span className="block">responsible machine</span>
                <span className="block">intelligence.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.6}>
              <p className="text-body max-w-lg">
                {/* TODO: Replace with your subline */}
                Exploring the intersection of deep learning, cognitive science,
                and ethical AI development through rigorous research.
              </p>
            </ScrollReveal>
          </motion.div>

          {/* Right Column - 3D Object (40%) */}
          <div className="lg:col-span-5 h-[400px] lg:h-[500px] relative">
            <div className="absolute inset-0 -right-20 lg:-right-32">
              <HeroObject />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator at bottom */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          className="w-px h-12 bg-primary/30 mx-auto"
          animate={{ scaleY: [1, 0.6, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
