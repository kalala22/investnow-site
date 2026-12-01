import type { Metadata } from "next";

import { SiteFooter, SiteHeader, SkipLink } from "@/components/layout";
import { PageIntrouvable } from "@/components/site/PageIntrouvable";

export const metadata: Metadata = { title: "Page introuvable" };

// Adresse qui ne correspond à aucune route : seul le layout racine s'applique,
// on reprend donc ici l'en-tête et le pied de page publics.
export default function NotFound() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="contenu" className="flex-1">
        <PageIntrouvable />
      </main>
      <SiteFooter />
    </>
  );
}
