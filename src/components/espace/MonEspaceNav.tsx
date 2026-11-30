"use client";

import { useEffect, useState } from "react";

import { cx } from "@/components/ui";
import { seDeconnecter } from "./actions-membre";

const entrees = [
  { label: "Mes sessions", ancre: "mes-sessions" },
  { label: "Mon profil", ancre: "mon-profil" },
  { label: "Ma newsletter", ancre: "ma-newsletter" },
] as const;

const entreeBase = "flex min-h-12 items-center px-4";

/** Menu latéral de Mon espace : ancres vers les blocs de la page, puis Déconnexion. */
export function MonEspaceNav() {
  const [active, setActive] = useState<string>(entrees[0].ancre);

  useEffect(() => {
    const lireAncre = () => {
      const ancre = window.location.hash.slice(1);
      if (entrees.some((e) => e.ancre === ancre)) setActive(ancre);
    };
    lireAncre();
    window.addEventListener("hashchange", lireAncre);
    return () => window.removeEventListener("hashchange", lireAncre);
  }, []);

  return (
    <nav
      aria-label="Mon espace"
      className="flex min-w-0 flex-[1_1_240px] flex-col gap-0.5 rounded-card bg-white p-3 tone-white"
    >
      {entrees.map((entree) => {
        const estActive = active === entree.ancre;
        return (
          <a
            key={entree.ancre}
            href={`#${entree.ancre}`}
            aria-current={estActive ? "true" : undefined}
            className={cx(
              entreeBase,
              "rounded-info",
              estActive ? "bg-ink font-semibold text-white" : "font-medium hover:bg-surface",
            )}
          >
            {entree.label}
          </a>
        );
      })}
      <form action={seDeconnecter} className="mt-2 border-t border-line">
        <button
          type="submit"
          className={cx(entreeBase, "w-full font-medium text-muted hover:underline hover:underline-offset-4")}
        >
          Déconnexion
        </button>
      </form>
    </nav>
  );
}
