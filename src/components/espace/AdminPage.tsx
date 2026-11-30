import type { ReactNode } from "react";

import { cx } from "@/components/ui";

/**
 * Bande de page admin (le layout pose déjà le fond surface et le <main>).
 * list : haut 32 à 64 px (listes) ; detail : haut 20 px, sous le fil d'Ariane (formulaires, inscrits).
 * narrow : 920 px de large (formulaires).
 */
export function AdminPage({
  variant = "list",
  narrow = false,
  children,
}: {
  variant?: "list" | "detail";
  narrow?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cx(
        "mx-auto flex w-full flex-col px-gutter pb-section",
        narrow ? "max-w-[920px]" : "max-w-page",
        variant === "list" ? "gap-[clamp(24px,3vw,40px)] pt-[clamp(32px,4.5vw,64px)]" : "gap-6 pt-5",
      )}
    >
      {children}
    </div>
  );
}
