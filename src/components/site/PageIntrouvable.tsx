import { Section } from "@/components/layout";
import { Button, Eyebrow, Heading, Lead } from "@/components/ui";

type Lien = { label: string; href: string };

/** Contenu des pages 404 : surtitre, titre, phrase d'explication et deux liens de sortie. */
export function PageIntrouvable({
  texte = "L'adresse est peut-être mal saisie, ou la page a été déplacée. Voici où reprendre.",
  principal = { label: "Voir les formations", href: "/formations" },
  secondaire = { label: "Retour à l'accueil", href: "/" },
  tone = "white",
}: {
  texte?: string;
  principal?: Lien;
  secondaire?: Lien;
  /** surface dans l'admin, dont le fond est déjà surface. */
  tone?: "white" | "surface";
}) {
  return (
    <Section tone={tone} spacing="page" containerClassName="items-start">
      <div className="flex flex-col gap-5">
        <Eyebrow>Erreur 404</Eyebrow>
        <Heading level="page" as="h1">
          Cette page est introuvable.
        </Heading>
        <Lead className="max-w-[600px]">{texte}</Lead>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button href={principal.href} size="lg" icon="chevron">
          {principal.label}
        </Button>
        <Button href={secondaire.href} variant="link" icon="chevron">
          {secondaire.label}
        </Button>
      </div>
    </Section>
  );
}
