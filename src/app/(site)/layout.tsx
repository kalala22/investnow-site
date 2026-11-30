import type { ReactNode } from "react";

import { SiteFooter, SiteHeader, SkipLink } from "@/components/layout";

// Pages publiques : en-tête, contenu principal (les pages ne rendent pas de <main>), pied de page noir.
export default function SiteLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
