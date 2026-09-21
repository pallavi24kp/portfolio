"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSONAL_INFO } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="py-16 sm:py-20 border-b border-foundry-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="About & Background"
          description="Synthesizing machine learning research into production-grade multi-agent architectures and high-throughput pipelines."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Main Narrative */}
          <div className="lg:col-span-7 space-y-4 text-ink-secondary text-base sm:text-lg leading-relaxed font-normal">
            <p>{PERSONAL_INFO.fullAbout}</p>
            <p className="text-sm sm:text-base text-ink-secondary">
              My engineering focus centers on bridging production software engineering and applied AI: comfortable across the full stack—from FastAPI/PostgreSQL backends to Next.js/React frontends—as well as architecting reliable multi-agent pipelines, sub-millisecond caching layers, and strict service-layer business rules.
            </p>
          </div>

          {/* Quick Facts Dossier */}
          <div className="lg:col-span-5 rounded-md border border-foundry-border bg-foundry-surface p-6">
            <h3 className="text-xs font-semibold text-ink-primary pb-3 border-b border-foundry-border">
              Academic &amp; Industry Foundation
            </h3>

            <div className="mt-4 space-y-4 text-xs sm:text-sm">
              <div>
                <span className="text-ink-muted text-xs block">
                  Degree &amp; Academic Institution
                </span>
                <span className="font-semibold text-ink-primary block mt-0.5">
                  {PERSONAL_INFO.education.degree}
                </span>
                <span className="text-ink-secondary text-xs block mt-0.5">
                  {PERSONAL_INFO.education.institution}, CGPA {PERSONAL_INFO.education.cgpa} (Graduating {PERSONAL_INFO.education.gradYear})
                </span>
              </div>

              <div className="pt-3.5 border-t border-foundry-border">
                <span className="text-ink-muted text-xs block">
                  Industry Experience
                </span>
                <span className="font-semibold text-ink-primary block mt-0.5">
                  GenAI Engineer Intern at OxiqAI
                </span>
                <span className="text-ink-secondary text-xs block mt-0.5">
                  Remote, June 2026 – September 2026
                </span>
              </div>

              <div className="pt-3.5 border-t border-foundry-border">
                <span className="text-ink-muted text-xs block mb-2.5">
                  Applied Engineering Focus
                </span>
                <ul className="space-y-2 text-xs text-ink-secondary">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-signal-cobalt inline-block" />
                    <span>Multi-Agent Orchestration &amp; Verification</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-signal-cobalt inline-block" />
                    <span>Hybrid GraphRAG &amp; Vector Retrievals</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-signal-cobalt inline-block" />
                    <span>Multimodal Telemetry &amp; Diagnostics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-signal-cobalt inline-block" />
                    <span>Incentive-Aligned Decentralized Data</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
