"use client";

import { SmoothScroll, TrajectoryLine, ScrollReveal } from "@/components/motion";
import { Navbar } from "@/components/layout";
import Link from "next/link";

export default function ResearchPage() {
  return (
    <SmoothScroll>
      <Navbar />
      <TrajectoryLine />

      <main className="min-h-screen bg-surface-light">
        <section className="section-spacing" data-section="hero">
          <div className="editorial-container">
            <div className="max-w-3xl pt-24">
              <ScrollReveal delay={0.2}>
                <p className="text-label text-accent-muted mb-6">Research</p>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <h1 className="heading-display text-primary mb-8">
                  Research Portfolio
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
                  {/* TODO: Add description of your research focus */}
                  This section will showcase published papers, ongoing research
                  projects, and contributions to the field. Each piece will include
                  methodology, findings, and implications.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.6}>
                <p className="text-small text-primary/50">
                  Check back soon for updates, or{" "}
                  <Link href="/contact" className="underline hover:text-primary">
                    get in touch
                  </Link>{" "}
                  for current work.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Placeholder content area */}
        <section className="section-spacing border-t border-primary/10" data-section="content">
          <div className="editorial-container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <ScrollReveal key={i} delay={0.2 + i * 0.1}>
                  <div className="h-64 bg-primary/5 flex items-center justify-center">
                    <p className="text-small text-primary/30">
                      Research item {i}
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
