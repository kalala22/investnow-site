import Link from "next/link";
import type { ReactNode } from "react";

import { cx } from "./cx";

export type ChipVariant =
  | "neutral"
  | "onSurface"
  | "positive"
  | "pending"
  | "outlineDark"
  | "outlineDarkStrong"
  | "accent";

export type ChipSize = "sm" | "md" | "lg";

export type ChipProps = {
  /**
   * neutral : fond qui s'adapte (surface sur blanc, blanc sur surface, gris foncé sur noir) ;
   * onSurface : blanc forcé ; positive : noir + texte vert (« Inscrit », « Lien ajouté ») ;
   * pending : contour pointillé (« Brouillon », « Lien manquant ») ;
   * outlineDark : contour line-dark, texte soft-dark, sur fond noir (surtitre de l'accueil) ;
   * outlineDarkStrong : contour line-dark-strong, texte blanc, sur fond noir (« Inscriptions ouvertes », programme Makizar) ;
   * accent : fond vert, texte noir, sur fond noir uniquement (« Administration »).
   */
  variant?: ChipVariant;
  /** sm : 30 px, 13 px (charte) ; md : 34 px, 14 px (pastilles d'en-tête de page) ; lg : 36 px, 15 px, graisse 500 (listes de publics, programme). */
  size?: ChipSize;
  /** Graisse du texte. Par défaut : 600 pour sm et md, 500 pour lg. */
  weight?: "medium" | "semibold";
  /** Autorise le retour à la ligne (textes longs sur mobile) ; sinon le texte reste sur une ligne. */
  wrap?: boolean;
  /** Si fourni, la pastille devient un lien (cible portée à 44 px). */
  href?: string;
  className?: string;
  children: ReactNode;
};

const variantClasses: Record<ChipVariant, string> = {
  neutral: "bg-chip",
  onSurface: "bg-white text-ink",
  positive: "bg-ink text-accent",
  pending: "border border-dashed border-current bg-transparent",
  outlineDark: "border border-line-dark text-soft-dark",
  outlineDarkStrong: "border border-line-dark-strong text-white",
  accent: "bg-accent text-ink",
};

const sizeClasses: Record<ChipSize, string> = {
  sm: "min-h-7.5 px-3 text-pastille",
  md: "min-h-8.5 px-3.5 text-[14px]",
  lg: "min-h-9 px-4 text-small",
};

/** Pastille d'information ou d'état (durée, niveau, catégorie, statut d'inscription). */
export function Chip({
  variant = "neutral",
  size = "sm",
  weight,
  wrap = false,
  href,
  className,
  children,
}: ChipProps) {
  const fontWeight = weight ?? (size === "lg" ? "medium" : "semibold");
  const classes = cx(
    "inline-flex items-center rounded-pill",
    sizeClasses[size],
    fontWeight === "medium" ? "font-medium" : "font-semibold",
    wrap ? "py-1 leading-tight whitespace-normal" : "leading-none whitespace-nowrap",
    variantClasses[variant],
    href && "min-h-11 transition-[opacity,scale] hover:opacity-80 active:scale-[0.98]",
    className,
  );
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return <span className={classes}>{children}</span>;
}
