"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

// TODO: Replace with your featured research/project
const featuredWork = {
  title: "Attention Mechanisms in Low-Resource Language Models",
  status: "under-review" as const, // Options: "in-progress" | "under-review" | "planning" | "completed"
  description:
    "Investigating how attention patterns in transformer architectures can be optimized for languages with limited training data, with implications for more equitable AI systems.",
  keyInsight:
    "Early findings suggest that cross-lingual transfer learning combined with architectural modifications can achieve comparable performance with 60% less data.",
  tags: ["NLP", "Transformers", "Low-Resource Languages", "Fairness"],
};

const statusLabels = {
  "in-progress": "In Progress",
  "under-review": "Under Review",
  planning: "Planning",
  completed: "Completed",
};

const statusColors = {
  "in-progress": "text-accent",
  "under-review": "text-blue-600",
  planning: "text-primary/50",
  completed: "text-green-600",
};

export function WorkSection() {
  return (
    <section
      className="relative bg-primary-light section-dark section-spacing"
      data-section="work"
    >
      <div className="editorial-container">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12 lg:mb-20">
          <ScrollReveal delay={0.2}>
            <p className="text-label text-accent mb-4">
              Featured Research
            </p>
            <h2 className="heading-large text-white">
              Selected Work
            </h2>
          </ScrollReveal>
        </div>

        {/* Featured Work Card */}
        <ScrollReveal delay={0.4}>
          <article className="relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
              {/* Visual/Diagram Placeholder */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] bg-primary/50 overflow-hidden">
                  {/* TODO: Add research diagram, visualization, or relevant image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <svg
                        className="w-16 h-16 mx-auto mb-4 text-white/20"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                      <p className="text-small text-white/40">
                        Research visualization
                      </p>
                      <p className="text-xs text-white/30 mt-2">
                        Add diagram to /public/images/
                      </p>
                    </div>
                  </div>
                  
                  {/* Grid overlay for visual interest */}
                  <div 
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `
                        linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
                      `,
                      backgroundSize: '40px 40px',
                    }}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                {/* Status Badge */}
                <div className="mb-6">
                  <span className={`status-badge ${statusColors[featuredWork.status]}`}>
                    {statusLabels[featuredWork.status]}
                  </span>
                </div>

                {/* Title */}
                <h3 className="heading-medium text-white mb-6">
                  {featuredWork.title}
                </h3>

                {/* Description */}
                <p className="text-body text-white/70 mb-6">
                  {featuredWork.description}
                </p>

                {/* Key Insight */}
                <div className="border-l-2 border-accent/50 pl-4 mb-8">
                  <p className="text-small text-white/50 mb-2">Key Insight</p>
                  <p className="text-body text-white/80">
                    {featuredWork.keyInsight}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {featuredWork.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono text-white/50 border border-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  href="/research"
                  className="editorial-link text-white group"
                >
                  View all research
                  <svg 
                    className="w-4 h-4 transition-transform group-hover:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
