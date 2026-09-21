"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Writing", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-foundry-ground/90 backdrop-blur-md border-b border-foundry-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="font-heading font-semibold text-base text-ink-primary tracking-tight">
            Pallavi K P
          </span>
          <span className="text-xs text-ink-muted hidden sm:inline font-normal">
            GenAI Systems
          </span>
        </a>

        {/* Desktop Navigation - Natural case, clean spacing */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-ink-secondary hover:text-ink-primary transition-colors font-normal"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="/resume.pdf"
            download="Pallavi_KP_Resume.pdf"
            className="text-xs font-medium px-3.5 py-1.5 rounded border border-foundry-border hover:border-foundry-border-hover bg-foundry-surface text-ink-primary transition-colors"
          >
            Resume (PDF)
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded border border-foundry-border text-ink-secondary focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden px-4 pt-3 pb-6 border-b border-foundry-border bg-foundry-ground">
          <div className="flex flex-col space-y-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm text-ink-secondary hover:text-ink-primary font-normal py-1"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 border-t border-foundry-border">
              <a
                href="/resume.pdf"
                download="Pallavi_KP_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-block text-xs font-medium px-3 py-2 rounded border border-foundry-border text-ink-primary w-full text-center bg-foundry-surface"
              >
                Download Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
