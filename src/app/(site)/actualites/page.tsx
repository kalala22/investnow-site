import type { Metadata } from "next";

import { Section } from "@/components/layout";
import { Button, PillNav } from "@/components/ui";
import { ArticleCard, FeaturedArticle } from "@/components/site/ArticleCard";
import { NewsletterSection } from "@/components/site/NewsletterSection";
import { PageHeader } from "@/components/site/PageHeader";
import {
  getArticleALaUne,
  getArticles,
  getCategoriesArticles,
  getTextesActualites,
} from "@/lib/data";
import type { CategorieArticleId } from "@/lib/types";

// Rendu à la requête (données de session / paramètres d'URL) : à convertir en <Suspense> plus tard.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { page } = await getTextesActualites();
  return { title: page.surtitre, description: page.introduction };
}

/** Nombre d'articles de la grille par « page » (« Articles plus anciens » en ajoute autant). */
const ARTICLES_PAR_PAGE = 6;

type Props = {
  searchParams: Promise<{ categorie?: string | string[]; page?: string | string[] }>;
};

function premier(valeur: string | string[] | undefined): string | undefined {
  return Array.isArray(valeur) ? valeur[0] : valeur;
}

function urlActualites(categorie: CategorieArticleId | undefined, page?: number): string {
  const params = new URLSearchParams();
  if (categorie) params.set("categorie", categorie);
  if (page && page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/actualites?${query}` : "/actualites";
}

export default async function ActualitesPage({ searchParams }: Props) {
  const params = await searchParams;
  const [{ page: textes }, categories, aLaUne] = await Promise.all([
    getTextesActualites(),
    getCategoriesArticles(),
    getArticleALaUne(),
  ]);

  // Catégorie inconnue dans l'URL : on revient à « Tout ».
  const categorie = categories.find((c) => c.id === premier(params.categorie))?.id;
  const page = Math.max(1, Number.parseInt(premier(params.page) ?? "1", 10) || 1);

  const articles = await getArticles({ publiesSeulement: true, categorie });
  const uneVisible = aLaUne && (!categorie || aLaUne.categorie === categorie) ? aLaUne : null;
  const grille = articles.filter((article) => article.id !== uneVisible?.id);
  const affiches = grille.slice(0, page * ARTICLES_PAR_PAGE);
  const plusAnciens = grille.length > affiches.length;

  const filtres = [
    { label: textes.filtreTout, href: urlActualites(undefined), active: !categorie },
    ...categories.map((c) => ({
      label: c.libelle,
      href: urlActualites(c.id),
      active: c.id === categorie,
    })),
  ];

  return (
    <>
      <PageHeader
        eyebrow={textes.surtitre}
        title={textes.titre}
        intro={textes.introduction}
        className="max-w-[900px]"
        bottomClassName="pb-[clamp(40px,4.5vw,64px)]"
      >
        <PillNav label="Filtrer les articles" items={filtres} scroll={false} />
      </PageHeader>

      {uneVisible ? (
        <Section spacing="none" stack={false} containerClassName="pb-[clamp(56px,7vw,104px)]">
          <FeaturedArticle
            article={uneVisible}
            etiquetteUne={textes.etiquetteUne}
            photoPlaceholder={textes.photoUne}
            actionLire={textes.actionLire}
          />
        </Section>
      ) : null}

      {affiches.length > 0 ? (
        <Section
          spacing="none"
          stack={false}
          aria-label={textes.surtitre}
          containerClassName="flex flex-col items-center gap-[clamp(40px,5vw,72px)] pb-[clamp(32px,4vw,60px)]"
        >
          <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-6 gap-y-14">
            {affiches.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                photoPlaceholder={textes.photo}
                titleAs={uneVisible ? "h3" : "h2"}
                className={uneVisible ? "revele" : undefined}
              />
            ))}
          </div>
          {plusAnciens ? (
            <Button href={urlActualites(categorie, page + 1)} variant="outline" scroll={false}>
              {textes.actionPlusAnciens}
            </Button>
          ) : null}
        </Section>
      ) : null}

      <NewsletterSection />
    </>
  );
}
