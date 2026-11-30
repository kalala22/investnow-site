import type { Metadata } from "next";

import { Section } from "@/components/layout";
import { Button, Card, Eyebrow, Heading, StatusForm, TextInput, Textarea, cx } from "@/components/ui";
import { libelleMaj, texteSection, titreBold } from "@/components/site/typo";
import { getContact } from "@/lib/data";

/** Texte provisoire, à valider : affiché après l'envoi tant que l'API n'est pas branchée. */
const MESSAGE_ENVOI =
  "Votre message est prêt à être envoyé. L'envoi sera actif à la mise en ligne du site.";

export async function generateMetadata(): Promise<Metadata> {
  const contact = await getContact();
  return { title: "Contact", description: contact.introduction };
}

export default async function ContactPage() {
  const contact = await getContact();
  const { formulaire } = contact;

  return (
    <Section
      spacing="none"
      stack={false}
      containerClassName="flex flex-wrap items-start justify-between gap-x-[clamp(40px,6vw,88px)] gap-y-12 pt-[clamp(48px,6.5vw,104px)] pb-section"
    >
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
        <Eyebrow>Contact</Eyebrow>
        <Heading level="pageLarge">{contact.titre}</Heading>
        <p className={cx(texteSection, "text-fg-muted")}>{contact.introduction}</p>
        <dl className="m-0 mt-4 flex flex-col border-b border-divider">
          {contact.coordonnees.map((ligne) => (
            <div key={ligne.libelle} className="flex flex-col gap-1 border-t border-divider py-[18px]">
              <dt className={libelleMaj}>{ligne.libelle}</dt>
              <dd className="m-0 font-medium">{ligne.valeur}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Card padding="roomy" className="min-w-0 flex-[1_1_460px]">
        <StatusForm
          statusMessage={MESSAGE_ENVOI}
          aria-labelledby="contact-formulaire"
          className="flex flex-col gap-5"
        >
        <h2
          id="contact-formulaire"
          className={cx(titreBold, "text-card")}
        >
          {formulaire.titre}
        </h2>
        <TextInput id="ct-nom" name="nom" label={formulaire.nom} autoComplete="name" required />
        <TextInput
          id="ct-email"
          name="email"
          type="email"
          label={formulaire.email}
          placeholder={formulaire.emailExemple}
          autoComplete="email"
          required
        />
        <TextInput id="ct-objet" name="objet" label={formulaire.objet} required />
        <Textarea id="ct-message" name="message" label={formulaire.message} rows={6} required />
        <Button type="submit" size="lg" icon="arrow" className="self-start">
          {formulaire.action}
        </Button>
        </StatusForm>
      </Card>
    </Section>
  );
}
