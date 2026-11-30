import type { ReactNode } from "react";

import { Eyebrow, Heading, cx } from "@/components/ui";

import { texteSection } from "./typo";

export type SectionIntroProps = {
  title: ReactNode;
  eyebrow?: ReactNode;
  /** Surtitre vert (sections noires uniquement ; retombe sur muted ailleurs). */
  eyebrowAccent?: boolean;
  text?: ReactNode;
  id?: string;
  className?: string;
};

/** Titre de section (Titre 2) avec surtitre et texte facultatifs, sur 720 px de large. */
export function SectionIntro({ title, eyebrow, eyebrowAccent, text, id, className }: SectionIntroProps) {
  return (
    <div className={cx("flex max-w-reading flex-col gap-4", className)}>
      {eyebrow ? <Eyebrow accent={eyebrowAccent}>{eyebrow}</Eyebrow> : null}
      <Heading level="section" id={id}>
        {title}
      </Heading>
      {text ? <p className={cx(texteSection, "text-fg-muted")}>{text}</p> : null}
    </div>
  );
}

export type SplitIntroProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  /** Classes complètes du titre h2 (taille propre à la maquette, voir typo.ts). */
  titleClassName: string;
  /** Colonne de droite : texte et action. */
  children: ReactNode;
  className?: string;
};

/**
 * En-tête de section noire en deux colonnes : surtitre vert et grand titre à gauche,
 * texte et bouton à droite (Makizar, Certification). Passe sur une colonne sur mobile.
 */
export function SplitIntro({ eyebrow, title, titleClassName, children, className }: SplitIntroProps) {
  return (
    <div className={cx("flex flex-wrap items-end justify-between gap-x-16 gap-y-7", className)}>
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5">
        <Eyebrow accent>{eyebrow}</Eyebrow>
        <h2 className={titleClassName}>{title}</h2>
      </div>
      <div className="flex min-w-0 max-w-[520px] flex-[1_1_380px] flex-col items-start gap-6">
        {children}
      </div>
    </div>
  );
}
