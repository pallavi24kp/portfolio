"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24 border-b border-foundry-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Single orchestrated page-load moment */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Column: Direct Statement & Identity */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Status Line */}
            <div className="flex items-center gap-2 text-xs text-ink-secondary mb-6 font-medium">
              <span className="w-2 h-2 rounded-full bg-signal-emerald inline-block" />
              <span>{PERSONAL_INFO.status}</span>
            </div>

            {/* Name Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-bold text-ink-primary tracking-tight leading-[1.06]">
              {PERSONAL_INFO.name}
            </h1>

            {/* Title */}
            <p className="mt-4 text-xl sm:text-2xl font-heading font-medium text-ink-secondary">
              {PERSONAL_INFO.title}
            </p>

            {/* Narrative Bio */}
            <p className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-xl font-normal">
              {PERSONAL_INFO.shortBio}
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded text-sm font-medium bg-signal-cobalt text-white hover:bg-signal-cobalt-hover transition-colors"
              >
                View Selected Systems
              </a>
              <a
                href="/resume.pdf"
                download="Pallavi_KP_Resume.pdf"
                className="px-4 py-2.5 rounded text-sm font-medium border border-foundry-border hover:border-foundry-border-hover bg-foundry-surface text-ink-primary transition-colors"
              >
                Download Resume (PDF)
              </a>
              <a
                href="#contact"
                className="px-4 py-2.5 rounded text-sm font-medium text-ink-secondary hover:text-ink-primary transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Right Column: Architectural Engineering Brief */}
          <div className="lg:col-span-5 rounded-md border border-foundry-border bg-foundry-surface p-6 sm:p-7">
            <div className="flex items-center justify-between pb-3.5 border-b border-foundry-border">
              <span className="text-xs font-semibold text-ink-secondary">
                Profile and Focus
              </span>
              <span className="text-xs text-ink-muted">
                Academic 2027
              </span>
            </div>

            <div className="mt-4 space-y-4 text-xs sm:text-sm">
              <div>
                <div className="text-xs text-ink-muted">
                  Recent Practice
                </div>
                <div className="font-semibold text-ink-primary mt-0.5">
                  GenAI Engineer Intern at OxiqAI
                </div>
                <div className="text-xs text-ink-secondary mt-0.5">
                  Remote, June 2026 – September 2026
                </div>
              </div>

              <div className="pt-3.5 border-t border-foundry-border">
                <div className="text-xs text-ink-muted">
                  Institutional Education
                </div>
                <div className="font-semibold text-ink-primary mt-0.5">
                  Bangalore Institute of Technology (VTU)
                </div>
                <div className="text-xs text-ink-secondary mt-0.5">
                  B.E. in AI &amp; ML, Graduating 2027 (CGPA 8.06)
                </div>
              </div>

              <div className="pt-3.5 border-t border-foundry-border">
                <div className="text-xs text-ink-muted">
                  Primary Specialization
                </div>
                <div className="font-medium text-ink-primary mt-0.5">
                  Agentic Architectures, GraphRAG &amp; Multimodal Pipelines
                </div>
                <div className="text-xs text-ink-secondary mt-0.5">
                  Bangalore, India
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
