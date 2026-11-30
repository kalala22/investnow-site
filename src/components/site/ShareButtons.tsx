"use client";

import { Button, CopyLinkButton, Eyebrow } from "@/components/ui";

export type ShareButtonsProps = {
  /** « Partager » */
  label: string;
  /** Réseaux, dans l'ordre de la maquette : WhatsApp, Facebook, LinkedIn. */
  reseaux: string[];
  /** « Copier le lien » */
  copierLien: string;
  /** Titre de l'article, ajouté au message WhatsApp. */
  titre: string;
};

function urlDePartage(reseau: string, url: string, titre: string): string | null {
  const u = encodeURIComponent(url);
  switch (reseau.toLowerCase()) {
    case "whatsapp":
      return `https://wa.me/?text=${encodeURIComponent(`${titre} ${url}`)}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${u}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${u}`;
    default:
      return null;
  }
}

/** Boutons de partage d'un article (réseaux sociaux et copie du lien de la page). */
export function ShareButtons({ label, reseaux, copierLien, titre }: ShareButtonsProps) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-divider pt-6">
      <Eyebrow as="span">{label}</Eyebrow>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {reseaux.map((reseau) => (
          <Button
            key={reseau}
            variant="outline"
            size="sm"
            onClick={() => {
              const cible = urlDePartage(reseau, window.location.href, titre);
              if (cible) window.open(cible, "_blank", "noopener,noreferrer");
            }}
          >
            {reseau}
          </Button>
        ))}
        <CopyLinkButton pageUrl label={copierLien} variant="outline" size="sm" />
      </div>
    </div>
  );
}
