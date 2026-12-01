import Link from "next/link";
import type { ReactNode } from "react";

import { cx } from "./cx";

export type CardTone = "surface" | "white" | "dark" | "ink";
export type CardGap = 2 | 3 | 4 | 5 | 6;

export type CardProps = {
  /**
   * surface (défaut) sur une section blanche ; white sur une section surface ;
   * dark (surface-dark) sur une section noire ; ink : bloc noir posé sur un fond clair (lien de connexion d'une session).
   */
  tone?: CardTone;
  /** default : rayon 28 px ; large : rayon 32 px (grandes cartes, blocs d'en-tête). */
  size?: "default" | "large";
  /**
   * default : 32 px (carte) ou clamp(28px, 4vw, 56px) (grande carte) ;
   * roomy : clamp(24px, 3vw, 40px) (formulaires, espace membre, cartes de fiche).
   */
  padding?: "default" | "roomy";
  /** Écart entre les enfants (colonne flex), en unités de 4 px. 16 px par défaut. */
  gap?: CardGap;
  /** Carte entière cliquable : rendue comme un seul lien. */
  href?: string;
  /** Élément HTML (ignoré si `href`). */
  as?: "div" | "article" | "li" | "section" | "aside";
  id?: string;
  "aria-labelledby"?: string;
  className?: string;
  children: ReactNode;
};

const toneClasses: Record<CardTone, string> = {
  surface: "bg-surface tone-surface",
  white: "bg-white tone-white",
  dark: "bg-surface-dark tone-dark",
  ink: "bg-ink tone-dark",
};

const gapClasses: Record<CardGap, string> = {
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
};

/** Carte de contenu (colonne flex). Pas d'ombre : la profondeur vient du fond. */
export function Card({
  tone = "surface",
  size = "default",
  padding = "default",
  gap = 4,
  href,
  as: Tag = "div",
  id,
  className,
  children,
  ...aria
}: CardProps) {
  const classes = cx(
    "flex flex-col",
    gapClasses[gap],
    size === "default" ? "rounded-card" : "rounded-card-lg",
    padding === "roomy"
      ? "p-[clamp(24px,3vw,40px)]"
      : size === "default"
        ? "p-8"
        : "p-[clamp(28px,4vw,56px)]",
    toneClasses[tone],
    // Carte cliquable : `group` (une icône interne peut avancer, cf. chevronNudge), fondu au survol,
    // léger enfoncement au clic ; jamais d'ombre.
    href && "group transition-[opacity,scale] hover:opacity-90 active:scale-[0.99]",
    className,
  );
  if (href) {
    return (
      <Link href={href} id={id} {...aria} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <Tag id={id} {...aria} className={classes}>
      {children}
    </Tag>
  );
}
