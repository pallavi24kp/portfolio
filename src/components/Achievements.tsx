"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { FileText, Trophy, Users, Award } from "lucide-react";

const ICON_MAP = {
  Publication: <FileText className="w-5 h-5 text-sky-500" />,
  Competition: <Trophy className="w-5 h-5 text-amber-500" />,
  Leadership: <Users className="w-5 h-5 text-indigo-500" />,
};

export function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="05"
          badge="Honors & Impact"
          title="Achievements & Publications"
          description="Peer-reviewed research authorship, algorithmic competition accolades, and technical community leadership."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, index) => (
            <div
              key={index}
              className="relative flex flex-col justify-between rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-dark-850/80 backdrop-blur-md p-6 sm:p-7 shadow-sm hover:border-sky-500/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-dark-800">
                    {ICON_MAP[item.category] || (
                      <Award className="w-5 h-5 text-sky-500" />
                    )}
                  </div>
                  {item.badge && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/20">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-heading font-bold text-slate-900 dark:text-white leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/70 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                {item.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
