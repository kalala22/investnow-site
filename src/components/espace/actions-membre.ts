"use server";

// Actions de l'espace membre. À brancher sur l'API AdonisJS.

import { redirect } from "next/navigation";

/** Mise à jour du profil (Mon espace). */
export async function enregistrerProfil(formData: FormData) {
  const donnees = {
    nom: formData.get("nom"),
    prenom: formData.get("prenom"),
    email: formData.get("email"),
  };
  // À brancher sur l'API AdonisJS : envoyer `donnees`, recevoir le membre mis à jour ou les erreurs par champ.
  void donnees;
}

/** Abonnement ou désabonnement à la newsletter (Mon espace). */
export async function modifierNewsletter(formData: FormData) {
  const donnees = { newsletter: formData.get("newsletter") === "on" };
  // À brancher sur l'API AdonisJS : envoyer `donnees`, recevoir le nouvel état de l'abonnement.
  void donnees;
}

/** Désinscription d'une session (page Session). */
export async function seDesinscrire(formData: FormData) {
  const donnees = { sessionId: formData.get("sessionId") };
  // À brancher sur l'API AdonisJS : envoyer `donnees`, recevoir la confirmation de la désinscription.
  void donnees;
  redirect("/mon-espace");
}

/** Déconnexion. */
export async function seDeconnecter() {
  // À brancher sur l'API AdonisJS : fermer la session (cookie) côté API.
  redirect("/");
}
