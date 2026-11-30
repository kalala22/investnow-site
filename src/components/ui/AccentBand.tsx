import type { ReactNode } from "react";

import { Section } from "@/components/layout/Section";

import { cx } from "./cx";

export type AccentBandProps = {
  className?: string;
  children: ReactNode;
};

/**
 * Bandeau vert à texte noir (newsletter, « Travaillons ensemble »). Une seule zone verte de ce type par écran.
 */
export function AccentBand({ className, children }: AccentBandProps) {
  return (
    <div
      className={cx(
        "flex flex-wrap items-center justify-between gap-x-16 gap-y-8 rounded-[clamp(24px,2.8vw,40px)] bg-accent p-[clamp(28px,4.5vw,64px)] text-ink tone-white",
        className,
      )}
    >
      {children}
    </div>
  );
}

export type AccentSectionProps = {
  /** after : la section suit un bloc blanc et réduit sa marge haute (32 à 60 px), comme sur les maquettes. */
  spacingTop?: "default" | "after";
  children: ReactNode;
};

/** Section blanche qui contient un bandeau vert. */
export function AccentSection({ spacingTop = "default", children }: AccentSectionProps) {
  return (
    <Section
      spacing="none"
      stack={false}
      containerClassName={cx(
        "pb-section",
        spacingTop === "after" ? "pt-[clamp(32px,4vw,60px)]" : "pt-section",
      )}
    >
      {children}
    </Section>
  );
}
