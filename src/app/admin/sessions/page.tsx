import type { Metadata } from "next";

import { Button, Chip } from "@/components/ui";
import { AdminIntro, AdminPage, AdminTable, TableLink, Td, Th } from "@/components/espace";
import { getAdminSessions } from "@/lib/data";

export const metadata: Metadata = { title: "Sessions de formation" };

export default async function AdminSessionsPage() {
  const sessions = await getAdminSessions();

  return (
    <AdminPage>
      <AdminIntro
        title="Sessions de formation"
        lead="Créez une session, ajoutez son lien Google Meet ou Zoom et suivez les inscriptions."
        action={
          <Button href="/admin/sessions/nouvelle" size="lg" icon="arrow">
            Créer une session
          </Button>
        }
      />

      <AdminTable minWidth={860} caption="Sessions de formation">
        <thead>
          <tr>
            <Th>Formation</Th>
            <Th>Dates</Th>
            <Th>Lien</Th>
            <Th>Inscrits</Th>
            <Th>Inscriptions</Th>
            <Th>Actions</Th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => (
            <tr key={session.id}>
              <Td strong>{session.intitule}</Td>
              <Td label="Dates">{session.dates}</Td>
              <Td label="Lien">
                {session.lienConnexion ? (
                  <Chip variant="positive">Lien ajouté</Chip>
                ) : (
                  <Chip variant="pending" href={`/admin/sessions/${session.id}`} className="bg-white">
                    Lien manquant · Ajouter
                    <span className="sr-only">, {session.intitule}</span>
                  </Chip>
                )}
              </Td>
              <Td label="Inscrits">
                <TableLink href={`/admin/sessions/${session.id}/inscrits`}>
                  {session.nombreInscrits}
                  <span className="sr-only"> inscrits, {session.intitule}</span>
                </TableLink>
              </Td>
              <Td label="Inscriptions" muted={!session.inscriptionsOuvertes}>
                {session.inscriptionsOuvertes ? "Ouvertes" : "Fermées"}
              </Td>
              <Td>
                <TableLink href={`/admin/sessions/${session.id}`}>
                  Modifier<span className="sr-only">, {session.intitule}</span>
                </TableLink>
              </Td>
            </tr>
          ))}
        </tbody>
      </AdminTable>
    </AdminPage>
  );
}
