import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { cx } from "@/components/ui";

/**
 * Tableau admin dans sa carte blanche.
 * Sous 640 px, chaque ligne devient une carte empilée : l'en-tête est masqué (gardé pour les
 * lecteurs d'écran) et chaque cellule affiche son libellé (`Td label`) à gauche de sa valeur.
 * À partir de 640 px, tableau classique qui défile horizontalement s'il manque de place.
 */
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
      <table
        style={{ "--table-min-w": `${minWidth}px` } as CSSProperties}
        className={cx(
          "w-full border-collapse text-left sm:min-w-(--table-min-w)",
          // Téléphone : lignes en cartes empilées.
          "max-sm:block max-sm:[&_tbody]:block max-sm:[&_thead]:sr-only",
          "max-sm:[&_tbody_tr]:flex max-sm:[&_tbody_tr]:flex-col max-sm:[&_tbody_tr]:gap-1",
          "max-sm:[&_tbody_tr]:border-b max-sm:[&_tbody_tr]:border-line max-sm:[&_tbody_tr]:py-4",
          "max-sm:[&_tbody_tr:last-child]:border-b-0",
        )}
      >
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
  label,
  children,
}: {
  strong?: boolean;
  muted?: boolean;
  /**
   * Libellé affiché devant la valeur sur téléphone (en général le titre de la colonne).
   * À omettre pour la cellule-titre de la ligne et pour la cellule d'actions.
   */
  label?: string;
  children: ReactNode;
}) {
  return (
    <td
      data-label={label}
      className={cx(
        "border-b border-line px-3 py-3.5 align-middle text-[16px]",
        "max-sm:flex max-sm:min-h-0 max-sm:items-center max-sm:gap-4 max-sm:border-b-0 max-sm:p-0",
        label &&
          "max-sm:before:w-28 max-sm:before:flex-none max-sm:before:text-label max-sm:before:font-semibold max-sm:before:text-muted max-sm:before:uppercase max-sm:before:content-[attr(data-label)]",
        strong && "font-semibold max-sm:text-[17px]",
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
