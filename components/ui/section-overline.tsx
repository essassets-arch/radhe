import * as React from "react";
import { cn } from "@/lib/utils";

type OverlineTone = "emerald" | "orange" | "blue" | "red" | "light";

const TONE_BAR_CLASSES: Record<OverlineTone, string> = {
  emerald: "bg-[#008744]",
  orange: "bg-[#F37021]",
  blue: "bg-[#0284C7]",
  red: "bg-[#E31E24]",
  light: "bg-emerald-400",
};

export interface SectionOverlineProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  align?: "left" | "center";
  tone?: OverlineTone;
  theme?: "default" | "inverse";
}

/**
 * Architectural typographic overline inspired by industrial engineering design systems
 * (ABB / Siemens Energy / Swiss editorial grids). Responsive across 320px–2560px.
 */
export function SectionOverline({
  children,
  align = "left",
  tone = "emerald",
  theme = "default",
  className,
  ...props
}: SectionOverlineProps) {
  const barClass = TONE_BAR_CLASSES[tone];
  const textClass =
    theme === "inverse"
      ? "text-white/90"
      : "text-neutral-800 dark:text-neutral-200";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 sm:gap-4 py-1 max-w-full select-none",
        align === "center" && "justify-center",
        className
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn("h-[2.5px] w-5 sm:w-9 md:w-11 shrink-0 rounded-[1px]", barClass)}
      />
      <span
        className={cn(
          "text-xs sm:text-sm md:text-[15px] lg:text-base font-bold uppercase tracking-[0.13em] sm:tracking-[0.18em] leading-snug break-words min-w-0",
          textClass
        )}
      >
        {children}
      </span>
      {align === "center" && (
        <span
          aria-hidden="true"
          className={cn("h-[2.5px] w-5 sm:w-9 md:w-11 shrink-0 rounded-[1px]", barClass)}
        />
      )}
    </div>
  );
}
