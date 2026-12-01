import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Breadcrumb, Button } from "@/components/ui";
import { AdminIntro, AdminPage, AdminTable, Td, Th } from "@/components/espace";
import { renvoyerLienSession } from "@/components/espace/actions-admin";
import { getInscrits, getSession } from "@/lib/data";

// Rendu à la requête (données de session / paramètres d'URL) : à convertir en <Suspense> plus tard.
export const instant = false;

export const metadata: Metadata = { title: "Inscrits à la session" };

type Props = { params: Promise<{ id: string }> };

export default async function InscritsPage({ params }: Props) {
  const { id } = await params;
  const [session, inscrits] = await Promise.all([getSession(id), getInscrits(id)]);
  if (!session) notFound();

  const chiffres = [
    { valeur: String(session.nombreInscrits), legende: "membres inscrits" },
    session.lienConnexion
      ? { valeur: "Ajouté", legende: "lien de la session, envoyé par e-mail" }
      : { valeur: "Manquant", legende: "lien de la session" },
    { valeur: session.inscriptionsOuvertes ? "Ouvertes" : "Fermées", legende: "inscriptions" },
  ];

  return (
    <AdminPage variant="detail">
      <Breadcrumb items={[{ label: "Sessions", href: "/admin/sessions" }, { label: "Inscrits" }]} />

      <AdminIntro
        eyebrow={`${session.intitule} · ${session.dates}`}
        title="Inscrits à la session"
        action={
          <>
            <form action={renvoyerLienSession}>
              <input type="hidden" name="sessionId" value={session.id} />
              <Button type="submit" disabled={!session.lienConnexion || inscrits.length === 0} className="px-6">
                Renvoyer le lien par e-mail
              </Button>
            </form>
            <Button href={`/admin/sessions/${session.id}`} variant="outline" className="px-6">
              Modifier la session
            </Button>
          </>
        }
      />

      <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-6">
        {chiffres.map((chiffre) => (
          <div key={chiffre.legende} className="flex flex-col-reverse gap-1.5 rounded-card bg-white p-6 tone-white">
            <dt className="text-small text-fg-muted">{chiffre.legende}</dt>
            <dd className="m-0 font-display text-[36px] leading-[1.1] font-semibold tracking-[-0.02em]">
              {chiffre.valeur}
            </dd>
          </div>
        ))}
      </dl>

      {/* Sans inscrit, le chiffre « 0 membres inscrits » suffit : pas de tableau vide. */}
      {inscrits.length > 0 ? (
      <AdminTable minWidth={640} caption={`Inscrits à la session ${session.intitule}`}>
        <thead>
          <tr>
            <Th>Nom et prénom</Th>
            <Th>Adresse e-mail</Th>
            <Th>Inscrit le</Th>
          </tr>
        </thead>
        <tbody>
          {inscrits.map((inscrit) => (
            <tr key={inscrit.inscriptionId}>
              <Td strong>{inscrit.nomEtPrenom}</Td>
              <Td label="E-mail">{inscrit.email}</Td>
              <Td label="Inscrit le">{inscrit.dateInscription}</Td>
            </tr>
          ))}
        </tbody>
      </AdminTable>
      ) : null}
    </AdminPage>
  );
}
