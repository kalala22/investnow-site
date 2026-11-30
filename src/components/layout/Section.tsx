import type { ReactNode } from "react";

import { cx } from "@/components/ui/cx";
import { Container } from "./Container";

export type SectionTone = "white" | "surface" | "dark";

export type SectionProps = {
  /** Fond de la section. Alterner blanc, surface et noir ; jamais deux sections noires collées. */
  tone?: SectionTone;
  /**
   * default : 64 à 120 px en haut et en bas ;
   * page : en-tête de page (56 à 104 px en haut, 64 à 120 px en bas) ;
   * none : aucun espacement vertical (à gérer soi-même).
   */
  spacing?: "default" | "page" | "none";
  /** Empile les enfants en colonne avec l'écart titre/contenu de la charte (32 à 56 px). Vrai par défaut. */
  stack?: boolean;
  id?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
  className?: string;
  /** Classes du conteneur intérieur. */
  containerClassName?: string;
  children: ReactNode;
};

const toneClasses: Record<SectionTone, string> = {
  white: "bg-white tone-white",
  surface: "bg-surface tone-surface",
  dark: "bg-ink tone-dark",
};

const spacingClasses = {
  default: "py-section",
  page: "pt-page-top pb-section",
  none: "",
} as const;

/** Bande pleine largeur d'une page : fond de la charte + conteneur centré. Les couleurs secondaires s'adaptent au fond. */
export function Section({
  tone = "white",
  spacing = "default",
  stack = true,
  id,
  className,
  containerClassName,
  children,
  ...aria
}: SectionProps) {
  return (
    <section id={id} {...aria} className={cx(toneClasses[tone], className)}>
      <Container
        className={cx(spacingClasses[spacing], stack && "flex flex-col gap-stack", containerClassName)}
      >
        {children}
      </Container>
    </section>
  );
}
