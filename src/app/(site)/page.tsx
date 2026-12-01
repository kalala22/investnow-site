import type { Metadata } from "next";
import { ArrowUpRight, BookOpen, Compass, Lock, TrendingUp } from "lucide-react";

import { Section } from "@/components/layout";
import { Button, Card, Chip, Eyebrow, Heading, Placeholder, cx } from "@/components/ui";
import { ArticleCard } from "@/components/site/ArticleCard";
import { FormationCard } from "@/components/site/FormationCard";
import { NewsletterSection } from "@/components/site/NewsletterSection";
import { SplitIntro } from "@/components/site/SectionIntro";
import { StepList } from "@/components/site/StepList";
import { texteSection, titre3, titreMakizar } from "@/components/site/typo";
import {
  getAccueil,
  getCatalogue,
  getDerniersArticles,
  getFormationsAccueil,
  getTextesActualites,
} from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const accueil = await getAccueil();
  return {
    title: { absolute: "Investnow" },
    description: accueil.hero.texte,
  };
}

/** Icônes des trois piliers, dans l'ordre de la maquette. */
const iconesPiliers = [BookOpen, Compass, TrendingUp];

export default async function AccueilPage() {
  const [accueil, formations, catalogue, articles, textesActualites] = await Promise.all([
    getAccueil(),
    getFormationsAccueil(),
    getCatalogue(),
    getDerniersArticles(3),
    getTextesActualites(),
  ]);
  const { hero, mission, makizar, actualites } = accueil;

  return (
    <>
      {/* Bandeau d'accueil */}
      <Section
        tone="dark"
        spacing="none"
        stack={false}
        containerClassName="flex flex-wrap items-center justify-between gap-[clamp(40px,5vw,72px)] py-[clamp(56px,7.5vw,112px)]"
      >
        <div className="flex min-w-0 flex-[1_1_520px] flex-col items-start gap-7">
          <p className="m-0">
            <Chip variant="outlineDark" size="md" weight="medium">
              <span className="sm:hidden">{hero.surtitreMobile}</span>
              <span className="hidden sm:inline">{hero.surtitre}</span>
            </Chip>
          </p>
          <Heading level="display">
            {hero.titre} <span className="text-accent">{hero.titreAccent}</span>
          </Heading>
          <p className="m-0 max-w-[600px] text-lead text-fg-muted">{hero.texte}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button href="/creer-un-compte" variant="accent" size="lg" icon="arrow">
              {hero.actionPrincipale}
            </Button>
            <Button href="/formations" variant="link" icon="chevron">
              {hero.actionSecondaire}
            </Button>
          </div>
        </div>
        <div className="relative w-full max-w-[460px] min-w-0 flex-[1_1_340px] [--ratio-accueil:4/3] sm:[--ratio-accueil:4/5]">
          <Placeholder
            description={hero.photo}
            ratio="var(--ratio-accueil)"
            radius="card-lg"
            showIcon
          />
          <span
            aria-hidden="true"
            className="absolute -top-[18px] -right-[14px] inline-flex size-21 items-center justify-center rounded-full bg-accent text-ink max-sm:-right-2 max-sm:size-16"
          >
            <ArrowUpRight size={38} strokeWidth={2.4} />
          </span>
        </div>
      </Section>

      {/* Notre mission */}
      <Section>
        <div className="flex max-w-[860px] flex-col gap-5">
          <Eyebrow>{mission.surtitre}</Eyebrow>
          <Heading level="section">{mission.titre}</Heading>
          <p className={cx(texteSection, "max-w-reading text-fg-muted")}>{mission.texte}</p>
        </div>
        <ul className="m-0 grid-cards list-none p-0">
          {mission.piliers.map((pilier, index) => {
            const Icone = iconesPiliers[index] ?? BookOpen;
            return (
              <Card as="li" key={pilier.titre} className="revele">
                <span
                  aria-hidden="true"
                  className="inline-flex size-13 items-center justify-center rounded-full bg-ink text-accent"
                >
                  <Icone size={24} strokeWidth={2} />
                </span>
                <h3 className={cx(titre3, "mt-2 text-item")}>{pilier.titre}</h3>
                <p className="m-0 text-fg-muted">{pilier.texte}</p>
              </Card>
            );
          })}
        </ul>
      </Section>

      {/* Nos formations */}
      <Section tone="surface">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="flex max-w-[760px] flex-col gap-5">
            <Eyebrow>{accueil.formations.surtitre}</Eyebrow>
            <Heading level="section">{accueil.formations.titre}</Heading>
          </div>
          <Button href="/formations" variant="link" icon="chevron">
            {accueil.formations.action}
          </Button>
        </div>
        <div className="grid-cards">
          {formations.map((formation) => (
            <FormationCard
              key={formation.slug}
              formation={formation}
              libellePrepareA={catalogue.libellePrepareA}
              className="revele"
            />
          ))}
        </div>
        <p className="m-0 flex items-start gap-2.5 text-small text-fg-muted">
          <Lock aria-hidden="true" size={20} strokeWidth={2} className="mt-px flex-none" />
          <span>{accueil.formations.note}</span>
        </p>
      </Section>

      {/* Makizar */}
      <Section tone="dark" stack={false} containerClassName="flex flex-col gap-[clamp(40px,5vw,72px)]">
        <SplitIntro eyebrow={makizar.surtitre} title={makizar.titre} titleClassName={titreMakizar}>
          <p className={cx(texteSection, "text-fg-muted")}>{makizar.texte}</p>
          <Button href="/nos-actions#makizar" variant="accent" icon="arrow">
            {makizar.action}
          </Button>
        </SplitIntro>
        <StepList items={makizar.etapes} itemClassName="revele" />
      </Section>

      {/* Dernières actualités */}
      <Section
        spacing="none"
        containerClassName="pt-section pb-[clamp(32px,4vw,60px)]"
      >
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <Heading level="section">{actualites.titre}</Heading>
          <Button href="/actualites" variant="link" icon="chevron">
            {actualites.action}
          </Button>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-6 gap-y-10">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              photoPlaceholder={textesActualites.page.photo}
              className="revele"
            />
          ))}
        </div>
      </Section>

      <NewsletterSection />
    </>
  );
}
