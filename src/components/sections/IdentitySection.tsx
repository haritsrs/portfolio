"use client";

import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/motion/ScrollReveal";

// TODO: Replace with your actual research identity
const identityBlocks = [
  {
    role: "Machine Learning Researcher",
    focus: "Interpretable Deep Learning",
    method: "I approach complex systems by decomposing them into understandable components, building from first principles rather than black-box solutions.",
  },
  {
    role: "Cognitive Science Explorer",
    focus: "Human-AI Alignment",
    method: "I study how humans reason and learn, seeking to bridge the gap between human cognition and machine learning architectures.",
  },
  {
    role: "Responsible AI Advocate",
    focus: "Ethical System Design",
    method: "I believe in building AI systems that are transparent, accountable, and designed with societal impact in mind from the start.",
  },
];

export function IdentitySection() {
  return (
    <section
      className="relative bg-surface-light section-spacing"
      data-section="identity"
    >
      <div className="editorial-container">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 lg:mb-24">
          <ScrollReveal delay={0.2}>
            <p className="text-label text-accent-muted mb-4">
              Research Identity
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <h2 className="heading-large text-primary">
              {/* TODO: Customize this headline */}
              Not a generalist.<br />
              A deliberate specialist.
            </h2>
          </ScrollReveal>
        </div>

        {/* Identity Blocks */}
        <StaggerContainer 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
          staggerDelay={0.2}
        >
          {identityBlocks.map((block, index) => (
            <StaggerItem key={index} direction="up">
              <article className="relative h-full">
                {/* Block number indicator */}
                <div className="absolute -left-4 top-0 text-xs font-mono text-primary/20">
                  0{index + 1}
                </div>
                
                <div className="pt-6 border-t border-primary/10">
                  {/* Role */}
                  <p className="text-label text-primary/50 mb-3">
                    {block.role}
                  </p>
                  
                  {/* Focus Area */}
                  <h3 className="heading-medium text-primary mb-6">
                    {block.focus}
                  </h3>
                  
                  {/* Method of Thinking */}
                  <p className="text-body">
                    {block.method}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
