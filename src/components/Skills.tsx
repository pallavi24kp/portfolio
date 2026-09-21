"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_GROUPS } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20 border-b border-foundry-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Technical Capabilities"
          description="A specialized stack centered on agentic architectures, neural models, and scalable backend infrastructure."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {SKILL_GROUPS.map((group, idx) => {
            // Give AI/ML a wider span as it is the core domain
            const colSpan =
              idx === 1
                ? "lg:col-span-8"
                : idx === 2
                ? "lg:col-span-4"
                : idx === 0
                ? "lg:col-span-4"
                : idx === 3
                ? "lg:col-span-5"
                : "lg:col-span-3";

            return (
              <div
                key={group.category}
                className={`rounded-md border border-foundry-border bg-foundry-surface p-6 ${colSpan}`}
              >
                <h3 className="text-xs font-semibold text-ink-primary pb-3 mb-4 border-b border-foundry-border">
                  {group.category}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded text-xs text-ink-secondary bg-foundry-elevated border border-foundry-border hover:text-ink-primary transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
