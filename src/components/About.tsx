"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSONAL_INFO } from "@/data/portfolio";
import {
  GraduationCap,
  Briefcase,
  Layers,
  Cpu,
  ShieldCheck,
  Binary,
  Code2,
  Sparkles,
} from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="01"
          badge="Background"
          title="About Me"
          description="Synthesizing machine learning research into production-grade multi-agent architectures."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Bio Card */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-dark-850/80 backdrop-blur-md p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-sky-500" />
              Engineering Mindset & Focus
            </h3>

            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans mb-6">
              {PERSONAL_INFO.fullAbout}
            </p>

            {/* Core Pillars */}
            <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800/70">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                Core Engineering Domains
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-dark-900/80 border border-slate-200/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-300">
                  <Layers className="w-4 h-4 text-sky-500 shrink-0" />
                  <span>Multi-Agent Orchestration</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-dark-900/80 border border-slate-200/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-300">
                  <Binary className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>Production RAG & GraphRAG</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-dark-900/80 border border-slate-200/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-300">
                  <Cpu className="w-4 h-4 text-violet-500 shrink-0" />
                  <span>Multimodal ML Pipelines</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-dark-900/80 border border-slate-200/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Geopolitical & Diagnostic Systems</span>
                </div>
              </div>
            </div>
          </div>

          {/* Academic & Professional Snapshot Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Education Card */}
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-dark-850/80 backdrop-blur-md p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-sky-500/10 text-sky-500 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-medium text-sky-500">
                    Graduation 2027
                  </span>
                  <h4 className="text-lg font-heading font-bold text-slate-900 dark:text-white mt-0.5">
                    {PERSONAL_INFO.education.degree}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {PERSONAL_INFO.education.institution}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-slate-100 dark:bg-dark-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                    <span>CGPA:</span>
                    <span className="text-sky-500 dark:text-sky-400">
                      {PERSONAL_INFO.education.cgpa} / 10.0
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Role Card */}
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-dark-850/80 backdrop-blur-md p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-500 shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400">
                      Current Position
                    </span>
                  </div>
                  <h4 className="text-lg font-heading font-bold text-slate-900 dark:text-white mt-0.5">
                    GenAI Engineer Intern
                  </h4>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    OxiqAI (Remote)
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                    June 2026 – Present
                  </p>
                </div>
              </div>
            </div>

            {/* System Philosophy Card */}
            <div className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-sky-500/5 via-indigo-500/5 to-transparent p-6">
              <div className="flex items-center gap-2 text-sky-500 mb-2">
                <Code2 className="w-4 h-4" />
                <span className="text-xs font-mono font-semibold uppercase tracking-wider">
                  Engineering Standard
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                &quot;Moving beyond toy LLM wrappers to robust, deterministic AI systems with rigorous testing, latency optimization, and human-in-the-loop safeguards.&quot;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
