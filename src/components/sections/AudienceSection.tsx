"use client";

import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/motion/ScrollReveal";

const audienceItems = [
  "Scholarship review committees",
  "Research-focused recruiters", 
  "Academic collaborators",
  "Graduate program evaluators",
];

export function AudienceSection() {
  return (
    <section
      className="relative bg-primary section-dark section-spacing"
      data-section="audience"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column - Audience List */}
          <div className="lg:col-span-5 lg:col-start-2">
            <ScrollReveal delay={0.2}>
              <p className="text-label text-accent mb-8">
                This work is for
              </p>
            </ScrollReveal>

            <StaggerContainer className="space-y-4" staggerDelay={0.15}>
              {audienceItems.map((item, index) => (
                <StaggerItem key={index} direction="left">
                  <p className="heading-medium text-white/90">
                    {item}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Right Column - Statement */}
          <div className="lg:col-span-4 lg:col-start-8 flex items-center">
            <ScrollReveal delay={0.6}>
              <div className="relative pl-6 border-l border-accent/30">
                <p className="text-body text-white/70 mb-6">
                  {/* TODO: Customize this statement to reflect your values */}
                  This portfolio exists to communicate serious intent and 
                  demonstrate a foundation of rigorous work. It is not a 
                  showcase of quick wins or trendy projects.
                </p>
                <p className="text-body text-white/70">
                  Every piece here reflects a commitment to depth over breadth, 
                  to understanding over implementation, and to long-term 
                  contribution over short-term visibility.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
