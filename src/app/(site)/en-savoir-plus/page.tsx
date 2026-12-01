import type { Metadata } from "next";

import { Section } from "@/components/layout";
import { AccentBand, AccentSection, Button, Heading, PillNav, Placeholder, cx } from "@/components/ui";
import { PageHeader } from "@/components/site/PageHeader";
import { SectionIntro } from "@/components/site/SectionIntro";
import { texteSection, titre3, titreBandeau } from "@/components/site/typo";
import { getEnSavoirPlus } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getEnSavoirPlus();
  return { title: page.surtitre, description: page.introduction };
}

/** Ancres du sommaire, dans l'ordre de `sommaire`. */
const ancres = ["qui-sommes-nous", "mission", "equipe", "partenaires"];

export default async function EnSavoirPlusPage() {
  const page = await getEnSavoirPlus();
  const { quiSommesNous, missionVision, equipe, partenaires, appel } = page;

  return (
    <>
      <PageHeader
        eyebrow={page.surtitre}
        title={page.titre}
        intro={page.introduction}
        className="max-w-[980px]"
        titleClassName="m-0 font-display text-[clamp(40px,5.2vw,76px)] leading-[1.03] font-bold tracking-[-0.024em]"
      >
        <PillNav
          label="Dans cette page"
          items={page.sommaire.map((label, index) => ({ label, href: `#${ancres[index]}` }))}
        />
      </PageHeader>

      {/* Qui sommes-nous */}
      <Section
        id={ancres[0]}
        aria-labelledby="qui-sommes-nous-titre"
        spacing="none"
        stack={false}
        containerClassName="flex flex-wrap items-center justify-between gap-x-[clamp(40px,6vw,88px)] gap-y-10 pb-section"
      >
        <div className="min-w-0 flex-[1_1_400px]">
          <Placeholder description={page.photo} ratio="4 / 3" radius="card-lg" showIcon />
        </div>
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
          <Heading level="section" id="qui-sommes-nous-titre">
            {quiSommesNous.titre}
          </Heading>
          {quiSommesNous.paragraphes.map((paragraphe, index) =>
            index === 0 ? (
              <p key={paragraphe} className={texteSection}>
                {paragraphe}
              </p>
            ) : (
              <p key={paragraphe} className="m-0 text-fg-muted">
                {paragraphe}
              </p>
            ),
          )}
        </div>
      </Section>

      {/* Mission et vision */}
      <Section id={ancres[1]} tone="surface" aria-labelledby="mission-titre">
        <Heading level="section" id="mission-titre">
          {missionVision.titre}
        </Heading>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-6">
          <div className="flex flex-col gap-7 rounded-card-lg bg-ink p-[clamp(28px,3.4vw,48px)] tone-dark">
            <h3 className="m-0 text-eyebrow text-eyebrow-accent uppercase">{missionVision.mission.titre}</h3>
            <p className={cx(titre3, "text-[clamp(22px,2.05vw,30px)] leading-[1.25]")}>
              {missionVision.mission.texte}
            </p>
          </div>
          <div className="flex flex-col gap-7 rounded-card-lg bg-accent p-[clamp(28px,3.4vw,48px)] text-ink">
            <h3 className="m-0 text-eyebrow uppercase">{missionVision.vision.titre}</h3>
            <p className={cx(titre3, "text-[clamp(22px,2.05vw,30px)] leading-[1.25]")}>
              {missionVision.vision.texte}
            </p>
          </div>
        </div>
      </Section>

      {/* Équipe */}
      <Section id={ancres[2]} aria-labelledby="equipe-titre">
        <SectionIntro id="equipe-titre" title={equipe.titre} text={equipe.texte} />
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-6 gap-y-10 p-0">
          {equipe.membres.map((membre, index) => (
            <li key={index} className="revele flex flex-col gap-1.5">
              <Placeholder description={membre.photo} ratio="1 / 1" className="mb-3" />
              <h3 className={cx(titre3, "text-[22px] leading-[1.2]")}>{membre.nom}</h3>
              <p className="m-0 text-small font-semibold">{membre.fonction}</p>
              <p className="m-0 text-small text-fg-muted">{membre.presentation}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Partenaires */}
      <Section id={ancres[3]} tone="surface" aria-labelledby="partenaires-titre">
        <SectionIntro id="partenaires-titre" title={partenaires.titre} text={partenaires.texte} />
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-6 p-0">
          {partenaires.liste.map((partenaire, index) => (
            <li key={index} className="revele flex flex-col gap-1.5 rounded-card bg-white p-6 tone-white">
              <Placeholder description={partenaire.logo} radius="info" className="mb-3 h-24" />
              <h3 className="m-0 text-body font-semibold">{partenaire.nom}</h3>
              <p className="m-0 text-small text-fg-muted">{partenaire.domaine}</p>
              <p className="m-0 text-small text-fg-muted">{partenaire.nature}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Travaillons ensemble */}
      <AccentSection>
        <AccentBand>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3.5">
            <h2 className={titreBandeau}>{appel.titre}</h2>
            <p className="m-0 max-w-[520px]">{appel.texte}</p>
          </div>
          <Button href="/contact" size="lg" icon="arrow">
            {appel.action}
          </Button>
        </AccentBand>
      </AccentSection>
    </>
  );
}
