"use client";

import React from "react";
import { Project } from "@/types";
import { ExternalLink, Github, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/70 dark:border-slate-800/80 bg-white/70 dark:bg-dark-850/80 backdrop-blur-md p-6 sm:p-7 shadow-sm hover:shadow-xl hover:shadow-sky-500/5 dark:hover:shadow-sky-500/10 hover:border-sky-400/40 dark:hover:border-sky-500/40 transition-all duration-300"
    >
      {/* Top ambient glow on hover */}
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-sky-500/0 group-hover:via-sky-400/50 to-transparent transition-all duration-500 rounded-t-2xl" />

      <div>
        {/* Header badges row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            {project.codename && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-mono font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/20">
                <Sparkles className="w-3 h-3 text-sky-500" />
                {project.codename}
              </span>
            )}
            {project.isTeamProject && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/20">
                <Users className="w-3 h-3 text-purple-500" />
                Team Project
              </span>
            )}
          </div>

          {/* Live indicator if active deployment */}
          {project.liveUrl && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Live Demo
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-heading font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-sky-500 dark:group-hover:text-sky-400 transition-colors">
          {project.title}
        </h3>

        {/* One-line Hook */}
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
          {project.hook}
        </p>

        {/* Metric Highlights Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-dark-900/90 border border-slate-200/60 dark:border-slate-800/60">
            {project.metrics.map((m, mi) => (
              <div key={mi} className="flex flex-col">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-400">
                  {m.label}
                </span>
                <span className="text-xs sm:text-sm font-mono font-bold text-slate-800 dark:text-slate-100">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Bullets */}
        <ul className="mt-5 space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          {project.bullets.map((bullet, bi) => (
            <li key={bi} className="flex items-start gap-2 leading-relaxed">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 mt-1.5 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Team credit if applicable */}
        {project.isTeamProject && project.teamMembers && (
          <div className="mt-4 pt-3 border-t border-slate-200/50 dark:border-slate-800/60 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Built with:
            </span>{" "}
            {project.teamMembers}
          </div>
        )}
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200/60 dark:border-slate-800/70">
        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-dark-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/50"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-dark-800 dark:hover:bg-dark-750 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/60 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              Source Code
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-3.5 py-2 rounded-lg bg-sky-500 hover:bg-sky-600 text-white shadow-sm shadow-sky-500/20 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
