"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ACHIEVEMENTS } from "@/data/portfolio";

export function Achievements() {
  return (
    <section id="achievements" className="py-16 sm:py-20 border-b border-foundry-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Writing & Recognition"
          description="Peer-reviewed research authorship, algorithmic competition accolades, and technical leadership."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {ACHIEVEMENTS.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-md border border-foundry-border bg-foundry-surface p-6 sm:p-7"
            >
              <div>
                <div className="pb-3 mb-3.5 border-b border-foundry-border flex items-center justify-between text-xs">
                  <span className="text-ink-muted">{item.category}</span>
                  {item.badge && (
                    <span className="text-signal-cobalt font-medium">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-heading font-semibold text-ink-primary leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-ink-secondary leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
