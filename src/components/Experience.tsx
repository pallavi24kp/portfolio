"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EXPERIENCE } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20 border-b border-foundry-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Industry Experience"
          description="Direct production impact architecting agentic infrastructure and full-stack systems."
        />

        <div className="space-y-10">
          {EXPERIENCE.map((exp, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8 border-t border-foundry-border first:pt-0 first:border-0"
            >
              {/* Role & Company Column */}
              <div className="md:col-span-4">
                <h3 className="font-heading font-semibold text-xl text-ink-primary">
                  {exp.role}
                </h3>
                <div className="text-sm font-medium text-ink-secondary mt-0.5">
                  {exp.company} ({exp.type})
                </div>
                <div className="text-xs text-ink-muted mt-1">
                  {exp.period}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {[
                    "Multi-Agent Pipelines",
                    "FastAPI",
                    "PostgreSQL",
                    "Supabase",
                    "RBAC",
                  ].map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded text-xs text-ink-secondary bg-foundry-elevated border border-foundry-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Responsibilities & Impact Column */}
              <div className="md:col-span-8">
                <ul className="space-y-3.5 text-sm text-ink-secondary leading-relaxed">
                  {exp.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-signal-cobalt mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
