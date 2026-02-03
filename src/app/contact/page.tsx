"use client";

import { useState } from "react";
import { SmoothScroll, TrajectoryLine, ScrollReveal } from "@/components/motion";
import { Navbar } from "@/components/layout";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // TODO: Implement actual form submission
    // Options: Formspree, EmailJS, custom API endpoint
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <SmoothScroll>
      <Navbar />
      <TrajectoryLine />

      <main className="min-h-screen bg-surface-light">
        <section className="section-spacing" data-section="hero">
          <div className="editorial-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pt-24">
              {/* Left column - Info */}
              <div className="lg:col-span-5">
                <ScrollReveal delay={0.2}>
                  <p className="text-label text-accent-muted mb-6">Contact</p>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                  <h1 className="heading-large text-primary mb-8">
                    Let's discuss
                    <span className="block">serious work.</span>
                  </h1>
                </ScrollReveal>

                <ScrollReveal delay={0.4}>
                  <p className="text-body mb-12">
                    {/* TODO: Customize this message */}
                    Open to research collaborations, academic opportunities,
                    and substantive conversations about AI/ML. Please include
                    context about your inquiry.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.5}>
                  <div className="space-y-6">
                    <div>
                      <p className="text-label text-primary/40 mb-2">Email</p>
                      {/* TODO: Replace with your email */}
                      <a
                        href="mailto:your@email.com"
                        className="text-body text-primary hover:text-accent transition-colors"
                      >
                        your@email.com
                      </a>
                    </div>

                    <div>
                      <p className="text-label text-primary/40 mb-2">Location</p>
                      {/* TODO: Replace with your location */}
                      <p className="text-body text-primary">
                        City, Country
                      </p>
                    </div>

                    <div>
                      <p className="text-label text-primary/40 mb-2">Profiles</p>
                      <div className="flex gap-4">
                        {/* TODO: Add your actual profile links */}
                        <a
                          href="https://scholar.google.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-small text-primary/60 hover:text-primary transition-colors"
                        >
                          Google Scholar
                        </a>
                        <a
                          href="https://github.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-small text-primary/60 hover:text-primary transition-colors"
                        >
                          GitHub
                        </a>
                        <a
                          href="https://linkedin.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-small text-primary/60 hover:text-primary transition-colors"
                        >
                          LinkedIn
                        </a>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Right column - Form */}
              <div className="lg:col-span-6 lg:col-start-7">
                <ScrollReveal delay={0.4}>
                  {isSubmitted ? (
                    <div className="bg-primary/5 p-12 text-center">
                      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                        <svg
                          className="w-6 h-6 text-accent"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <h3 className="heading-medium text-primary mb-4">
                        Message received
                      </h3>
                      <p className="text-body">
                        Thank you for reaching out. I'll respond within a few days.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-label text-primary/60 mb-2"
                        >
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-transparent border border-primary/20 
                                     text-primary focus:border-accent focus:outline-none 
                                     transition-colors"
                          placeholder="Harits Setiono"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-label text-primary/60 mb-2"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-transparent border border-primary/20 
                                     text-primary focus:border-accent focus:outline-none 
                                     transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="block text-label text-primary/60 mb-2"
                        >
                          Subject
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-transparent border border-primary/20 
                                     text-primary focus:border-accent focus:outline-none 
                                     transition-colors"
                        >
                          <option value="">Select a topic</option>
                          <option value="collaboration">Research Collaboration</option>
                          <option value="opportunity">Academic Opportunity</option>
                          <option value="industry">Industry Inquiry</option>
                          <option value="speaking">Speaking/Presentation</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-label text-primary/60 mb-2"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-transparent border border-primary/20 
                                     text-primary focus:border-accent focus:outline-none 
                                     transition-colors resize-none"
                          placeholder="Please include context about your inquiry..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full px-8 py-4 bg-primary text-white text-sm 
                                   tracking-wide uppercase hover:bg-primary-light 
                                   transition-colors disabled:opacity-50 
                                   disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </button>

                      <p className="text-xs text-primary/40 text-center">
                        Your information will only be used to respond to this inquiry.
                      </p>
                    </form>
                  )}
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Back link */}
        <section className="section-spacing border-t border-primary/10">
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
