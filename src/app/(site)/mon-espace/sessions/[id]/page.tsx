import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Check } from "lucide-react";

import { Section } from "@/components/layout";
import { Breadcrumb, Button, Eyebrow, Heading } from "@/components/ui";
import { LienSessionCard } from "@/components/espace";
import { seDesinscrire } from "@/components/espace/actions-membre";
import { estInscrit, getMembreConnecte, getSession } from "@/lib/data";

// Rendu à la requête (données de session / paramètres d'URL) : à convertir en <Suspense> plus tard.
export const instant = false;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const session = await getSession(id);
  return {
    title: session ? `Session ${session.intitule}` : "Session",
    robots: { index: false, follow: false },
  };
}

export default async function SessionMembrePage({ params }: Props) {
  const { id } = await params;
  const session = await getSession(id);
  if (!session) notFound();

  const membre = await getMembreConnecte();
  if (!membre) redirect(`/connexion?redirect=${encodeURIComponent(`/mon-espace/sessions/${id}`)}`);
  // Le lien n'est visible que par les inscrits : les autres membres retrouvent la fiche de la formation.
  if (!(await estInscrit(session.id, membre.id))) redirect(`/formations/${session.formation.slug}`);

  const { formation } = session;

  return (
    <Section
      spacing="none"
      stack={false}
      containerClassName="flex flex-col gap-[clamp(20px,3vw,36px)] pt-5 pb-section"
    >
      <Breadcrumb
        items={[
          { label: "Mon espace", href: "/mon-espace" },
          { label: formation.titre, href: `/formations/${formation.slug}` },
          { label: "Session" },
        ]}
      />

      <div className="flex flex-wrap items-start gap-x-[clamp(32px,4vw,56px)] gap-y-8">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
          <div className="flex flex-col gap-3.5">
            <Eyebrow>Session de formation · en direct, en ligne</Eyebrow>
            <Heading level="page">{session.intitule}</Heading>
            <p className="m-0 text-lead text-fg-lead">
              {session.dates} · {session.horaires}
            </p>
          </div>

          <p className="m-0 flex items-center gap-3 rounded-info bg-surface px-[18px] py-3.5 font-medium">
            <span
              aria-hidden="true"
              className="inline-flex size-8 flex-none items-center justify-center rounded-full bg-ink text-accent"
            >
              <Check size={20} strokeWidth={2.6} />
            </span>
            Vous êtes inscrit à cette session.
          </p>

          <LienSessionCard lienConnexion={session.lienConnexion} />

          <dl className="m-0 flex flex-col border-b border-line">
            {[
              { terme: "Formateur", valeur: session.formateur },
              { terme: "Durée", valeur: formation.duree.libelle },
              { terme: "Format", valeur: "En direct, en ligne (Google Meet ou Zoom)" },
            ].map((ligne) => (
              <div key={ligne.terme} className="flex flex-wrap gap-x-6 gap-y-1 border-t border-line py-4">
                <dt className="flex-[0_0_160px] text-small text-muted">{ligne.terme}</dt>
                <dd className="m-0 flex-[1_1_200px] font-medium">{ligne.valeur}</dd>
              </div>
            ))}
          </dl>

          <form action={seDesinscrire} className="self-start">
            <input type="hidden" name="sessionId" value={session.id} />
            <Button type="submit" variant="link" size="sm" className="text-muted">
              Se désinscrire de la session
            </Button>
          </form>
        </div>

        <aside
          aria-labelledby="programme-titre"
          className="flex min-w-0 flex-[1_1_320px] flex-col gap-3 rounded-card bg-surface px-7 py-6 tone-surface"
        >
          <h2 id="programme-titre" className="m-0 text-eyebrow text-muted uppercase">
            Programme · {formation.duree.court}
          </h2>
          <ol className="m-0 flex list-none flex-col p-0 text-small font-medium">
            {formation.modules.map((module, index) => (
              <li key={module.titre} className="flex justify-between gap-3 border-t border-divider py-3">
                <span>
                  {index + 1}. {module.titre}
                </span>
                <span className="flex-none text-muted">{module.heures} h</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </Section>
  );
}
