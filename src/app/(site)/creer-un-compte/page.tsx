import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

import { Section } from "@/components/layout";
import { Button, Card, Checkbox, Eyebrow, Heading, Lead, TextInput } from "@/components/ui";
import { cheminInterne } from "@/components/espace";
import { creerCompte } from "@/components/espace/actions-compte";

// Rendu à la requête (données de session / paramètres d'URL) : à convertir en <Suspense> plus tard.
export const instant = false;

export const metadata: Metadata = { title: "Créer un compte" };

const avantages = [
  "Inscription gratuite aux sessions de formation",
  "Cours en direct sur Google Meet ou Zoom",
  "Vos sessions et leurs liens dans Mon espace",
] as const;

/** Longueur minimale du mot de passe : à aligner sur la règle de l'API AdonisJS quand elle sera branchée. */
const LONGUEUR_MIN_MOT_DE_PASSE = 8;

type Props = { searchParams: Promise<{ redirect?: string | string[] }> };

export default async function CreerUnComptePage({ searchParams }: Props) {
  const { redirect } = await searchParams;
  const retour = cheminInterne(Array.isArray(redirect) ? redirect[0] : redirect);
  const lienConnexion = retour ? `/connexion?redirect=${encodeURIComponent(retour)}` : "/connexion";

  return (
    <Section
      tone="surface"
      spacing="none"
      stack={false}
      containerClassName="flex flex-wrap items-stretch gap-6 py-[clamp(32px,5vw,80px)]"
    >
      <div className="flex min-w-0 flex-[1_1_420px] flex-col justify-between gap-12 rounded-card-lg bg-ink p-[clamp(24px,4vw,56px)] tone-dark">
        <div className="flex flex-col gap-5">
          <Eyebrow accent>Créer un compte</Eyebrow>
          <Heading level="pageLarge">Rejoignez la communauté Investnow.</Heading>
          <Lead>
            Créez votre compte pour vous inscrire gratuitement aux sessions de formation et suivre
            vos cours en direct.
          </Lead>
        </div>
        {/* Masqués sur téléphone, où l'introduction les résume déjà : le formulaire remonte dans le premier écran. */}
        <ul className="m-0 flex list-none flex-col p-0 max-sm:hidden">
          {avantages.map((avantage) => (
            <li
              key={avantage}
              className="flex items-center gap-3.5 border-t border-divider py-4 font-medium"
            >
              <Check aria-hidden="true" size={20} strokeWidth={2.6} className="flex-none text-check" />
              {avantage}
            </li>
          ))}
        </ul>
      </div>

      <Card tone="white" padding="roomy" gap={5} className="min-w-0 flex-[1_1_420px]">
        <Heading level="card" as="h2">
          Vos informations
        </Heading>
        <form action={creerCompte} className="flex flex-col gap-5">
          {retour ? <input type="hidden" name="redirect" value={retour} /> : null}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
            <TextInput id="cc-nom" name="nom" label="Nom" autoComplete="family-name" required />
            <TextInput id="cc-prenom" name="prenom" label="Prénom" autoComplete="given-name" required />
          </div>
          <TextInput
            id="cc-email"
            name="email"
            type="email"
            label="Adresse e-mail"
            autoComplete="email"
            placeholder="nom@exemple.com"
            required
          />
          <TextInput
            id="cc-mdp"
            name="motDePasse"
            type="password"
            label="Mot de passe"
            autoComplete="new-password"
            minLength={LONGUEUR_MIN_MOT_DE_PASSE}
            hint={`${LONGUEUR_MIN_MOT_DE_PASSE} caractères minimum.`}
            required
          />
          <TextInput
            id="cc-mdp2"
            name="confirmationMotDePasse"
            type="password"
            label="Confirmation du mot de passe"
            autoComplete="new-password"
            minLength={LONGUEUR_MIN_MOT_DE_PASSE}
            required
          />
          <Checkbox
            id="cc-newsletter"
            name="newsletter"
            label="Recevoir la newsletter d'Investnow (facultatif)"
            className="[&_label]:text-[16px]"
          />
          <Button type="submit" size="lg" aria-describedby="cc-confirmation">
            Créer mon compte
          </Button>
          <p id="cc-confirmation" className="m-0 text-small text-fg-muted">
            Vous recevrez un e-mail avec un lien pour confirmer votre adresse.
          </p>
        </form>
        <p className="m-0 border-t border-line pt-4 text-[16px]">
          Déjà membre&nbsp;?{" "}
          <Link href={lienConnexion} className="font-semibold underline underline-offset-4 hover:opacity-80">
            Se connecter
          </Link>
        </p>
      </Card>
    </Section>
  );
}
