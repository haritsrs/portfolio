"use client";

import { SmoothScroll, TrajectoryLine } from "@/components/motion";
import { Navbar } from "@/components/layout";
import {
  EntrySection,
  HeroSection,
  AuthorSection,
  AudienceSection,
  IdentitySection,
  WorkSection,
  TrajectorySection,
  ClosingSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <SmoothScroll>
      {/* Entry moment */}
      <EntrySection />

      {/* Global navigation */}
      <Navbar />

      {/* Persistent trajectory line */}
      <TrajectoryLine />

      {/* Main content */}
      <main>
        {/* Section 1: Hero */}
        <HeroSection />

        {/* Section 2: Author presence with portrait */}
        <AuthorSection />

        {/* Section 3: Who this is for */}
        <AudienceSection />

        {/* Section 4: Research identity snapshot */}
        <IdentitySection />

        {/* Section 5: Selected work feature */}
        <WorkSection />

        {/* Section 6: Trajectory teaser */}
        <TrajectorySection />

        {/* Section 7: Closing statement */}
        <ClosingSection />
      </main>
    </SmoothScroll>
  );
}
