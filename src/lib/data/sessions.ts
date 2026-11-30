// Données fictives. À remplacer par l'appel à l'API AdonisJS.

import { formations } from "@/content/formations";
import { ID_MEMBRE_CONNECTE, inscriptions, membres, sessions } from "@/content/sessions";
import type {
  FormationDisponible,
  Inscrit,
  Membre,
  Session,
  SessionAvecFormation,
  SessionDonnee,
} from "@/lib/types";

function avecDecompte(session: SessionDonnee): Session {
  return {
    ...session,
    nombreInscrits: inscriptions.filter((i) => i.sessionId === session.id).length,
  };
}

function avecFormation(session: SessionDonnee): SessionAvecFormation {
  const formation = formations.find(
    (f): f is FormationDisponible =>
      f.disponibilite === "disponible" && f.slug === session.formationSlug,
  );
  if (!formation) {
    throw new Error(`Formation introuvable pour la session ${session.id}`);
  }
  return {
    ...avecDecompte(session),
    formation,
    // Espace insécable avant le deux-points.
    intitule: session.precision ? `${formation.titre} : ${session.precision}` : formation.titre,
  };
}

export type OptionsSessionsFormation = {
  /** `true` pour n'afficher que les sessions aux inscriptions ouvertes (fiche publique). */
  ouvertesSeulement?: boolean;
};

/** Sessions d'une formation (fiche de formation). */
export async function getSessionsByFormation(
  slug: string,
  options: OptionsSessionsFormation = {},
): Promise<Session[]> {
  return sessions
    .filter((s) => s.formationSlug === slug)
    .filter((s) => !options.ouvertesSeulement || s.inscriptionsOuvertes)
    .map(avecDecompte);
}

/** Une session avec sa formation (page de session de l'espace membre, admin). `null` si inconnue. */
export async function getSession(id: string): Promise<SessionAvecFormation | null> {
  const session = sessions.find((s) => s.id === id);
  return session ? avecFormation(session) : null;
}

/** Toutes les sessions avec leur formation et leur nombre d'inscrits (tableau de l'admin). */
export async function getAdminSessions(): Promise<SessionAvecFormation[]> {
  return sessions.map(avecFormation);
}

/** Inscrits d'une session (admin). */
export async function getInscrits(sessionId: string): Promise<Inscrit[]> {
  return inscriptions
    .filter((i) => i.sessionId === sessionId)
    .flatMap((inscription) => {
      const membre = membres.find((m) => m.id === inscription.membreId);
      if (!membre) return [];
      return [
        {
          inscriptionId: inscription.id,
          membreId: membre.id,
          nomEtPrenom: `${membre.nom} ${membre.prenom}`,
          email: membre.email,
          dateInscription: inscription.dateInscription,
        },
      ];
    });
}

/** Membre connecté, ou `null` si personne n'est connecté. Toujours le membre fictif pour l'instant. */
export async function getMembreConnecte(): Promise<Membre | null> {
  return membres.find((m) => m.id === ID_MEMBRE_CONNECTE) ?? null;
}

/** Sessions auxquelles le membre est inscrit (par défaut, le membre connecté). */
export async function getSessionsDuMembre(
  membreId: string = ID_MEMBRE_CONNECTE,
): Promise<SessionAvecFormation[]> {
  const ids = new Set(inscriptions.filter((i) => i.membreId === membreId).map((i) => i.sessionId));
  return sessions.filter((s) => ids.has(s.id)).map(avecFormation);
}

/** Le membre (par défaut, le membre connecté) est-il inscrit à cette session ? */
export async function estInscrit(
  sessionId: string,
  membreId: string = ID_MEMBRE_CONNECTE,
): Promise<boolean> {
  return inscriptions.some((i) => i.sessionId === sessionId && i.membreId === membreId);
}
