import type { Metadata } from "next";

import { Section } from "@/components/layout";
import { Button, Card, Chip, Eyebrow, PillNav, Placeholder, StatItem, StatList, cx } from "@/components/ui";
import { NewsletterSection } from "@/components/site/NewsletterSection";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionIntro } from "@/components/site/SectionIntro";
import { StepList } from "@/components/site/StepList";
import { texteSection, titre3, titreMakizar } from "@/components/site/typo";
import { getMakizar, getNosActions } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getNosActions();
  return { title: "Nos actions", description: page.introduction };
}

/** Ancres du sommaire, dans l'ordre de `sommaire`. */
const ancres = ["makizar", "programmes", "realisations"];

export default async function NosActionsPage() {
  const [page, makizar] = await Promise.all([getNosActions(), getMakizar()]);
  const { autresProgrammes, realisations } = page;

  return (
    <>
      <PageHeader eyebrow="Nos actions" title={page.titre} intro={page.introduction} className="max-w-[900px]">
        <PillNav
          label="Dans cette page"
          items={page.sommaire.map((label, index) => ({ label, href: `#${ancres[index]}` }))}
        />
      </PageHeader>

      {/* Makizar */}
      <Section
        id={ancres[0]}
        tone="dark"
        aria-labelledby="makizar-titre"
        stack={false}
        containerClassName="flex flex-col gap-[clamp(48px,6vw,88px)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-[clamp(40px,6vw,88px)] gap-y-10">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col items-start gap-6">
            <Eyebrow accent>{makizar.surtitre}</Eyebrow>
            <h2 id="makizar-titre" className={titreMakizar}>
              {makizar.titre}
            </h2>
            <p className={cx(texteSection, "max-w-[560px] text-fg-lead")}>{makizar.description}</p>
            <ul aria-label="Au programme" className="m-0 flex list-none flex-wrap gap-2 p-0">
              {makizar.programme.map((element) => (
                <li key={element}>
                  <Chip variant="outlineDarkStrong" size="lg">
                    {element}
                  </Chip>
                </li>
              ))}
            </ul>
            <Button
              href="/actualites?categorie=appels-a-candidatures"
              variant="accent"
              icon="arrow"
              className="mt-2"
            >
              {makizar.action}
            </Button>
          </div>
          <div className="w-full max-w-[520px] min-w-0 flex-[1_1_380px]">
            <Placeholder description={makizar.photo} ratio="4 / 3" radius="card-lg" showIcon />
          </div>
        </div>
        <div className="flex flex-col gap-7">
          <h3 className="m-0 text-eyebrow text-fg-muted uppercase">{makizar.etapesTitre}</h3>
          <StepList
            headings={false}
            titleSize="sm"
            items={makizar.etapes.map((titre) => ({ titre }))}
          />
        </div>
      </Section>

      {/* Autres programmes */}
      <Section id={ancres[1]} tone="surface" aria-labelledby="programmes-titre">
        <SectionIntro id="programmes-titre" title={autresProgrammes.titre} text={autresProgrammes.texte} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-6">
          {autresProgrammes.liste.map((programme, index) => (
            <Card key={index} as="article" tone="white" padding="roomy" gap={2} className="revele">
              <h3 className={cx(titre3, "mb-3 text-[30px] leading-[1.12]")}>{programme.nom}</h3>
              <dl className="m-0 flex flex-col">
                {programme.details.map((detail) => (
                  <div
                    key={detail.libelle}
                    className="flex flex-wrap gap-x-6 gap-y-1 border-t border-divider py-4"
                  >
                    <dt className="flex-[0_0_180px] text-small text-fg-muted">{detail.libelle}</dt>
                    <dd className="m-0 flex-[1_1_200px] font-medium">{detail.valeur}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          ))}
        </div>
      </Section>

      {/* Réalisations */}
      <Section
        id={ancres[2]}
        aria-labelledby="realisations-titre"
        spacing="none"
        containerClassName="pt-section pb-[clamp(32px,4vw,60px)]"
      >
        <SectionIntro id="realisations-titre" title={realisations.titre} text={realisations.texte} />
        <StatList>
          {realisations.chiffres.map((chiffre) => (
            <StatItem
              key={chiffre.libelle}
              value={chiffre.valeur}
              label={chiffre.libelle}
              className="revele"
            />
          ))}
        </StatList>
        <div className="grid-cards">
          <figure className="revele m-0 flex min-h-70 flex-col justify-between gap-8 rounded-card bg-surface p-8 tone-surface">
            <blockquote className={cx(titre3, "text-[24px] leading-[1.25]")}>
              {realisations.temoignage.citation}
            </blockquote>
            <figcaption className="text-small text-fg-muted">{realisations.temoignage.auteur}</figcaption>
          </figure>
          {realisations.photos.map((photo, index) => (
            <Placeholder key={index} description={photo} radius="card" className="revele min-h-70" />
          ))}
        </div>
      </Section>

      <NewsletterSection />
    </>
  );
}
