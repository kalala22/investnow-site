import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Section } from "@/components/layout";
import { Button, Card, Chip, Eyebrow, Heading, Lead, TextInput } from "@/components/ui";
import { MonEspaceNav, NewsletterToggle, estUrl } from "@/components/espace";
import { enregistrerProfil } from "@/components/espace/actions-membre";
import { getMembreConnecte, getSessionsDuMembre } from "@/lib/data";

export const metadata: Metadata = {
  title: "Mon espace",
  robots: { index: false, follow: false },
};

export default async function MonEspacePage() {
  const membre = await getMembreConnecte();
  if (!membre) redirect("/connexion?redirect=/mon-espace");
  const sessions = await getSessionsDuMembre(membre.id);

  return (
    <>
      <Section
        spacing="none"
        stack={false}
        containerClassName="flex flex-col gap-[18px] pt-[clamp(40px,5vw,72px)] pb-[clamp(28px,3.5vw,48px)]"
      >
        <Eyebrow>Mon espace</Eyebrow>
        <Heading level="pageLarge">Bienvenue, {membre.prenom}.</Heading>
        <Lead className="max-w-[680px]">
          Retrouvez ici vos sessions de formation, leurs liens de connexion et les informations de
          votre compte.
        </Lead>
      </Section>

      <Section
        tone="surface"
        spacing="none"
        stack={false}
        containerClassName="flex flex-wrap items-start gap-6 pt-[clamp(24px,3vw,40px)] pb-section"
      >
        <MonEspaceNav />

        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
          <Card
            as="section"
            tone="white"
            padding="roomy"
            gap={6}
            id="mes-sessions"
            aria-labelledby="mes-sessions-titre"
            className="scroll-mt-6"
          >
            <Heading level="card" id="mes-sessions-titre">
              Mes sessions
            </Heading>

            {sessions.length > 0 ? (
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {sessions.map((session) => {
                  const pageSession = `/mon-espace/sessions/${session.id}`;
                  return (
                    <li
                      key={session.id}
                      className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-info bg-surface p-6 tone-surface"
                    >
                      <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-2.5">
                        <div className="flex flex-wrap gap-2">
                          <Chip variant="positive">Inscrit</Chip>
                          <Chip variant="onSurface">En direct, en ligne</Chip>
                        </div>
                        <Heading level="item" as="h3">
                          {session.intitule}
                        </Heading>
                        <p className="m-0 text-small text-fg-muted">
                          {session.dates} · {session.horaires}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                        <Button
                          href={estUrl(session.lienConnexion) ? session.lienConnexion : pageSession}
                          size="lg"
                          icon="arrow"
                        >
                          Rejoindre la session
                          <span className="sr-only">, {session.intitule}</span>
                        </Button>
                        <Button href={pageSession} variant="link" size="sm">
                          Détails
                          <span className="sr-only"> {session.intitule}</span>
                        </Button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : null}

            <p className="m-0 text-small text-fg-muted">
              Le lien Google Meet ou Zoom de chaque session s&apos;affiche ici dès qu&apos;il est
              ajouté par Investnow. Vous le recevez aussi par e-mail.
            </p>
            <Button href="/formations" variant="link" size="sm" icon="chevron" className="self-start underline underline-offset-4">
              Voir les autres formations
            </Button>
          </Card>

          <Card
            as="section"
            tone="white"
            padding="roomy"
            gap={5}
            id="mon-profil"
            aria-labelledby="mon-profil-titre"
            className="scroll-mt-6"
          >
            <Heading level="card" id="mon-profil-titre">
              Mon profil
            </Heading>
            <form action={enregistrerProfil} className="flex flex-col gap-5">
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
                <TextInput
                  id="me-nom"
                  name="nom"
                  label="Nom"
                  autoComplete="family-name"
                  defaultValue={membre.nom}
                  required
                />
                <TextInput
                  id="me-prenom"
                  name="prenom"
                  label="Prénom"
                  autoComplete="given-name"
                  defaultValue={membre.prenom}
                  required
                />
              </div>
              <TextInput
                id="me-email"
                name="email"
                type="email"
                label="Adresse e-mail"
                autoComplete="email"
                defaultValue={membre.email}
                required
              />
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <Button type="submit" size="lg">
                  Enregistrer
                </Button>
                <Button href="/mot-de-passe-oublie" variant="link" size="sm">
                  Modifier le mot de passe
                </Button>
              </div>
            </form>
          </Card>

          <Card
            as="section"
            tone="white"
            padding="roomy"
            id="ma-newsletter"
            aria-labelledby="ma-newsletter-titre"
            className="scroll-mt-6"
          >
            <Heading level="card" id="ma-newsletter-titre">
              Ma newsletter
            </Heading>
            <NewsletterToggle abonne={membre.newsletter} />
          </Card>
        </div>
      </Section>
    </>
  );
}
