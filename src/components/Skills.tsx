"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_GROUPS } from "@/data/portfolio";
import {
  Code,
  Brain,
  Server,
  Database,
  Link as LinkIcon,
  CheckCircle,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Languages: <Code className="w-4 h-4 text-sky-500" />,
  "AI / Machine Learning": <Brain className="w-4 h-4 text-indigo-500" />,
  "Backend & Frontend": <Server className="w-4 h-4 text-violet-500" />,
  "Data & Infrastructure": <Database className="w-4 h-4 text-emerald-500" />,
  Blockchain: <LinkIcon className="w-4 h-4 text-amber-500" />,
};

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="04"
          badge="Technical Arsenal"
          title="Skills & Technologies"
          description="A specialized toolkit focused on agentic systems, neural architectures, and distributed backend pipelines."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.category}
              className={`rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-dark-850/80 backdrop-blur-md p-6 shadow-sm hover:border-sky-500/40 transition-all ${
                idx === 1 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-200/60 dark:border-slate-800/70">
                <div className="p-2 rounded-lg bg-slate-100 dark:bg-dark-800">
                  {CATEGORY_ICONS[group.category] || (
                    <CheckCircle className="w-4 h-4 text-sky-500" />
                  )}
                </div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                  {group.category}
                </h3>
              </div>

              {/* Skill Pills */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-100/90 dark:bg-dark-800 text-slate-800 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/60 hover:border-sky-400 dark:hover:border-sky-500/60 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
