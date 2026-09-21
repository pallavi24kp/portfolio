import React from "react";

interface SectionHeadingProps {
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 sm:mb-12 ${className}`}>
      <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-ink-primary tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-sm sm:text-base text-ink-secondary max-w-2xl font-normal leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
