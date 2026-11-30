import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleForm } from "@/components/espace";
import { getArticleParId, getCategoriesArticles } from "@/lib/data";

// Rendu à la requête (données de session / paramètres d'URL) : à convertir en <Suspense> plus tard.
export const instant = false;

export const metadata: Metadata = { title: "Modifier l'article" };

type Props = { params: Promise<{ id: string }> };

export default async function ModifierArticlePage({ params }: Props) {
  const { id } = await params;
  const [article, categories] = await Promise.all([getArticleParId(id), getCategoriesArticles()]);
  if (!article) notFound();
  return <ArticleForm article={article} categories={categories} />;
}
