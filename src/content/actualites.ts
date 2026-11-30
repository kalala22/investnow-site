// Données fictives. À remplacer par l'appel à l'API AdonisJS.
// Textes repris de Actualites.dc.html, Article.dc.html, Admin-actualites.dc.html et Admin-article.dc.html.
// Ordre du tableau = du plus récent au plus ancien.

import type { Article, CategorieArticle } from "@/lib/types";

/**
 * Catégories du document Investnow.
 * Les maquettes emploient trois formes : le filtre de la page Actualités (libelle),
 * l'étiquette des cartes (etiquette) et la liste du formulaire admin (libelleAdmin).
 */
export const categoriesArticles: CategorieArticle[] = [
  {
    id: "annonces-officielles",
    libelle: "Annonces officielles",
    etiquette: "Annonce officielle",
    libelleAdmin: "Annonce officielle",
  },
  {
    id: "appels-a-candidatures",
    libelle: "Appels à candidatures",
    etiquette: "Appel à candidatures",
    libelleAdmin: "Appel à candidatures",
  },
  {
    id: "evenements-et-conferences",
    libelle: "Événements et conférences",
    etiquette: "Événement",
    libelleAdmin: "Événement et conférence",
  },
  {
    id: "formations-a-venir",
    libelle: "Formations à venir",
    etiquette: "Formation à venir",
    libelleAdmin: "Formation à venir",
  },
  {
    id: "temoignages",
    libelle: "Témoignages",
    etiquette: "Témoignage",
    libelleAdmin: "Témoignage",
  },
  {
    id: "resultats-des-programmes",
    libelle: "Résultats des programmes",
    etiquette: "Résultats du programme",
    libelleAdmin: "Résultats des programmes",
  },
];

const TITRE = "[Titre de l'article]";
const DATE = "[Date de publication]";
const RESUME = "[Résumé de l'article en deux ou trois lignes]";
const TEXTE = [
  "[Texte explicatif de l'article. Plusieurs paragraphes, avec si besoin des intertitres et d'autres photographies.]",
  "[Suite du texte]",
];

export const articles: Article[] = [
  {
    id: "1",
    slug: "article-a-la-une",
    titre: "[Titre de l'article à la une]",
    categorie: "appels-a-candidatures",
    date: DATE,
    resume: RESUME,
    texte: TEXTE,
    aLaUne: true,
    etat: "publie",
  },
  {
    id: "2",
    slug: "article-2",
    titre: TITRE,
    categorie: "evenements-et-conferences",
    date: DATE,
    resume: RESUME,
    texte: TEXTE,
    aLaUne: false,
    etat: "publie",
  },
  {
    id: "3",
    slug: "article-3",
    titre: TITRE,
    categorie: "formations-a-venir",
    date: DATE,
    resume: RESUME,
    texte: TEXTE,
    aLaUne: false,
    etat: "publie",
  },
  {
    id: "4",
    slug: "article-4",
    titre: TITRE,
    categorie: "annonces-officielles",
    date: DATE,
    resume: RESUME,
    texte: TEXTE,
    aLaUne: false,
    etat: "publie",
  },
  {
    id: "5",
    slug: "article-5",
    titre: TITRE,
    categorie: "temoignages",
    date: DATE,
    resume: RESUME,
    texte: TEXTE,
    aLaUne: false,
    etat: "publie",
  },
  {
    id: "6",
    slug: "article-6",
    titre: TITRE,
    categorie: "resultats-des-programmes",
    date: DATE,
    resume: RESUME,
    texte: TEXTE,
    aLaUne: false,
    etat: "publie",
  },
  {
    id: "7",
    slug: "article-7",
    titre: TITRE,
    categorie: "evenements-et-conferences",
    date: DATE,
    resume: RESUME,
    texte: TEXTE,
    aLaUne: false,
    etat: "publie",
  },
  {
    id: "8",
    slug: "article-brouillon",
    titre: TITRE,
    categorie: "formations-a-venir",
    resume: RESUME,
    texte: TEXTE,
    aLaUne: false,
    etat: "brouillon",
  },
];

/** Textes de la page Actualités (Actualites.dc.html). */
export const pageActualites = {
  surtitre: "Actualités",
  titre: "Les dernières nouvelles d'Investnow.",
  introduction:
    "Activités, événements, programmes et nouvelles opportunités : suivez les initiatives qui font avancer l'entrepreneuriat des jeunes en Afrique.",
  filtreTout: "Tout",
  etiquetteUne: "À la une",
  photoUne: "Photo de l'article à la une",
  photo: "Photo de l'article",
  actionLire: "Lire l'article",
  actionPlusAnciens: "Articles plus anciens",
};

/** Textes de la page article (Article.dc.html). */
export const pageArticle = {
  partager: "Partager",
  reseaux: ["WhatsApp", "Facebook", "LinkedIn"],
  copierLien: "Copier le lien",
  aLireAussi: "À lire aussi",
  toutesLesActualites: "Toutes les actualités",
};
