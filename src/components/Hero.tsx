"use client";

import React from "react";
import { PERSONAL_INFO, STATS_HIGHLIGHTS } from "@/data/portfolio";
import { ArrowRight, FileDown, Mail, Terminal, Sparkles, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-sky-500/15 via-indigo-500/15 to-purple-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium border border-slate-200/80 dark:border-slate-800/90 bg-white/60 dark:bg-dark-850/60 backdrop-blur-md text-slate-700 dark:text-slate-300 shadow-sm mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{PERSONAL_INFO.status}</span>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
            </h1>
            <p className="mt-4 text-xl sm:text-2xl font-heading font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2.5">
              <Terminal className="w-5 h-5 text-sky-500 shrink-0" />
              {PERSONAL_INFO.title}
            </p>
          </motion.div>

          {/* Bio Pitch */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed font-sans"
          >
            {PERSONAL_INFO.shortBio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-mono font-medium bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 transition-all hover:scale-[1.02]"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/resume.pdf"
              download="Pallavi_KP_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-mono font-medium border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-dark-850/80 hover:bg-slate-100 dark:hover:bg-dark-800 text-slate-800 dark:text-slate-200 shadow-sm transition-all"
            >
              <FileDown className="w-4 h-4 text-sky-500" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-mono font-medium border border-transparent hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Get in Touch</span>
            </a>
          </motion.div>

          {/* Highlights strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-14 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
          >
            {STATS_HIGHLIGHTS.map((stat, i) => (
              <div
                key={i}
                className="flex flex-col p-3.5 rounded-xl bg-white/40 dark:bg-dark-900/40 border border-slate-200/50 dark:border-slate-800/50"
              >
                <span className="text-2xl sm:text-3xl font-mono font-bold text-slate-900 dark:text-white bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center text-slate-400 dark:text-slate-400">
        <span className="text-[11px] font-mono tracking-widest uppercase mb-1">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}
