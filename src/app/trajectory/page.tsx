"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SmoothScroll, TrajectoryLine, ScrollReveal } from "@/components/motion";
import { Navbar } from "@/components/layout";
import Link from "next/link";

export default function TrajectoryPage() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  return (
    <SmoothScroll>
      <Navbar />
      <TrajectoryLine />

      <main className="min-h-screen bg-surface-light">
        <section className="section-spacing" data-section="hero">
          <div className="editorial-container">
            <div className="max-w-3xl pt-24">
              <ScrollReveal delay={0.2}>
                <p className="text-label text-accent-muted mb-6">Trajectory</p>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <h1 className="heading-display text-primary mb-8">
                  The Path Forward
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={0.4}>
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-accent/10 border border-accent/20 mb-12">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-small text-primary/70">
                    Work in progress
                  </span>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.5}>
                <p className="text-body max-w-xl mb-8">
                  {/* TODO: Add your trajectory narrative */}
                  This section will map out the intellectual and professional
                  journey—past foundations, current focus, and future direction.
                  Not a timeline, but a navigation chart.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.6}>
                <p className="text-small text-primary/50">
                  Check back soon for updates, or{" "}
                  <Link href="/contact" className="underline hover:text-primary">
                    get in touch
                  </Link>{" "}
                  to discuss direction.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Trajectory visualization placeholder */}
        <section 
          ref={sectionRef}
          className="section-spacing border-t border-primary/10 min-h-screen"
          data-section="trajectory"
        >
          <div className="editorial-container">
            <div className="relative h-[600px]">
              {/* Animated path */}
              <motion.svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M 10 90 C 20 80, 30 70, 40 60 S 60 40, 70 30 S 85 15, 95 10"
                  fill="none"
                  stroke="#b8a369"
                  strokeWidth="0.5"
                  strokeLinecap="round"
                  style={{ pathLength }}
                />
              </motion.svg>

              {/* Phase markers */}
              {[
                { label: "Foundation", x: 15, y: 85, desc: "Core principles established" },
                { label: "Exploration", x: 35, y: 65, desc: "Broadening perspective" },
                { label: "Focus", x: 55, y: 45, desc: "Narrowing to key areas" },
                { label: "Current", x: 70, y: 30, desc: "Active research" },
                { label: "Vision", x: 90, y: 12, desc: "Long-term direction" },
              ].map((phase, i) => (
                <ScrollReveal
                  key={phase.label}
                  delay={0.3 + i * 0.15}
                  className="absolute"
                  style={{
                    left: `${phase.x}%`,
                    top: `${phase.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div className="text-center">
                    <div className="w-3 h-3 rounded-full bg-accent mx-auto mb-2" />
                    <p className="text-xs font-mono text-primary/70 whitespace-nowrap">
                      {phase.label}
                    </p>
                    <p className="text-xs text-primary/40 whitespace-nowrap mt-1">
                      {phase.desc}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Back link */}
        <section className="section-spacing">
          <div className="editorial-container">
            <Link href="/" className="editorial-link">
              <svg
                className="w-4 h-4 rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
              Back to home
            </Link>
          </div>
        </section>
      </main>
    </SmoothScroll>
  );
}
