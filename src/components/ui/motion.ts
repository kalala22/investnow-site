/*
 * Classes de mouvement réutilisables (charte §11), pour une icône posée dans une carte cliquable
 * (`<Card href>` porte la classe `group`) : l'icône avance de 2 px au survol et au focus clavier.
 * Ex. <ChevronRight aria-hidden="true" className={chevronNudge} />.
 */

/** Chevron (lien de navigation) : avance de 2 px à l'horizontale. */
export const chevronNudge =
  "flex-none transition-transform group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5";

/** Flèche diagonale (vers une action) : avance de 2 px en diagonale. */
export const arrowNudge =
  "flex-none transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 " +
  "group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5";
