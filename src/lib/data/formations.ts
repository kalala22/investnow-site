// Données fictives. À remplacer par l'appel à l'API AdonisJS.

import { catalogue, ficheCommune, formations, slugsFormationsAccueil } from "@/content/formations";
import type { Formation, FormationDisponible } from "@/lib/types";

function estDisponible(formation: Formation): formation is FormationDisponible {
  return formation.disponibilite === "disponible";
}

/** Toutes les formations du catalogue, dans l'ordre du catalogue, y compris celles « bientôt ». */
export async function getFormations(): Promise<Formation[]> {
  return formations;
}

/** Formations qui ont une fiche (pour generateStaticParams et la liste de l'admin). */
export async function getFormationsDisponibles(): Promise<FormationDisponible[]> {
  return formations.filter(estDisponible);
}

/** Les trois formations mises en avant sur l'accueil. */
export async function getFormationsAccueil(): Promise<FormationDisponible[]> {
  const disponibles = formations.filter(estDisponible);
  return slugsFormationsAccueil
    .map((slug) => disponibles.find((formation) => formation.slug === slug))
    .filter((formation): formation is FormationDisponible => formation !== undefined);
}

/** Fiche d'une formation. `null` si le slug est inconnu ou si la formation n'a pas encore de fiche. */
export async function getFormation(slug: string): Promise<FormationDisponible | null> {
  const formation = formations.find((f) => f.slug === slug);
  return formation && estDisponible(formation) ? formation : null;
}

/** Textes de la page catalogue. */
export async function getCatalogue(): Promise<typeof catalogue> {
  return catalogue;
}

/** Textes communs à toutes les fiches de formation. */
export async function getFicheCommune(): Promise<typeof ficheCommune> {
  return ficheCommune;
}
