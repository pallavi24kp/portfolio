"use client";

import React, { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/portfolio";
import { ProjectCategory, Project } from "@/types";
import { ExternalLink, Github } from "lucide-react";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "GenAI",
  "ML",
  "Full-Stack",
  "Blockchain",
  "Team Project",
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  const flagship = filtered.find((p) => p.id === "aetherguard");
  const liveProjects = filtered.filter(
    (p) => (p.id === "food-safety" || p.id === "transitops") && p.id !== flagship?.id
  );
  const remaining = filtered.filter(
    (p) => p.id !== "aetherguard" && p.id !== "food-safety" && p.id !== "transitops"
  );

  return (
    <section id="projects" className="py-16 sm:py-24 border-b border-foundry-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-foundry-border">
          <SectionHeading
            title="Selected Engineering Systems"
            description="Geospatial intelligence platforms, enterprise GraphRAG, and multimodal diagnostic models."
            className="mb-0"
          />

          {/* Quiet text-tab filters */}
          <div className="flex flex-wrap items-center gap-1.5 self-start md:self-auto">
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(cat)).length;
              const isActive = activeCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                    isActive
                      ? "bg-foundry-elevated text-ink-primary font-semibold border border-foundry-border"
                      : "text-ink-secondary hover:text-ink-primary hover:bg-foundry-elevated/50"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* PROJECTS CONTAINER */}
        <div className="mt-12 space-y-16">
          {/* 1. FLAGSHIP PROJECT: Asymmetric Command Center Spread (The Bold Anchor) */}
          {flagship && (
            <div className="rounded-md border border-foundry-border bg-foundry-surface p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-foundry-border text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-signal-cobalt">
                    Flagship System Blueprint
                  </span>
                  <span className="text-ink-muted">/</span>
                  <span className="text-ink-secondary">
                    Geospatial Intelligence Platform
                  </span>
                </div>
                <div className="text-xs text-ink-muted">
                  Codename {flagship.codename}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-2xl sm:text-4xl font-heading font-bold text-ink-primary tracking-tight">
                  {flagship.title}
                </h3>
                <p className="mt-3 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-3xl font-normal">
                  {flagship.hook}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Narrative Column */}
                <div className="lg:col-span-8 space-y-6">
                  <ul className="space-y-3 text-sm text-ink-secondary">
                    {flagship.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-3 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-signal-cobalt mt-2 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-6 border-t border-foundry-border flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {flagship.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded text-xs text-ink-secondary bg-foundry-elevated border border-foundry-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {flagship.githubUrl && (
                      <a
                        href={flagship.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium px-4 py-2 rounded border border-foundry-border hover:border-foundry-border-hover bg-foundry-elevated text-ink-primary transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        Source Repository
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Architectural Parameter Ledger */}
                <div className="lg:col-span-4 rounded border border-foundry-border bg-foundry-elevated p-6 space-y-4">
                  <div className="text-xs font-semibold text-ink-primary pb-2.5 border-b border-foundry-border">
                    Architecture Specifications
                  </div>
                  {flagship.metrics.map((m, mi) => (
                    <div key={mi} className="flex items-baseline justify-between py-1">
                      <span className="text-xs text-ink-secondary">
                        {m.label}
                      </span>
                      <span className="font-heading font-semibold text-sm text-ink-primary">
                        {m.value}
                      </span>
                    </div>
                  ))}
                  <div className="pt-3 border-t border-foundry-border text-xs text-ink-muted leading-normal">
                    Production model-promotion gate with 15-minute live Celery worker polling.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. PRODUCTION DEPLOYMENTS: Paired Deep Modules */}
          {liveProjects.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-ink-secondary mb-5">
                Active Live Deployments
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                {liveProjects.map((p) => (
                  <LiveProjectModule key={p.id} project={p} />
                ))}
              </div>
            </div>
          )}

          {/* 3. SYSTEMS & RESEARCH LEDGER: Clean Horizontal Ledger */}
          {remaining.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-ink-secondary mb-5">
                Specialized Systems and Applied Research
              </div>
              <div className="divide-y divide-foundry-border border-y border-foundry-border">
                {remaining.map((p) => (
                  <LedgerProjectRow key={p.id} project={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function LiveProjectModule({ project }: { project: Project }) {
  return (
    <div className="flex flex-col justify-between rounded-md border border-foundry-border bg-foundry-surface p-6 sm:p-7">
      <div>
        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-foundry-border text-xs">
          <div className="text-ink-muted">
            {project.isTeamProject ? (
              <span className="font-medium text-ink-primary">
                Team Project (Odoo Hackathon &apos;26)
              </span>
            ) : (
              <span>{project.categories.filter((c) => c !== "All").join(", ")}</span>
            )}
          </div>

          {project.liveUrl && (
            <span className="text-signal-emerald text-xs font-medium flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-signal-emerald inline-block" />
              Live Deployment
            </span>
          )}
        </div>

        <h4 className="mt-4 text-xl font-heading font-semibold text-ink-primary tracking-tight">
          {project.title}
        </h4>

        <p className="mt-2 text-sm text-ink-secondary leading-relaxed font-normal">
          {project.hook}
        </p>

        {/* Metrics strip */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-3 p-3 rounded bg-foundry-elevated border border-foundry-border text-xs">
            {project.metrics.map((m, mi) => (
              <div key={mi}>
                <div className="text-[11px] text-ink-muted">
                  {m.label}
                </div>
                <div className="font-heading font-semibold text-ink-primary text-xs mt-0.5">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        )}

        <ul className="mt-4 space-y-2 text-xs text-ink-secondary">
          {project.bullets.map((b, bi) => (
            <li key={bi} className="flex items-start gap-2.5 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-signal-cobalt mt-1.5 shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {project.isTeamProject && project.teamMembers && (
          <div className="mt-4 pt-3 border-t border-foundry-border text-xs text-ink-muted">
            Collaborative team project with {project.teamMembers}
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-foundry-border">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-xs text-ink-secondary bg-foundry-elevated border border-foundry-border"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors"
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
              className="inline-flex items-center gap-1.5 text-signal-cobalt hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open Live System
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function LedgerProjectRow({ project }: { project: Project }) {
  return (
    <div className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Col 1: Title & Hook */}
      <div className="lg:col-span-4">
        <div className="text-xs text-ink-muted mb-1.5">
          {project.categories.filter((c) => c !== "All").join(", ")}
        </div>
        <h4 className="text-lg font-heading font-semibold text-ink-primary tracking-tight">
          {project.title}
        </h4>
        <p className="mt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
          {project.hook}
        </p>

        {project.githubUrl && (
          <div className="mt-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink-primary transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              Repository
            </a>
          </div>
        )}
      </div>

      {/* Col 2: Bullets & Specs */}
      <div className="lg:col-span-8 space-y-4">
        <ul className="space-y-2 text-xs sm:text-sm text-ink-secondary">
          {project.bullets.map((b, bi) => (
            <li key={bi} className="flex items-start gap-2.5 leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-foundry-border-hover mt-2 shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-foundry-border">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-xs text-ink-secondary bg-foundry-elevated border border-foundry-border"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div className="flex items-center gap-4 text-xs">
              {project.metrics.map((m, mi) => (
                <div key={mi} className="text-right">
                  <span className="text-ink-muted mr-1.5">{m.label}:</span>
                  <span className="font-heading font-medium text-ink-primary">{m.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
