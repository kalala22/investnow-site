// Données fictives. À remplacer par l'appel à l'API AdonisJS.
// Sessions reprises de Admin-sessions.dc.html : une avec lien, une sans lien, une aux inscriptions fermées.
// Membres et inscriptions repris de Mon-espace.dc.html et Admin-inscrits.dc.html.

import type { Inscription, Membre, SessionDonnee } from "@/lib/types";

const DATES = "[Dates de la session]";
const HORAIRES = "[Jours et horaires]";
const FORMATEUR = "[Nom du formateur]";
/** Emplacement du lien, tel qu'il apparaît dans Email-lien-session.dc.html. */
const LIEN = "[Lien Google Meet ou Zoom]";

export const sessions: SessionDonnee[] = [
  {
    id: "1",
    formationSlug: "gestion-de-projet",
    dates: DATES,
    horaires: HORAIRES,
    formateur: FORMATEUR,
    lienConnexion: LIEN,
    inscriptionsOuvertes: true,
  },
  {
    id: "2",
    formationSlug: "finance",
    dates: DATES,
    horaires: HORAIRES,
    formateur: FORMATEUR,
    inscriptionsOuvertes: true,
  },
  {
    id: "3",
    formationSlug: "langues",
    precision: "anglais",
    dates: DATES,
    horaires: HORAIRES,
    formateur: FORMATEUR,
    lienConnexion: LIEN,
    inscriptionsOuvertes: false,
  },
];

/** Identifiant du membre considéré comme connecté tant qu'il n'y a pas d'authentification. */
export const ID_MEMBRE_CONNECTE = "1";

export const membres: Membre[] = [
  {
    id: ID_MEMBRE_CONNECTE,
    nom: "[Nom]",
    prenom: "[Prénom]",
    email: "[Adresse e-mail du compte]",
    newsletter: true,
    role: "membre",
  },
  {
    id: "2",
    nom: "[Nom]",
    prenom: "[Prénom]",
    email: "[Adresse e-mail]",
    newsletter: false,
    role: "membre",
  },
  {
    id: "3",
    nom: "[Nom]",
    prenom: "[Prénom]",
    email: "[Adresse e-mail]",
    newsletter: false,
    role: "membre",
  },
  {
    id: "4",
    nom: "[Nom]",
    prenom: "[Prénom]",
    email: "[Adresse e-mail]",
    newsletter: false,
    role: "membre",
  },
];

const DATE_INSCRIPTION = "[Date d'inscription]";

/** Quatre inscrits à la session de Gestion de projet, comme dans Admin-inscrits.dc.html. */
export const inscriptions: Inscription[] = [
  { id: "1", sessionId: "1", membreId: ID_MEMBRE_CONNECTE, dateInscription: DATE_INSCRIPTION },
  { id: "2", sessionId: "1", membreId: "2", dateInscription: DATE_INSCRIPTION },
  { id: "3", sessionId: "1", membreId: "3", dateInscription: DATE_INSCRIPTION },
  { id: "4", sessionId: "1", membreId: "4", dateInscription: DATE_INSCRIPTION },
];
