import type { Metadata } from "next";

import { Section } from "@/components/layout";
import { Button, Heading, StatItem, StatList, cx } from "@/components/ui";
import { FormationBientotCard, FormationCard } from "@/components/site/FormationCard";
import { PageHeader } from "@/components/site/PageHeader";
import { SplitIntro } from "@/components/site/SectionIntro";
import { StepList } from "@/components/site/StepList";
import { texteSection, titreBold, titreCertification } from "@/components/site/typo";
import { getCatalogue, getFormations } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const catalogue = await getCatalogue();
  return { title: catalogue.surtitre, description: catalogue.introduction };
}

export default async function FormationsPage() {
  const [catalogue, formations] = await Promise.all([getCatalogue(), getFormations()]);
  const disponibles = formations.filter((f) => f.disponibilite === "disponible");
  const bientot = formations.filter((f) => f.disponibilite === "bientot");

  return (
    <>
      <PageHeader
        eyebrow={catalogue.surtitre}
        title={catalogue.titre}
        intro={catalogue.introduction}
        childrenGap="gap-[clamp(40px,5vw,72px)]"
      >
        <StatList>
          {catalogue.chiffres.map((chiffre) => (
            <StatItem key={chiffre.libelle} value={chiffre.valeur} label={chiffre.libelle} />
          ))}
        </StatList>
      </PageHeader>

      <Section
        tone="surface"
        spacing="none"
        stack={false}
        aria-labelledby="catalogue-titre"
        containerClassName="flex flex-col gap-6 py-[clamp(48px,6vw,96px)]"
      >
        <h2
          id="catalogue-titre"
          className={cx(titreBold, "mb-4 text-[clamp(28px,2.8vw,40px)] leading-[1.1] tracking-[-0.02em]")}
        >
          {catalogue.titreListe}
        </h2>
        <div className="grid-cards">
          {disponibles.map((formation) => (
            <FormationCard
              key={formation.slug}
              formation={formation}
              libellePrepareA={catalogue.libellePrepareA}
              libelleVoirFiche={catalogue.libelleVoirFiche}
              minHeightClassName="md:min-h-[420px]"
            />
          ))}
        </div>
        {bientot.map((formation) => (
          <FormationBientotCard key={formation.slug} formation={formation} className="revele" />
        ))}
      </Section>

      <Section>
        <Heading level="section" className="max-w-[760px]">
          {catalogue.etapes.titre}
        </Heading>
        <StepList variant="bubbles" items={catalogue.etapes.liste} itemClassName="revele" />
      </Section>

      <Section tone="dark" stack={false}>
        <SplitIntro
          eyebrow={catalogue.certification.surtitre}
          title={catalogue.certification.titre}
          titleClassName={titreCertification}
        >
          <p className={cx(texteSection, "text-fg-lead")}>{catalogue.certification.texte}</p>
          <p className="m-0 text-small text-fg-muted">{catalogue.certification.note}</p>
          <Button href="/creer-un-compte" variant="accent" icon="arrow">
            {catalogue.certification.action}
          </Button>
        </SplitIntro>
      </Section>
    </>
  );
}
