import React from "react";

interface SectionHeadingProps {
  number?: string;
  badge?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  number,
  badge,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide uppercase bg-sky-500/10 dark:bg-sky-400/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 dark:border-sky-400/20 mb-3">
        {number && <span className="text-sky-500/70 font-semibold">{number}</span>}
        {badge && <span>{badge}</span>}
      </div>
      <h2 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
