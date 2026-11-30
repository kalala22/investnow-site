// Classes de titres aux tailles propres aux maquettes (hors tableau typographique de la charte).
// Utilisées à la place de <Heading className="text-[…]"> pour éviter deux tailles de police concurrentes.

/** Base d'un grand titre en Inter Tight graisse 700 (titres de page et de section). */
export const titreBold = "m-0 font-display font-bold";

/** Grand titre de section noire (Makizar) : 36 à 68 px. */
export const titreMakizar = `${titreBold} text-[clamp(36px,4.6vw,68px)] leading-[1.03] tracking-[-0.024em]`;

/** Titre de section Certification : 34 à 60 px. */
export const titreCertification = `${titreBold} text-[clamp(34px,4.2vw,60px)] leading-[1.04] tracking-[-0.022em]`;

/** Titre du bandeau vert (newsletter, « Travaillons ensemble ») : 32 à 52 px. */
export const titreBandeau = `${titreBold} text-[clamp(32px,3.6vw,52px)] leading-[1.05] tracking-[-0.02em]`;

/** Titre 3 en Inter Tight graisse 600 (base sans taille). */
export const titre3 = "m-0 font-display font-semibold tracking-[-0.012em]";

/** Petit libellé en majuscules (jeton text-label, 12 px), « Prépare à », « Durée »… */
export const libelleMaj = "text-label text-fg-muted uppercase";

/** Texte d'accompagnement de section (17 à 19 px). */
export const texteSection = "m-0 text-[clamp(17px,1.35vw,19px)]";
