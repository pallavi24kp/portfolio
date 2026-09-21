"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 bg-foundry-ground border-t border-foundry-border text-xs text-ink-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-semibold text-ink-primary">
            {PERSONAL_INFO.name}
          </span>
          <span className="mx-2 text-ink-muted">/</span>
          <span>{PERSONAL_INFO.title}</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/pallavi24kp"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink-primary transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/pallavi-k-p-9719ab2a0/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink-primary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-ink-primary transition-colors"
          >
            Email
          </a>
        </div>

        <div className="flex items-center gap-3">
          <span>© {new Date().getFullYear()}</span>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-1.5 rounded border border-foundry-border hover:border-foundry-border-hover bg-foundry-surface text-ink-secondary hover:text-ink-primary transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
