"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type RevealMoreProps = {
  showLabel: string;
  hideLabel: string;
  variant: "projects" | "prs";
  children: ReactNode;
};

export function RevealMore({ showLabel, hideLabel, variant, children }: RevealMoreProps) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();

  return (
    <div>
      <div
        id={contentId}
        hidden={!expanded}
        className={variant === "projects" ? "mt-4 divide-y divide-border border-t border-border" : ""}
      >
        {children}
      </div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => setExpanded((current) => !current)}
        className={
          variant === "projects"
            ? "mx-auto mt-5 flex cursor-pointer items-center gap-1.5 rounded-[var(--radius-small)] border border-primary px-4 py-2 text-sm font-medium text-accent-hover transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            : "mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-sm font-medium text-text-body transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        }
      >
        {expanded ? hideLabel : showLabel}
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`transition-transform motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}
        />
      </button>
    </div>
  );
}
