import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LienSessionEmail, objetLienSession } from "@/emails/LienSession";
import { getMembreConnecte, getSession } from "@/lib/data";

// Rendu à la requête (données de session / paramètres d'URL) : à convertir en <Suspense> plus tard.
export const instant = false;

export const metadata: Metadata = { title: "Aperçu de l'e-mail du lien de session" };

type Props = { searchParams: Promise<{ session?: string }> };

/** Aperçu de l'e-mail « Le lien de votre session est disponible », avec les données fictives. */
export default async function ApercuEmailPage({ searchParams }: Props) {
  const { session: sessionId = "1" } = await searchParams;
  const [session, membre] = await Promise.all([getSession(sessionId), getMembreConnecte()]);
  if (!session || !membre) notFound();

  return (
    <div className="mx-auto flex w-full max-w-[680px] flex-col gap-5 px-gutter pt-8 pb-section sm:px-0">
      <dl className="m-0 flex flex-col gap-1 px-2 text-[14px]">
        <div className="flex gap-3">
          <dt className="flex-[0_0_56px] text-muted">De</dt>
          <dd className="m-0 font-medium">Investnow</dd>
        </div>
        <div className="flex gap-3">
          <dt className="flex-[0_0_56px] text-muted">Objet</dt>
          <dd className="m-0 font-semibold">{objetLienSession(session.intitule)}</dd>
        </div>
      </dl>
      <LienSessionEmail
        prenom={membre.prenom}
        intitule={session.intitule}
        dates={session.dates}
        horaires={session.horaires}
        formateur={session.formateur}
        lienConnexion={session.lienConnexion ?? "[Lien Google Meet ou Zoom]"}
      />
    </div>
  );
}
