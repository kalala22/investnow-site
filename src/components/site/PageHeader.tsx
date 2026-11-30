import type { ReactNode } from "react";

import { Section } from "@/components/layout";
import { Eyebrow, Heading, cx } from "@/components/ui";

export type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Classes complètes du h1 quand sa taille diffère du Titre 1 de la charte (voir typo.ts). */
  titleClassName?: string;
  /** Classes du bloc titre (880 px de large par défaut). */
  className?: string;
  /** Sous le titre : sommaire, filtres, chiffres clés… */
  children?: ReactNode;
  /** Espace entre le bloc titre et les enfants (36 px par défaut). */
  childrenGap?: string;
  /** Marge basse de la section. */
  bottomClassName?: string;
};

/** En-tête de page publique sur fond blanc : surtitre, titre 1, introduction, puis contenu optionnel. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  titleClassName,
  className,
  children,
  childrenGap = "gap-9",
  bottomClassName = "pb-[clamp(48px,5.5vw,80px)]",
}: PageHeaderProps) {
  return (
    <Section
      spacing="none"
      stack={false}
      containerClassName={cx("flex flex-col pt-page-top", childrenGap, bottomClassName)}
    >
      <div className={cx("flex max-w-[880px] flex-col gap-6", className)}>
        <Eyebrow>{eyebrow}</Eyebrow>
        {titleClassName ? (
          <h1 className={titleClassName}>{title}</h1>
        ) : (
          <Heading level="display">{title}</Heading>
        )}
        {intro ? <p className="m-0 max-w-[700px] text-lead text-fg-muted">{intro}</p> : null}
      </div>
      {children}
    </Section>
  );
}
