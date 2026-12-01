import Link from "next/link";
import type { ReactNode } from "react";

import { cx } from "./cx";

export type PillLinkProps = {
  href: string;
  /** Pastille sélectionnée (filtre actif) : fond noir, texte blanc. */
  active?: boolean;
  /** false pour ne pas remonter en haut de page (filtres). */
  scroll?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Pastille cliquable à contour `pill-border` (44 px) : sommaire « Dans cette page »
 * et filtres de la page Actualités.
 */
export function PillLink({ href, active = false, scroll, className, children }: PillLinkProps) {
  return (
    <Link
      href={href}
      scroll={scroll}
      aria-current={active ? "page" : undefined}
      className={cx(
        "inline-flex min-h-11 items-center rounded-pill border px-[18px] text-small transition-[opacity,scale] hover:opacity-80 active:scale-[0.98]",
        active ? "border-ink bg-ink font-semibold text-white" : "border-pill-border bg-white font-medium text-ink",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export type PillNavProps = {
  /** Nom accessible de la navigation (ex. « Dans cette page »). */
  label: string;
  items: { label: string; href: string; active?: boolean }[];
  scroll?: boolean;
  className?: string;
};

/** Rangée de pastilles de navigation (sommaire d'une page, filtres). */
export function PillNav({ label, items, scroll, className }: PillNavProps) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {items.map((item) => (
          <li key={item.href}>
            <PillLink href={item.href} active={item.active} scroll={scroll}>
              {item.label}
            </PillLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
