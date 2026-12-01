"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

/**
 * Fondu enchaîné entre deux pages (charte §11) : à poser autour de {children} dans un layout.
 * La clé (chemin de la page) fait sortir l'ancienne page et entrer la nouvelle (classe `page`
 * de globals.css) à chaque navigation ; `default="none"` : les autres transitions (envoi d'un
 * formulaire, Suspense) ne déclenchent pas de fondu de toute la page.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
