import type { Metadata } from "next";
import Link from "next/link";

import { Section } from "@/components/layout";
import { Button, Card, Heading, Lead, StatusForm, TextInput } from "@/components/ui";
import { demanderNouveauMotDePasse } from "@/components/espace/actions-compte";

export const metadata: Metadata = { title: "Mot de passe oublié" };

/** Texte provisoire, à valider : affiché après l'envoi tant que l'API n'est pas branchée. */
const MESSAGE_ENVOI =
  "Votre demande est prête à être envoyée. L'envoi sera actif à la mise en ligne du site.";

export default function MotDePasseOubliePage() {
  return (
    <Section
      tone="surface"
      spacing="none"
      stack={false}
      containerClassName="flex justify-center py-[clamp(32px,6vw,96px)]"
    >
      <Card tone="white" padding="roomy" gap={5} className="w-full max-w-[520px]">
        <Heading level="page">Mot de passe oublié&nbsp;?</Heading>
        <Lead>
          Indiquez l&apos;adresse e-mail de votre compte. Vous recevrez un lien pour choisir un
          nouveau mot de passe.
        </Lead>
        <StatusForm
          action={demanderNouveauMotDePasse}
          statusMessage={MESSAGE_ENVOI}
          className="flex flex-col gap-5"
        >
          <TextInput
            id="mo-email"
            name="email"
            type="email"
            label="Adresse e-mail"
            autoComplete="email"
            placeholder="nom@exemple.com"
            required
          />
          <Button type="submit" size="lg">
            Envoyer le lien
          </Button>
        </StatusForm>
        <Link
          href="/connexion"
          className="inline-flex min-h-11 items-center self-start text-small font-semibold underline underline-offset-4 hover:opacity-80"
        >
          Retour à la connexion
        </Link>
      </Card>
    </Section>
  );
}
