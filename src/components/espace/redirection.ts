// Validation du paramètre ?redirect= : seuls les chemins internes au site sont acceptés.

/** Renvoie le chemin s'il est interne (« /… », pas « //… »), sinon `null`. */
export function cheminInterne(valeur: unknown): string | null {
  if (typeof valeur !== "string") return null;
  if (!valeur.startsWith("/") || valeur.startsWith("//") || valeur.startsWith("/\\")) return null;
  return valeur;
}

/** Vrai si la valeur est une vraie adresse web (le lien peut encore être un emplacement entre crochets). */
export function estUrl(valeur: string | undefined): valeur is string {
  return typeof valeur === "string" && /^https?:\/\//i.test(valeur);
}
