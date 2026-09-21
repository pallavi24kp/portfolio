"use client";

import React, { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Github, Linkedin, Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from "lucide-react";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 border-b border-foundry-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Direct Communication"
          description="Open for discussions on full-stack AI engineering, multi-agent architectures, or technical collaboration."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Coordinates Card */}
          <div className="md:col-span-7 rounded-md border border-foundry-border bg-foundry-surface p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold text-ink-primary pb-3 border-b border-foundry-border">
                Primary Contact Channels
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <span className="text-xs text-ink-muted block font-medium">
                    Email Address
                  </span>
                  <div className="flex items-center justify-between mt-1.5 flex-wrap gap-2">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-heading font-medium text-base sm:text-lg text-ink-primary hover:text-signal-cobalt transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="text-xs text-ink-secondary hover:text-ink-primary px-2.5 py-1 rounded border border-foundry-border hover:border-foundry-border-hover bg-foundry-elevated flex items-center gap-1.5 transition-colors"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-signal-emerald" />
                          <span className="text-signal-emerald font-medium">Copied to clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-ink-muted" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-5 border-t border-foundry-border">
                  <span className="text-xs text-ink-muted block font-medium">
                    Direct Phone / WhatsApp
                  </span>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Phone className="w-4 h-4 text-ink-muted" />
                    <span className="font-heading font-medium text-sm sm:text-base text-ink-primary">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </div>

                <div className="pt-5 border-t border-foundry-border">
                  <span className="text-xs text-ink-muted block font-medium">
                    Location &amp; Work Modality
                  </span>
                  <div className="flex items-center gap-2 mt-1.5">
                    <MapPin className="w-4 h-4 text-ink-muted" />
                    <span className="font-medium text-sm text-ink-primary">
                      {PERSONAL_INFO.location}
                    </span>
                    <span className="text-xs text-ink-muted">
                      (Open to Onsite, Hybrid &amp; Remote)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-foundry-border">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs font-medium bg-signal-cobalt text-white hover:bg-signal-cobalt-hover transition-colors"
              >
                <Mail className="w-4 h-4" />
                Compose Direct Email
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Network Profiles Card */}
          <div className="md:col-span-5 rounded-md border border-foundry-border bg-foundry-surface p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold text-ink-primary pb-3 border-b border-foundry-border">
                Network &amp; Code Repositories
              </div>

              <div className="mt-6 space-y-3.5">
                <a
                  href="https://github.com/pallavi24kp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded bg-foundry-elevated border border-foundry-border hover:border-foundry-border-hover transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Github className="w-5 h-5 text-ink-primary" />
                    <div>
                      <div className="text-sm font-semibold text-ink-primary group-hover:text-signal-cobalt transition-colors">
                        GitHub Profile
                      </div>
                      <div className="text-xs text-ink-muted">
                        pallavi24kp
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-signal-cobalt transition-colors" />
                </a>

                <a
                  href="https://www.linkedin.com/in/pallavi-k-p-9719ab2a0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded bg-foundry-elevated border border-foundry-border hover:border-foundry-border-hover transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-5 h-5 text-ink-primary" />
                    <div>
                      <div className="text-sm font-semibold text-ink-primary group-hover:text-signal-cobalt transition-colors">
                        LinkedIn Profile
                      </div>
                      <div className="text-xs text-ink-muted">
                        pallavi-k-p
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-signal-cobalt transition-colors" />
                </a>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-foundry-border text-xs text-ink-muted leading-relaxed">
              Available for full-time GenAI and AI/ML engineering roles upon graduation (2027) as well as immediate high-impact internship or research collaborations.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
