// Types partagés du site Investnow.
// Ils décrivent les données fictives de src/content/ et, plus tard, les réponses de l'API AdonisJS.

/* ---------------------------------------------------------------------------
 * Formations
 * ------------------------------------------------------------------------- */

/** Un module du programme d'une formation. */
export type ModuleFormation = {
  titre: string;
  /** Contenu détaillé, affiché sous le titre. */
  contenu: string;
  heures: number;
};

/** Un critère d'évaluation. Le pourcentage manque pour Langues. */
export type CritereEvaluation = {
  libelle: string;
  pourcentage?: number;
};

/** Une certification internationale à laquelle prépare la formation. */
export type Certification = {
  organisme: string;
  nom: string;
  precision?: string;
};

/** Un niveau du cadre européen (CECRL), pour la formation Langues. */
export type NiveauCecrl = {
  code: "A1" | "A2" | "B1" | "B2" | "C1";
  nom: string;
  description: string;
};

export type DureeFormation = {
  /** Total d'heures, égal à la somme des heures des modules. */
  heures: number;
  semaines: number;
  /** Les heures s'entendent par niveau (Langues). */
  parNiveau: boolean;
  /** Texte de la fiche, par exemple « 60 heures, sur 8 semaines ». */
  libelle: string;
  /** Texte de la carte du catalogue, par exemple « 60 h » ou « 120 h par niveau ». */
  court: string;
};

/** Formation au catalogue, avec sa fiche complète. */
export type FormationDisponible = {
  disponibilite: "disponible";
  slug: string;
  /** Titre de la fiche (h1 et fil d'Ariane). */
  titre: string;
  /** Titre de la carte du catalogue, quand il diffère du titre de la fiche. */
  titreCarte?: string;
  /** Pastille de niveau sur la fiche. */
  niveau: string;
  /** Pastille de niveau sur la carte, quand elle diffère de la fiche. */
  niveauCarte?: string;
  /** Troisième pastille de la fiche (domaines ou langues), facultative. */
  domaines?: string;
  duree: DureeFormation;
  /** Phrase d'accroche de la fiche (impératif). */
  accroche: string;
  /** Résumé de la carte du catalogue et de l'accueil (infinitif). */
  resumeCarte: string;
  /** Ligne « Prépare à » de la carte. */
  prepareA: string;
  prerequis: string;
  /** Attestation délivrée (« À la clé »). */
  attestation: string;
  formateur: string;
  /** « Ce que vous saurez faire. » */
  objectifs: string[];
  /** « Pour qui » */
  publics: string[];
  modules: ModuleFormation[];
  /** « Méthodes pédagogiques » */
  methodes: string[];
  evaluation: CritereEvaluation[];
  /** Phrase exacte du seuil, par exemple « Seuil de réussite : 60 %. » */
  seuil: string;
  /** Titre du bloc Certification, propre à chaque fiche. */
  certificationTitre: string;
  certifications: Certification[];
  /** Note de bas du bloc Certification. */
  noteCertification: string;
  niveauxCecrl?: NiveauCecrl[];
};

/** Formation annoncée, sans fiche. */
export type FormationBientot = {
  disponibilite: "bientot";
  slug: string;
  titre: string;
  /** « Bientôt disponible » */
  statut: string;
  /** « Fiche de formation en préparation » */
  mention: string;
};

export type Formation = FormationDisponible | FormationBientot;

/* ---------------------------------------------------------------------------
 * Sessions, membres, inscriptions
 * ------------------------------------------------------------------------- */

/** Session de formation en direct, en ligne. */
export type Session = {
  id: string;
  formationSlug: string;
  /** Précision affichée après le titre, par exemple la langue (« anglais »). */
  precision?: string;
  /** Dates telles qu'affichées, par exemple « [Dates de la session] ». */
  dates: string;
  /** « Jours et horaires », affichés tels quels. */
  horaires: string;
  /** Date de début au format ISO (AAAA-MM-JJ), quand elle est connue. */
  dateDebut?: string;
  /** Date de fin au format ISO (AAAA-MM-JJ), quand elle est connue. */
  dateFin?: string;
  formateur: string;
  /** Lien Google Meet ou Zoom. Absent tant que l'administrateur ne l'a pas ajouté. */
  lienConnexion?: string;
  inscriptionsOuvertes: boolean;
  /** Calculé par src/lib/data à partir des inscriptions. */
  nombreInscrits: number;
};

/** Session telle que stockée dans les données fictives (sans le décompte). */
export type SessionDonnee = Omit<Session, "nombreInscrits">;

/** Session accompagnée de sa formation, pour l'espace membre et l'admin. */
export type SessionAvecFormation = Session & {
  formation: FormationDisponible;
  /** Titre de la formation, suivi de la précision s'il y en a une (« Langues : anglais »). */
  intitule: string;
};

export type Membre = {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  newsletter: boolean;
  role: "membre" | "admin";
};

export type Inscription = {
  id: string;
  sessionId: string;
  membreId: string;
  /** Date d'inscription telle qu'affichée, par exemple « [Date d'inscription] ». */
  dateInscription: string;
};

/** Ligne du tableau des inscrits d'une session (admin). */
export type Inscrit = {
  inscriptionId: string;
  membreId: string;
  nomEtPrenom: string;
  email: string;
  dateInscription: string;
};

/* ---------------------------------------------------------------------------
 * Actualités
 * ------------------------------------------------------------------------- */

export type CategorieArticleId =
  | "annonces-officielles"
  | "appels-a-candidatures"
  | "evenements-et-conferences"
  | "formations-a-venir"
  | "temoignages"
  | "resultats-des-programmes";

export type CategorieArticle = {
  id: CategorieArticleId;
  /** Libellé du filtre de la page Actualités (pluriel). */
  libelle: string;
  /** Étiquette des cartes d'articles (singulier). */
  etiquette: string;
  /** Libellé de la liste déroulante du formulaire admin. */
  libelleAdmin: string;
};

export type Photo = {
  src: string;
  alt: string;
};

export type EtatArticle = "publie" | "brouillon";

export type Article = {
  id: string;
  slug: string;
  titre: string;
  categorie: CategorieArticleId;
  /** Date de publication telle qu'affichée. Absente pour un brouillon. */
  date?: string;
  resume: string;
  /** Paragraphes du texte. */
  texte: string[];
  photo?: Photo;
  aLaUne: boolean;
  etat: EtatArticle;
};

/** Article accompagné de sa catégorie, prêt à afficher. */
export type ArticleAvecCategorie = Article & {
  categorieDetail: CategorieArticle;
};
