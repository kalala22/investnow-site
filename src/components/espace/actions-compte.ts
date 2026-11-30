"use server";

// Actions des écrans de compte. Aucune authentification réelle pour l'instant :
// chaque action est à brancher sur l'API AdonisJS.

import { redirect } from "next/navigation";

import { cheminInterne } from "./redirection";

/** Connexion. À brancher sur l'API AdonisJS. */
export async function seConnecter(formData: FormData) {
  const donnees = {
    email: formData.get("email"),
    motDePasse: formData.get("motDePasse"),
  };
  // À brancher sur l'API AdonisJS : envoyer `donnees`, recevoir la session (cookie) ou une erreur.
  void donnees;
  redirect(cheminInterne(formData.get("redirect")) ?? "/mon-espace");
}

/** Création de compte. À brancher sur l'API AdonisJS. */
export async function creerCompte(formData: FormData) {
  const donnees = {
    nom: formData.get("nom"),
    prenom: formData.get("prenom"),
    email: formData.get("email"),
    motDePasse: formData.get("motDePasse"),
    confirmationMotDePasse: formData.get("confirmationMotDePasse"),
    newsletter: formData.get("newsletter") === "on",
  };
  // À brancher sur l'API AdonisJS : envoyer `donnees`, recevoir le membre créé ou les erreurs par champ.
  // L'API envoie l'e-mail de confirmation de l'adresse.
  void donnees;
  redirect(cheminInterne(formData.get("redirect")) ?? "/mon-espace");
}

/** Demande d'un lien pour choisir un nouveau mot de passe. À brancher sur l'API AdonisJS. */
export async function demanderNouveauMotDePasse(formData: FormData) {
  const donnees = { email: formData.get("email") };
  // À brancher sur l'API AdonisJS : envoyer `donnees` ; l'API envoie l'e-mail de réinitialisation.
  void donnees;
}
