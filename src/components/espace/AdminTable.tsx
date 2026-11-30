import Link from "next/link";
import type { ReactNode } from "react";

import { cx } from "@/components/ui";

/** Tableau admin dans sa carte blanche ; défile horizontalement sur téléphone. */
export function AdminTable({
  minWidth,
  caption,
  children,
}: {
  /** Largeur minimale du tableau, en px (860 pour les listes, 640 pour les inscrits). */
  minWidth: number;
  /** Légende pour les lecteurs d'écran. */
  caption: string;
  children: ReactNode;
}) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="relative overflow-x-auto rounded-card bg-white px-[clamp(12px,2vw,28px)] pt-2 pb-3 tone-white"
    >
      <table style={{ minWidth }} className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>
  );
}

/** En-tête de colonne : surtitre 12 px, filet noir. */
export function Th({ children }: { children: ReactNode }) {
  return (
    <th
      scope="col"
      className="border-b border-ink px-3 py-4 text-label whitespace-nowrap text-muted uppercase"
    >
      {children}
    </th>
  );
}

/** Cellule : 16 px, filet clair. */
export function Td({
  strong = false,
  muted = false,
  children,
}: {
  strong?: boolean;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <td
      className={cx(
        "border-b border-line px-3 py-3.5 align-middle text-[16px]",
        strong && "font-semibold",
        muted && "text-muted",
      )}
    >
      {children}
    </td>
  );
}

/** Lien de tableau (« Modifier », nombre d'inscrits) : 15 px, souligné, cible de 44 px. */
export function TableLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center text-small font-semibold underline underline-offset-4 hover:opacity-80"
    >
      {children}
    </Link>
  );
}
