import { ChevronRight } from "lucide-react";

import { Card, Chip, cx } from "@/components/ui";
import type { FormationBientot, FormationDisponible } from "@/lib/types";

export type FormationCardProps = {
  formation: FormationDisponible;
  /** Libellé « Prépare à ». */
  libellePrepareA: string;
  /** Libellé du lien « Voir la fiche » (catalogue) ; absent sur l'accueil. */
  libelleVoirFiche?: string;
  /** Hauteur minimale sur grand écran (380 px accueil, 420 px catalogue). */
  minHeightClassName?: string;
};

/** Carte de formation (catalogue, accueil), entièrement cliquable, à poser sur une section `surface`. */
export function FormationCard({
  formation,
  libellePrepareA,
  libelleVoirFiche,
  minHeightClassName = "md:min-h-[380px]",
}: FormationCardProps) {
  return (
    <Card
      tone="white"
      href={`/formations/${formation.slug}`}
      className={cx(minHeightClassName)}
    >
      <span className="flex flex-wrap gap-2">
        <Chip>{formation.duree.court}</Chip>
        <Chip>{formation.niveauCarte ?? formation.niveau}</Chip>
      </span>
      <h3 className="m-0 mt-2 font-display text-[28px] leading-[1.12] font-semibold tracking-[-0.012em]">
        {formation.titreCarte ?? formation.titre}
      </h3>
      <p className="m-0 text-fg-muted">{formation.resumeCarte}</p>
      <span className="mt-auto flex flex-col gap-1.5 border-t border-divider pt-5">
        <span className="text-label text-fg-muted uppercase">
          {libellePrepareA}
        </span>
        <span className="text-small font-medium">{formation.prepareA}</span>
      </span>
      {libelleVoirFiche ? (
        <span className="inline-flex items-center gap-1.5 text-small font-semibold">
          {libelleVoirFiche}
          <ChevronRight aria-hidden="true" size={16} strokeWidth={2.2} />
        </span>
      ) : null}
    </Card>
  );
}

/** Formation annoncée, sans fiche ni lien (« Bientôt disponible »), contour pointillé. */
export function FormationBientotCard({ formation }: { formation: FormationBientot }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-card border border-dashed border-placeholder-border px-8 py-6">
      <div className="flex flex-col gap-1">
        <span className="text-label text-fg-muted uppercase">
          {formation.statut}
        </span>
        <h3 className="m-0 font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.012em]">
          {formation.titre}
        </h3>
      </div>
      <span className="text-small text-fg-muted">{formation.mention}</span>
    </div>
  );
}
