import Link from "next/link";

import { Button, Chip, Eyebrow } from "@/components/ui";
import type { Session } from "@/lib/types";

export type SessionsBlockProps = {
  slug: string;
  sessions: Session[];
  textes: {
    surtitre: string;
    titre: string;
    texte: string;
    inscriptionsOuvertes: string;
    action: string;
    annonce: string;
    lienAnnonce: string;
  };
};

/**
 * Bloc noir « Prochaines sessions » sous l'en-tête d'une fiche.
 * Le bouton « S'inscrire » mène à la connexion, avec retour vers la fiche.
 */
export function SessionsBlock({ slug, sessions, textes }: SessionsBlockProps) {
  // La page /connexion reconnaît le chemin /formations/{slug} pour afficher son bandeau d'inscription.
  const redirect = encodeURIComponent(`/formations/${slug}`);
  return (
    <div className="flex flex-col gap-[clamp(24px,3vw,40px)] rounded-[clamp(24px,2.8vw,40px)] bg-ink p-[clamp(24px,4vw,56px)] tone-dark">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
          <Eyebrow accent>{textes.surtitre}</Eyebrow>
          <h2
            id="sessions-titre"
            className="m-0 font-display text-[clamp(30px,3.4vw,48px)] leading-[1.06] font-bold tracking-[-0.02em]"
          >
            {textes.titre}
          </h2>
        </div>
        <p className="m-0 max-w-[480px] min-w-0 flex-[1_1_340px] text-fg-lead">{textes.texte}</p>
      </div>

      {sessions.length > 0 ? (
        <ul className="m-0 flex list-none flex-col border-b border-divider p-0">
          {sessions.map((session) => (
            <li
              key={session.id}
              className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-divider py-[22px]"
            >
              <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1.5">
                <h3 className="m-0 font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.012em]">
                  {session.dates}
                </h3>
                <p className="m-0 text-small text-fg-muted">
                  {[session.precision, session.horaires, session.formateur].filter(Boolean).join(" · ")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {session.inscriptionsOuvertes ? (
                  <Chip variant="outlineDarkStrong">{textes.inscriptionsOuvertes}</Chip>
                ) : null}
                <Button href={`/connexion?redirect=${redirect}`} variant="accent" icon="arrow">
                  {textes.action}
                  <span className="sr-only">, {session.dates}</span>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      <p className="m-0 text-small text-fg-muted">
        {textes.annonce}{" "}
        <Link
          href="/actualites"
          className="font-semibold text-white underline underline-offset-4 hover:opacity-80"
        >
          {textes.lienAnnonce}
        </Link>
        .
      </p>
    </div>
  );
}
