import type { ReactNode } from "react";

import { PageTransition, SiteFooter, SiteHeader, SkipLink } from "@/components/layout";

// Pages publiques : en-tête (fixe pendant les transitions), contenu principal en fondu enchaîné
// d'une page à l'autre (les pages ne rendent pas de <main>), pied de page noir.
export default function SiteLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="contenu" className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <SiteFooter />
    </>
  );
}
