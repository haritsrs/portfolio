"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function AuthorSection() {
  return (
    <section
      className="relative bg-surface-light section-spacing overflow-hidden"
      data-section="author"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait - Large, editorial crop */}
          <ScrollReveal 
            className="lg:col-span-5 lg:col-start-2"
            direction="left"
            delay={0.2}
          >
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:mx-0 overflow-hidden">
              {/* TODO: Replace with your high-quality portrait photo */}
              {/* Requirements: 
                  - Professional, high-quality image
                  - Neutral expression, confident
                  - Natural lighting
                  - Editorial crop (not passport, not selfie)
              */}
              <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg
                      className="w-12 h-12 text-primary/30"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <p className="text-small text-primary/40">
                    Portrait placeholder
                  </p>
                  <p className="text-xs text-primary/30 mt-2">
                    Add your photo to<br />
                    /public/images/portrait.jpg
                  </p>
                </div>
              </div>
              
              {/* Uncomment and use when adding real photo:
              <Image
                src="/images/portrait.jpg"
                alt="Portrait"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
                priority
              />
              */}

              {/* Subtle frame accent */}
              <div className="absolute top-4 right-4 bottom-4 left-4 border border-accent/20 pointer-events-none" />
            </div>
          </ScrollReveal>

          {/* Text content - beside portrait, never blocking face */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={0.4}>
              <p className="text-label text-accent-muted mb-6">
                The Researcher
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <h2 className="heading-large text-primary mb-8">
                {/* TODO: Replace with your name */}
                Your Name
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.6}>
              <p className="text-body mb-6">
                {/* TODO: Replace with your bio - keep it grounded and human */}
                A researcher driven by genuine curiosity about how machines can
                learn to reason and act responsibly. Currently pursuing advanced
                studies in artificial intelligence with a focus on interpretable
                systems.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.7}>
              <p className="text-body">
                {/* TODO: Add another paragraph if needed */}
                Based in [Location]. Committed to research that bridges theoretical
                foundations with practical, ethical applications.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.8}>
              <div className="mt-10 flex items-center gap-6">
                {/* TODO: Add your actual links */}
                <a
                  href="mailto:your@email.com"
                  className="editorial-link"
                >
                  Email
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <a
                  href="https://scholar.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  Scholar
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
