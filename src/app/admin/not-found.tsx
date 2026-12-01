import type { Metadata } from "next";

import { PageIntrouvable } from "@/components/site/PageIntrouvable";

export const metadata: Metadata = { title: "Page introuvable" };

// notFound() dans l'admin (session ou article supprimé) : liens de retour vers les listes.
export default function AdminNotFound() {
  return (
    <PageIntrouvable
      tone="surface"
      texte="Cette session ou cet article n'existe pas, ou a été supprimé."
      principal={{ label: "Voir les sessions", href: "/admin/sessions" }}
      secondaire={{ label: "Voir les actualités", href: "/admin/actualites" }}
    />
  );
}
