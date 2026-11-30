"use server";

// Actions de l'espace admin (sessions et actualités). À brancher sur l'API AdonisJS.

import { redirect } from "next/navigation";

/** Création (sans `id`) ou modification (avec `id`) d'une session. */
export async function enregistrerSession(formData: FormData) {
  const donnees = {
    id: formData.get("id") || undefined,
    formationSlug: formData.get("formationSlug"),
    precision: formData.get("precision") || undefined,
    dateDebut: formData.get("dateDebut"),
    dateFin: formData.get("dateFin"),
    horaires: formData.get("horaires"),
    formateur: formData.get("formateur"),
    lienConnexion: formData.get("lienConnexion") || undefined,
    envoyerLienParEmail: formData.get("envoyerLienParEmail") === "on",
    inscriptionsOuvertes: formData.get("inscriptionsOuvertes") === "on",
  };
  // À brancher sur l'API AdonisJS : envoyer `donnees`, recevoir la session enregistrée ou les erreurs par champ.
  // Si `envoyerLienParEmail` est vrai et que le lien a été ajouté ou modifié, l'API envoie
  // l'e-mail src/emails/LienSession.tsx à chaque inscrit.
  void donnees;
  redirect("/admin/sessions");
}

/** Renvoi du lien de la session par e-mail à tous ses inscrits. */
export async function renvoyerLienSession(formData: FormData) {
  const donnees = { sessionId: formData.get("sessionId") };
  // À brancher sur l'API AdonisJS : envoyer `donnees`, recevoir le nombre d'e-mails envoyés.
  void donnees;
}

/** Publication ou enregistrement comme brouillon d'un article (création sans `id`). */
export async function enregistrerArticle(formData: FormData) {
  const photo = formData.get("photo");
  const donnees = {
    id: formData.get("id") || undefined,
    titre: formData.get("titre"),
    categorie: formData.get("categorie"),
    photo: photo instanceof File && photo.size > 0 ? photo : undefined,
    texte: formData.get("texte"),
    date: formData.get("date") || undefined,
    aLaUne: formData.get("aLaUne") === "on",
    etat: formData.get("intention") === "publier" ? "publie" : "brouillon",
  };
  // À brancher sur l'API AdonisJS : envoyer `donnees` (multipart pour la photo),
  // recevoir l'article enregistré ou les erreurs par champ.
  void donnees;
  redirect("/admin/actualites");
}

/** Suppression d'un article. */
export async function supprimerArticle(formData: FormData) {
  const donnees = { id: formData.get("id") };
  // À brancher sur l'API AdonisJS : envoyer `donnees`, recevoir la confirmation de la suppression.
  void donnees;
  redirect("/admin/actualites");
}
