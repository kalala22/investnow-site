import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cx } from "./cx";

export type BreadcrumbItem = {
  label: string;
  /** Absent pour la page courante (dernier élément). */
  href?: string;
};

export type BreadcrumbProps = {
  /** Du plus général au plus précis ; le dernier élément est la page courante. */
  items: BreadcrumbItem[];
  className?: string;
};

/** Fil d'Ariane en haut des pages de détail (fiche formation, article, session). */
export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Fil d'Ariane" className={cx("text-small", className)}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-2 p-0">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-x-2">
              {isLast || !item.href ? (
                <span aria-current={isLast ? "page" : undefined} className="font-medium">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-fg-muted hover:underline hover:underline-offset-4"
                >
                  {item.label}
                </Link>
              )}
              {isLast ? null : (
                <ChevronRight aria-hidden="true" size={16} strokeWidth={2} className="text-fg-muted" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
