import type { ReactNode } from "react";

import { cx } from "./cx";

export type EyebrowProps = {
  /** Vert sur fond noir uniquement : sur fond clair, la couleur retombe automatiquement sur `muted`. */
  accent?: boolean;
  as?: "p" | "span" | "div";
  className?: string;
  children: ReactNode;
};

/** Surtitre en majuscules au-dessus d'un titre de section ou de page. */
export function Eyebrow({ accent = false, as: Tag = "p", className, children }: EyebrowProps) {
  return (
    <Tag
      className={cx(
        "m-0 text-eyebrow uppercase",
        accent ? "text-eyebrow-accent" : "text-fg-muted",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export type HeadingLevel = "display" | "pageLarge" | "page" | "section" | "card" | "item";
type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export type HeadingProps = {
  /**
   * Style du tableau typographique : display (Titre 1 de page, 42 à 80 px) ;
   * pageLarge (Titre 1 moyen, 40 à 72 px : article, contact, mentions légales, Mon espace, création de compte) ;
   * page (Titre 1 court, formulaires et admin) ; section (Titre 2) ; card (Titre 2 de carte) ; item (Titre 3).
   */
  level: HeadingLevel;
  /** Balise réelle. Par défaut : h1 pour display, pageLarge et page, h2 pour section et card, h3 pour item. */
  as?: HeadingTag;
  id?: string;
  className?: string;
  children: ReactNode;
};

const defaultTag: Record<HeadingLevel, HeadingTag> = {
  display: "h1",
  pageLarge: "h1",
  page: "h1",
  section: "h2",
  card: "h2",
  item: "h3",
};

const levelClasses: Record<HeadingLevel, string> = {
  display: "text-display",
  pageLarge: "text-page-lg",
  page: "text-page",
  section: "text-section",
  card: "text-card",
  item: "text-item",
};

/** Titre en Inter Tight. Choisir `level` pour le style et `as` pour garder l'ordre des titres. */
export function Heading({ level, as, id, className, children }: HeadingProps) {
  const Tag = as ?? defaultTag[level];
  return (
    <Tag id={id} className={cx("m-0 font-display", levelClasses[level], className)}>
      {children}
    </Tag>
  );
}

export type LeadProps = {
  as?: "p" | "div";
  className?: string;
  children: ReactNode;
};

/** Texte d'introduction sous un titre (17 à 21 px, 720 px de large au plus). Couleur adaptée au fond. */
export function Lead({ as: Tag = "p", className, children }: LeadProps) {
  return (
    <Tag className={cx("m-0 max-w-reading text-lead text-fg-lead", className)}>{children}</Tag>
  );
}
