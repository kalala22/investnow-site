import type { ReactNode } from "react";

import { Card, cx } from "@/components/ui";
import type { CritereEvaluation } from "@/lib/types";

import { titre3 } from "../typo";

/** Couleurs des segments, dans l'ordre des critères (noir, segment intermédiaire, gris clair). */
const segmentClasses = ["bg-ink", "bg-chart-mid", "bg-pill-border"];

export type EvaluationCardProps = {
  titre: string;
  criteres: CritereEvaluation[];
  seuil: string;
  /** Classes de la carte (ex. `revele`). */
  className?: string;
};

/**
 * Carte « Évaluation » d'une fiche. Avec pourcentages : barre de répartition et légende.
 * Sans pourcentage (Langues) : simple liste des épreuves, comme la carte « Méthodes ».
 */
export function EvaluationCard({ titre, criteres, seuil, className }: EvaluationCardProps) {
  const avecPourcentages = criteres.every((c) => typeof c.pourcentage === "number");
  return (
    <FicheListCard titre={titre} className={className}>
      {avecPourcentages ? (
        <>
          <div aria-hidden="true" className="flex h-3.5 gap-1">
            {criteres.map((critere, index) => (
              <div
                key={critere.libelle}
                className={cx("rounded-pill", segmentClasses[index % segmentClasses.length])}
                style={{ flex: `${critere.pourcentage} 1 0` }}
              />
            ))}
          </div>
          <ul className="m-0 flex list-none flex-col p-0">
            {criteres.map((critere, index) => (
              <li
                key={critere.libelle}
                className="flex items-center justify-between gap-4 border-t border-divider py-3.5"
              >
                <span className="inline-flex items-center gap-3 font-medium">
                  <span
                    aria-hidden="true"
                    className={cx("size-3 flex-none rounded-full", segmentClasses[index % segmentClasses.length])}
                  />
                  {critere.libelle}
                </span>
                {/* Espace insécable avant « % ». */}
                <span className="font-semibold">{`${critere.pourcentage} %`}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <SimpleList items={criteres.map((c) => c.libelle)} />
      )}
      <p className="m-0 text-small text-fg-muted">{seuil}</p>
    </FicheListCard>
  );
}

/** Carte blanche à titre de 30 px (Méthodes pédagogiques, Évaluation), sur section `surface`. */
export function FicheListCard({
  titre,
  className,
  children,
}: {
  titre: string;
  /** Classes de la carte (ex. `revele`). */
  className?: string;
  children: ReactNode;
}) {
  return (
    <Card tone="white" padding="roomy" gap={6} className={className}>
      <h2 className={cx(titre3, "text-[30px] leading-[1.12]")}>{titre}</h2>
      {children}
    </Card>
  );
}

/** Liste à filets, texte graisse 500. */
export function SimpleList({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex list-none flex-col p-0">
      {items.map((item) => (
        <li key={item} className="border-t border-divider py-4 font-medium">
          {item}
        </li>
      ))}
    </ul>
  );
}
