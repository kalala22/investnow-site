import type { Metadata } from "next";

import { PageIntrouvable } from "@/components/site/PageIntrouvable";

export const metadata: Metadata = { title: "Page introuvable" };

// notFound() dans une page publique (formation, article…) : le layout (site) pose l'en-tête et le pied de page.
export default function SiteNotFound() {
  return <PageIntrouvable />;
}
