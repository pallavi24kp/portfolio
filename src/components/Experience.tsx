"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EXPERIENCE } from "@/data/portfolio";
import {
  Briefcase,
  Bot,
  Activity,
  CheckCircle2,
  ShieldAlert,
  LayoutGrid,
} from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="02"
          badge="Work History"
          title="Industry Experience"
          description="Direct impact architecting multi-agent infrastructure and full-stack AI pipelines in production."
        />

        <div className="max-w-4xl mx-auto">
          {EXPERIENCE.map((exp, index) => (
            <div
              key={index}
              className="relative pl-6 sm:pl-10 pb-8 border-l-2 border-sky-500/30 dark:border-sky-500/20 last:border-transparent last:pb-0"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-white dark:bg-dark-900 border-2 border-sky-500 flex items-center justify-center text-sky-500 shadow-md shadow-sky-500/20">
                <Briefcase className="w-3.5 h-3.5" />
              </div>

              {/* Main Card */}
              <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-dark-850/80 backdrop-blur-md p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200/60 dark:border-slate-800/70">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-base font-semibold text-sky-500">
                        {exp.company}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full text-xs font-mono font-medium bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                    {exp.period}
                  </div>
                </div>

                {/* Bullets with icons */}
                <div className="mt-6 space-y-4">
                  {exp.bullets.map((bullet, bi) => {
                    const iconMap = [
                      <Bot key="0" className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />,
                      <Activity key="1" className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />,
                      <ShieldAlert key="2" className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />,
                      <LayoutGrid key="3" className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />,
                    ];
                    const icon = iconMap[bi] || (
                      <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                    );

                    return (
                      <div
                        key={bi}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/70 dark:bg-dark-900/60 border border-slate-200/50 dark:border-slate-800/50"
                      >
                        {icon}
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                          {bullet}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Key technologies used */}
                <div className="mt-6 pt-5 border-t border-slate-200/60 dark:border-slate-800/70 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mr-1">
                    Environment:
                  </span>
                  {[
                    "Multi-Agent Systems",
                    "FastAPI",
                    "PostgreSQL",
                    "Supabase",
                    "Human-in-the-Loop",
                    "RBAC",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-slate-100 dark:bg-dark-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
