"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

// TODO: Replace with your actual trajectory phases/milestones
const trajectoryHints = [
  { label: "Foundation", position: { x: 15, y: 20 } },
  { label: "Current", position: { x: 50, y: 45 } },
  { label: "Near-term", position: { x: 75, y: 35 } },
  { label: "Vision", position: { x: 90, y: 15 } },
];

export function TrajectorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Animate the path drawing based on scroll
  const pathLength = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);
  const pathOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.8, 0.95], [0, 1, 1, 0.5]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-surface-light section-spacing overflow-hidden"
      data-section="trajectory"
      style={{ minHeight: "80vh" }}
    >
      <div className="editorial-container relative">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 lg:mb-24">
          <ScrollReveal delay={0.2}>
            <p className="text-label text-accent-muted mb-4">
              Direction
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <h2 className="heading-large text-primary mb-8">
              {/* TODO: Customize this headline */}
              Not wandering.<br />
              Navigating.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <p className="text-body max-w-lg">
              {/* TODO: Replace with your statement about direction */}
              Research is not a straight line, but it can have clear direction. 
              This trajectory represents not a rigid plan, but a committed 
              orientation toward meaningful contribution.
            </p>
          </ScrollReveal>
        </div>

        {/* Trajectory Visualization */}
        <div className="relative h-[400px] lg:h-[500px]">
          {/* Abstract spatial layout with trajectory path */}
          <motion.svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 60"
            preserveAspectRatio="none"
            style={{ opacity: pathOpacity }}
          >
            {/* Trajectory curve path */}
            <motion.path
              d="M 5 50 Q 25 55, 40 40 T 70 30 T 95 10"
              fill="none"
              stroke="#b8a369"
              strokeWidth="0.3"
              strokeLinecap="round"
              style={{ pathLength }}
            />
            
            {/* Thicker version for emphasis at scroll progress */}
            <motion.path
              d="M 5 50 Q 25 55, 40 40 T 70 30 T 95 10"
              fill="none"
              stroke="#b8a369"
              strokeWidth="0.15"
              strokeLinecap="round"
              opacity={0.3}
            />
          </motion.svg>

          {/* Phase labels positioned along trajectory */}
          {trajectoryHints.map((hint, index) => (
            <motion.div
              key={hint.label}
              className="absolute"
              style={{
                left: `${hint.position.x}%`,
                top: `${hint.position.y}%`,
              }}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.15, duration: 0.6 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="relative">
                {/* Dot marker */}
                <div className="w-2 h-2 rounded-full bg-accent mb-2" />
                
                {/* Label */}
                <p className="text-xs font-mono text-primary/50 whitespace-nowrap">
                  {hint.label}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Decorative grid */}
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(to right, #1a1625 1px, transparent 1px),
                linear-gradient(to bottom, #1a1625 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.6} className="mt-12">
          <Link
            href="/trajectory"
            className="editorial-link"
          >
            See full trajectory
            <svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
