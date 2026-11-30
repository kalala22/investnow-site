import { Button, CopyLinkButton, Eyebrow, Heading } from "@/components/ui";

import { estUrl } from "./redirection";

/** Emplacement affiché tant que l'administrateur n'a pas ajouté le lien (texte de la maquette Session). */
const LIEN_ABSENT = "[Lien Google Meet ou Zoom ajouté par l'administrateur]";

/**
 * Bloc noir « Lien de la session » de la page Session, réservé aux inscrits.
 * Le bouton « Rejoindre la session » n'est actif que si le lien est une vraie adresse web.
 */
export function LienSessionCard({ lienConnexion }: { lienConnexion?: string }) {
  const url = estUrl(lienConnexion) ? lienConnexion : undefined;

  return (
    <section
      aria-labelledby="lien-session-titre"
      className="flex flex-col items-start gap-5 rounded-card-lg bg-ink p-[clamp(24px,3.4vw,48px)] tone-dark"
    >
      <Eyebrow accent>Lien de la session</Eyebrow>
      <Heading level="card" id="lien-session-titre">
        Rejoignez le cours en direct.
      </Heading>
      <p className="m-0 w-full rounded-field border border-dashed border-line-dark-strong px-[18px] py-3.5 text-[16px] [overflow-wrap:anywhere] text-soft-dark">
        {lienConnexion ?? LIEN_ABSENT}
      </p>
      <div className="flex flex-wrap gap-3">
        {url ? (
          <Button href={url} variant="accent" size="lg" icon="arrow">
            Rejoindre la session
          </Button>
        ) : (
          <Button variant="accent" size="lg" icon="arrow" disabled>
            Rejoindre la session
          </Button>
        )}
        <CopyLinkButton url={url} variant="outlineDark" size="lg" />
      </div>
      <p className="m-0 text-small text-fg-muted">
        Le lien est réservé aux membres inscrits. Vous le recevez aussi par e-mail dès qu&apos;il est
        ajouté ou modifié.
      </p>
    </section>
  );
}
