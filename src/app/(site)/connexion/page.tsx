import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";

import { Section } from "@/components/layout";
import { Button, Card, Heading, TextInput } from "@/components/ui";
import { cheminInterne } from "@/components/espace";
import { seConnecter } from "@/components/espace/actions-compte";
import { getFormation, getSession } from "@/lib/data";

// Rendu à la requête (données de session / paramètres d'URL) : à convertir en <Suspense> plus tard.
export const instant = false;

export const metadata: Metadata = { title: "Se connecter" };

type Props = { searchParams: Promise<{ redirect?: string | string[] }> };

/** Intitulé de la session ou de la formation vers laquelle la connexion ramène, s'il y en a une. */
async function intituleCible(chemin: string | null): Promise<string | null> {
  if (!chemin) return null;
  const session = chemin.match(/^\/mon-espace\/sessions\/([^/?#]+)/);
  if (session) return (await getSession(decodeURIComponent(session[1])))?.intitule ?? null;
  const formation = chemin.match(/^\/formations\/([^/?#]+)/);
  if (formation) return (await getFormation(decodeURIComponent(formation[1])))?.titre ?? null;
  return null;
}

export default async function ConnexionPage({ searchParams }: Props) {
  const { redirect } = await searchParams;
  const retour = cheminInterne(Array.isArray(redirect) ? redirect[0] : redirect);
  const intitule = await intituleCible(retour);
  const lienCreation = retour
    ? `/creer-un-compte?redirect=${encodeURIComponent(retour)}`
    : "/creer-un-compte";

  return (
    <Section
      tone="surface"
      spacing="none"
      stack={false}
      containerClassName="flex justify-center py-[clamp(32px,6vw,96px)]"
    >
      <Card tone="white" padding="roomy" gap={5} className="w-full max-w-[520px]">
        {intitule ? (
          <p className="m-0 flex items-start gap-2.5 rounded-info bg-surface px-4 py-3.5 text-small">
            <LockKeyhole aria-hidden="true" size={20} strokeWidth={2} className="mt-px flex-none" />
            <span>
              Connectez-vous pour vous inscrire à la session de {intitule}. Vous y reviendrez
              directement.
            </span>
          </p>
        ) : null}
        <Heading level="page">Se connecter</Heading>

        <form action={seConnecter} className="flex flex-col gap-5">
          {retour ? <input type="hidden" name="redirect" value={retour} /> : null}
          <TextInput
            id="co-email"
            name="email"
            type="email"
            label="Adresse e-mail"
            autoComplete="email"
            placeholder="nom@exemple.com"
            required
          />
          <TextInput
            id="co-mdp"
            name="motDePasse"
            type="password"
            label="Mot de passe"
            autoComplete="current-password"
            required
          />
          <Link
            href="/mot-de-passe-oublie"
            className="inline-flex min-h-11 items-center self-start text-small font-semibold underline underline-offset-4 hover:opacity-80"
          >
            Mot de passe oublié&nbsp;?
          </Link>
          <Button type="submit" size="lg">
            Se connecter
          </Button>
        </form>

        <p className="m-0 border-t border-line pt-4 text-[16px]">
          Pas encore de compte&nbsp;?{" "}
          <Link href={lienCreation} className="font-semibold underline underline-offset-4 hover:opacity-80">
            Créer un compte
          </Link>
        </p>
      </Card>
    </Section>
  );
}
