// Données fictives. À remplacer par l'appel à l'API AdonisJS.

import { articles, categoriesArticles, pageActualites, pageArticle } from "@/content/actualites";
import type { Article, ArticleAvecCategorie, CategorieArticle, CategorieArticleId } from "@/lib/types";

function avecCategorie(article: Article): ArticleAvecCategorie {
  const categorieDetail = categoriesArticles.find((c) => c.id === article.categorie);
  if (!categorieDetail) {
    throw new Error(`Catégorie inconnue pour l'article ${article.id}`);
  }
  return { ...article, categorieDetail };
}

function publies(): Article[] {
  return articles.filter((article) => article.etat === "publie");
}

export type OptionsArticles = {
  /** `true` pour le site public, `false` (par défaut) pour l'admin. */
  publiesSeulement?: boolean;
  categorie?: CategorieArticleId;
};

/** Articles du plus récent au plus ancien. */
export async function getArticles(options: OptionsArticles = {}): Promise<ArticleAvecCategorie[]> {
  const { publiesSeulement = false, categorie } = options;
  return (publiesSeulement ? publies() : articles)
    .filter((article) => !categorie || article.categorie === categorie)
    .map(avecCategorie);
}

/** Article publié, par son slug (page publique). `null` si absent ou brouillon. */
export async function getArticle(slug: string): Promise<ArticleAvecCategorie | null> {
  const article = publies().find((a) => a.slug === slug);
  return article ? avecCategorie(article) : null;
}

/** Article par son identifiant, brouillons compris (admin). */
export async function getArticleParId(id: string): Promise<ArticleAvecCategorie | null> {
  const article = articles.find((a) => a.id === id);
  return article ? avecCategorie(article) : null;
}

/** Article publié mis à la une, ou `null`. */
export async function getArticleALaUne(): Promise<ArticleAvecCategorie | null> {
  const article = publies().find((a) => a.aLaUne);
  return article ? avecCategorie(article) : null;
}

/** Les `n` derniers articles publiés, à la une compris (accueil : n = 3). */
export async function getDerniersArticles(n: number): Promise<ArticleAvecCategorie[]> {
  return publies().slice(0, n).map(avecCategorie);
}

/** Les `n` derniers articles publiés autres que celui-ci (« À lire aussi »). */
export async function getAutresArticles(slug: string, n = 3): Promise<ArticleAvecCategorie[]> {
  return publies()
    .filter((a) => a.slug !== slug)
    .slice(0, n)
    .map(avecCategorie);
}

/** Les six catégories, dans l'ordre du filtre de la page Actualités. */
export async function getCategoriesArticles(): Promise<CategorieArticle[]> {
  return categoriesArticles;
}

/** Textes fixes des pages Actualités et article. */
export async function getTextesActualites(): Promise<{
  page: typeof pageActualites;
  article: typeof pageArticle;
}> {
  return { page: pageActualites, article: pageArticle };
}
