import type { ReactNode } from "react";

import { cx } from "./cx";

export type StatListProps = {
  className?: string;
  children: ReactNode;
};

/** Liste de chiffres clés (<dl> en grille de 240 px mini). Contient des StatItem. */
export function StatList({ className, children }: StatListProps) {
  return <dl className={cx("m-0 grid-stats", className)}>{children}</dl>;
}

export type StatItemProps = {
  /** Chiffre ou valeur, en Inter Tight 40 px (ex. « 60 à 120 h »). N'afficher que des chiffres réels. */
  value: ReactNode;
  /** Légende sous le chiffre (15 px, muted). */
  label: ReactNode;
  className?: string;
};

/** Chiffre clé avec filet de 2 px au-dessus. À placer dans un StatList (ou un <dl>). */
export function StatItem({ value, label, className }: StatItemProps) {
  return (
    <div className={cx("flex flex-col-reverse gap-1.5 border-t-2 border-current pt-5", className)}>
      <dt className="text-small text-fg-muted">{label}</dt>
      <dd className="m-0 font-display text-stat">{value}</dd>
    </div>
  );
}
