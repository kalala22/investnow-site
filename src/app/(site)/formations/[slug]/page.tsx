import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Check, Lock } from "lucide-react";

import { Section } from "@/components/layout";
import { Breadcrumb, Button, Chip, Eyebrow, Heading, cx } from "@/components/ui";
import { SplitIntro } from "@/components/site/SectionIntro";
import { EvaluationCard, FicheListCard, SimpleList } from "@/components/site/fiche/EvaluationCard";
import { SessionsBlock } from "@/components/site/fiche/SessionsBlock";
import { libelleMaj, texteSection, titre3, titreBold, titreCertification } from "@/components/site/typo";
import { getFicheCommune, getFormation, getFormations, getSessionsByFormation } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

// Navigation bloquante assumée (params lus hors <Suspense>) : la page arrive en une fois, ce qui
// permet au titre partagé avec la carte de glisser (ViewTransition). À revoir avec <Suspense> et
// un préchargement par lien quand l'API sera branchée.
export const instant = false;

// Seules les formations qui ont une fiche existent : tout autre slug renvoie une 404
// via notFound() dans la page (dynamicParams n'est pas compatible avec cacheComponents).
export async function generateStaticParams() {
  const formations = await getFormations();
  return formations
    .filter((formation) => formation.disponibilite === "disponible")
    .map((formation) => ({ slug: formation.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const formation = await getFormation(slug);
  if (!formation) return {};
  return { title: formation.titre, description: formation.accroche };
}

/** Au-delà de cette longueur, le titre passe à la taille réduite des maquettes RH et Achats. */
const LONGUEUR_TITRE_LONG = 24;

export default async function FicheFormationPage({ params }: Props) {
  const { slug } = await params;
  const formation = await getFormation(slug);
  if (!formation) notFound();

  const [commune, sessions] = await Promise.all([
    getFicheCommune(),
    getSessionsByFormation(slug, { ouvertesSeulement: true }),
  ]);

  const titreLong = formation.titre.length > LONGUEUR_TITRE_LONG;
  const infos = [
    { libelle: commune.libelles.duree, valeur: formation.duree.libelle },
    { libelle: commune.libelles.prerequis, valeur: formation.prerequis },
    { libelle: commune.libelles.formateur, valeur: formation.formateur },
    { libelle: commune.libelles.attestation, valeur: formation.attestation },
  ];
  // « 10 modules · 60 heures » ; « 6 modules · 120 heures par niveau » pour Langues.
  const resumeProgramme = `${formation.modules.length} modules · ${formation.duree.heures} heures${
    formation.duree.parNiveau ? " par niveau" : ""
  }`;

  return (
    <>
      {/* En-tête */}
      <Section
        spacing="none"
        stack={false}
        containerClassName="flex flex-col gap-[clamp(28px,4vw,56px)] pt-5 pb-page-top"
      >
        <Breadcrumb
          items={[{ label: "Nos formations", href: "/formations" }, { label: formation.titre }]}
        />
        <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-10">
          <div className="flex min-w-0 flex-[1_1_540px] flex-col items-start gap-6">
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {[commune.badge, formation.niveau, formation.domaines]
                .filter((pastille): pastille is string => Boolean(pastille))
                .map((pastille) => (
                  // Pastille qui peut passer à la ligne (domaines longs sur mobile).
                  <li key={pastille}>
                    <Chip size="md" wrap>
                      {pastille}
                    </Chip>
                  </li>
                ))}
            </ul>
            {/* Élément partagé avec le titre de la carte (FormationCard). */}
            <ViewTransition name={`formation-${formation.slug}`} share="morph" default="none">
              <h1
                className={cx(
                  titreBold,
                  "max-w-full tracking-[-0.024em] break-words",
                  titreLong
                    ? "text-[clamp(34px,4.6vw,66px)] leading-[1.04]"
                    : "text-[clamp(44px,6vw,88px)] leading-none",
                )}
              >
                {formation.titre}
              </h1>
            </ViewTransition>
            <p className="m-0 max-w-[620px] text-[clamp(18px,1.6vw,23px)] leading-[1.45] text-fg-muted">
              {formation.accroche}
            </p>
            <Button href="#sessions" size="lg" iconBubble className="mt-2">
              {commune.actionInscription}
            </Button>
            <p className="m-0 flex items-start gap-2.5 text-small text-fg-muted">
              <Lock aria-hidden="true" size={20} strokeWidth={2} className="mt-px flex-none" />
              <span>{commune.noteInscription}</span>
            </p>
          </div>
          <dl className="m-0 flex max-w-[460px] min-w-0 flex-[1_1_360px] flex-col rounded-card bg-surface px-8 py-3 tone-surface">
            {infos.map((info, index) => (
              <div
                key={info.libelle}
                className={cx("flex flex-col gap-1 py-[18px]", index > 0 && "border-t border-divider")}
              >
                <dt className={libelleMaj}>{info.libelle}</dt>
                <dd className="m-0 font-medium">{info.valeur}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Prochaines sessions */}
      <section id="sessions" aria-labelledby="sessions-titre" className="scroll-mt-4 bg-white tone-white">
        <div className="mx-auto w-full max-w-page px-gutter pb-section">
          <SessionsBlock slug={formation.slug} sessions={sessions} textes={commune.sessions} />
        </div>
      </section>

      {/* Ce que vous saurez faire */}
      <Section tone="surface">
        <Heading level="section" className="max-w-[760px]">
          {commune.objectifsTitre}
        </Heading>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-6 p-0">
          {formation.objectifs.map((objectif) => (
            <li
              key={objectif}
              className="flex items-start gap-[18px] rounded-card bg-white px-8 py-7 tone-white max-sm:px-6"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-ink text-accent"
              >
                <Check size={20} strokeWidth={2.6} />
              </span>
              <span className="pt-1.5 text-[19px] leading-[1.4] font-medium">{objectif}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <h3 className={cx(libelleMaj, "m-0")}>{commune.publicsTitre}</h3>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {formation.publics.map((public_) => (
              <li key={public_}>
                <Chip variant="onSurface" size="lg">
                  {public_}
                </Chip>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Niveaux CECRL (Langues) */}
      {formation.niveauxCecrl ? (
        <Section
          spacing="none"
          stack={false}
          containerClassName="flex flex-wrap items-start justify-between gap-x-16 gap-y-10 pt-section"
        >
          <div className="flex max-w-[420px] min-w-0 flex-[1_1_320px] flex-col gap-5">
            <Eyebrow>{commune.niveauxCecrl.surtitre}</Eyebrow>
            <Heading level="section">{commune.niveauxCecrl.titre}</Heading>
          </div>
          <ol className="m-0 flex min-w-0 flex-[999_1_520px] list-none flex-col border-b border-divider p-0">
            {formation.niveauxCecrl.map((niveau) => (
              <li
                key={niveau.code}
                className="revele flex flex-wrap items-baseline gap-x-6 gap-y-1.5 border-t border-divider py-[22px]"
              >
                <span className="w-10 flex-none font-display text-[22px] font-semibold">{niveau.code}</span>
                <span className="flex-[0_0_140px] text-[19px] font-semibold">{niveau.nom}</span>
                <span className="min-w-0 flex-[1_1_300px] text-[16px] text-fg-muted">
                  {niveau.description}
                </span>
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      {/* Programme */}
      <Section
        spacing="default"
        stack={false}
        containerClassName="flex flex-wrap items-start justify-between gap-x-16 gap-y-10"
      >
        <div className="flex max-w-[420px] min-w-0 flex-[1_1_320px] flex-col gap-5">
          <Eyebrow>{resumeProgramme}</Eyebrow>
          <Heading level="section">{commune.programme.titre}</Heading>
          <div className="mt-2 flex flex-col items-start gap-3.5 rounded-media bg-surface p-6 tone-surface">
            <Lock aria-hidden="true" size={24} strokeWidth={2} />
            <p className="m-0 text-[16px]">{commune.programme.texte}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <Button href="/creer-un-compte" size="sm">
                {commune.programme.actionCompte}
              </Button>
              <Button href="/connexion" variant="link" size="sm">
                {commune.programme.actionConnexion}
              </Button>
            </div>
          </div>
        </div>
        <ol className="m-0 flex min-w-0 flex-[999_1_520px] list-none flex-col border-b border-divider p-0">
          {formation.modules.map((module, index) => (
            <li
              key={module.titre}
              className="revele flex items-baseline gap-x-4 border-t border-divider py-[22px] sm:gap-x-6"
            >
              <span
                aria-hidden="true"
                className="w-8 flex-none font-display text-body font-semibold text-fg-muted"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <h3 className="m-0 text-[19px] leading-[1.3] font-semibold">{module.titre}</h3>
                <p className="m-0 text-[16px] text-fg-muted">{module.contenu}</p>
              </div>
              {/* Espace insécable entre le nombre et « h ». */}
              <span className="ml-auto flex-none text-small font-semibold whitespace-nowrap">{`${module.heures} h`}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* Méthodes et évaluation */}
      <Section
        tone="surface"
        stack={false}
        containerClassName="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-6"
      >
        <FicheListCard titre={commune.methodesTitre} className="revele">
          <SimpleList items={formation.methodes} />
        </FicheListCard>
        <EvaluationCard
          titre={commune.evaluationTitre}
          criteres={formation.evaluation}
          seuil={formation.seuil}
          className="revele"
        />
      </Section>

      {/* Certification */}
      <Section tone="dark" stack={false} containerClassName="flex flex-col gap-[clamp(40px,5vw,72px)]">
        <SplitIntro
          eyebrow={commune.certification.surtitre}
          title={formation.certificationTitre}
          titleClassName={titreCertification}
        >
          <p className={cx(texteSection, "text-fg-lead")}>{commune.certification.texte}</p>
          <Button href="#sessions" variant="accent" icon="arrow">
            {commune.certification.action}
          </Button>
        </SplitIntro>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-6 gap-y-8 p-0">
          {formation.certifications.map((certification) => (
            <li
              key={`${certification.organisme}-${certification.nom}`}
              className="revele flex flex-col gap-2.5 border-t border-divider pt-6"
            >
              <span className="text-pastille leading-normal tracking-[0.06em] text-fg-muted uppercase">
                {certification.organisme}
              </span>
              <h3 className={cx(titre3, "text-item")}>{certification.nom}</h3>
              {certification.precision ? (
                <p className="m-0 text-fg-muted">{certification.precision}</p>
              ) : null}
            </li>
          ))}
        </ul>
        <p className="m-0 max-w-[820px] text-small text-fg-muted">{formation.noteCertification}</p>
      </Section>
    </>
  );
}
