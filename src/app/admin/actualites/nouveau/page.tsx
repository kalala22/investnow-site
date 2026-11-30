import type { Metadata } from "next";

import { ArticleForm } from "@/components/espace";
import { getCategoriesArticles } from "@/lib/data";

export const metadata: Metadata = { title: "Écrire un article" };

export default async function NouvelArticlePage() {
  const categories = await getCategoriesArticles();
  return <ArticleForm categories={categories} />;
}
