import { Breadcrumb, Button, Card, Checkbox, Heading, Select, TextInput } from "@/components/ui";
import type { FormationDisponible, SessionAvecFormation } from "@/lib/types";

import { enregistrerSession } from "./actions-admin";
import { AdminPage } from "./AdminPage";

export type SessionFormProps = {
  /** Session à modifier ; absente pour une création. */
  session?: SessionAvecFormation;
  formations: FormationDisponible[];
};

/** Formulaire de session (maquette Admin-session), commun à la création et à la modification. */
export function SessionForm({ session, formations }: SessionFormProps) {
  const titre = session ? "Modifier la session" : "Créer une session";

  return (
    <AdminPage variant="detail" narrow>
      <Breadcrumb items={[{ label: "Sessions", href: "/admin/sessions" }, { label: titre }]} />
      <Heading level="page">{titre}</Heading>

      <form action={enregistrerSession} className="flex flex-col gap-6">
        {session ? <input type="hidden" name="id" value={session.id} /> : null}
        {/* La précision (ex. la langue) n'a pas de champ dans la maquette : on la conserve telle quelle. */}
        {session?.precision ? <input type="hidden" name="precision" value={session.precision} /> : null}

        <Card as="section" tone="white" padding="roomy" gap={5} aria-labelledby="as-titre-session">
          <Heading level="card" id="as-titre-session">
            La session
          </Heading>
          <Select
            id="as-formation"
            name="formationSlug"
            label="Formation"
            required
            autoComplete="off"
            defaultValue={session?.formationSlug}
          >
            {formations.map((formation) => (
              <option key={formation.slug} value={formation.slug}>
                {formation.titre}
              </option>
            ))}
          </Select>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4">
            <TextInput
              id="as-debut"
              name="dateDebut"
              type="date"
              label="Date de début"
              autoComplete="off"
              defaultValue={session?.dateDebut}
            />
            <TextInput
              id="as-fin"
              name="dateFin"
              type="date"
              label="Date de fin"
              autoComplete="off"
              defaultValue={session?.dateFin}
            />
          </div>
          <TextInput
            id="as-horaires"
            name="horaires"
            label="Jours et horaires"
            hint="Affichés tels quels sur la fiche de la formation."
            autoComplete="off"
            defaultValue={session?.horaires}
          />
          <TextInput
            id="as-formateur"
            name="formateur"
            label="Formateur"
            autoComplete="off"
            defaultValue={session?.formateur}
          />
        </Card>

        <Card as="section" tone="ink" padding="roomy" gap={5} aria-labelledby="as-titre-lien">
          <Heading level="card" id="as-titre-lien">
            Le lien de connexion
          </Heading>
          <TextInput
            id="as-lien"
            name="lienConnexion"
            type="url"
            label="Lien Google Meet ou Zoom"
            placeholder="https://"
            hint="Seuls les membres inscrits à la session voient ce lien. Vous pouvez l'ajouter ou le modifier plus tard."
            autoComplete="off"
            defaultValue={session?.lienConnexion}
          />
          <Checkbox
            id="as-envoi"
            name="envoyerLienParEmail"
            label="Envoyer le lien par e-mail aux inscrits"
            hint="Chaque membre inscrit à la session reçoit un e-mail avec le lien. Un nouvel e-mail part si vous modifiez le lien."
            defaultChecked
            hintAlign="start"
            className="[&_label]:font-medium"
          />
        </Card>

        <Card as="section" tone="white" padding="roomy" gap={3} aria-labelledby="as-titre-inscriptions">
          <Heading level="card" id="as-titre-inscriptions">
            Les inscriptions
          </Heading>
          <Checkbox
            id="as-ouvertes"
            name="inscriptionsOuvertes"
            label="Inscriptions ouvertes"
            hint="L'inscription est libre et gratuite pour tout membre connecté. Décochez pour fermer les inscriptions."
            defaultChecked={session?.inscriptionsOuvertes ?? true}
            hintAlign="start"
            className="[&_label]:font-medium"
          />
        </Card>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Button type="submit" size="lg">
            Enregistrer la session
          </Button>
          <Button href="/admin/sessions" variant="link" size="sm">
            Annuler
          </Button>
        </div>
      </form>
    </AdminPage>
  );
}
