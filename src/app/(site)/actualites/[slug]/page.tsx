import type { Metadata } from "next";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";

import { Section } from "@/components/layout";
import { Breadcrumb, Button, Chip, Heading, cx } from "@/components/ui";
import { ArticleCard, ArticlePhoto } from "@/components/site/ArticleCard";
import { NewsletterSection } from "@/components/site/NewsletterSection";
import { ShareButtons } from "@/components/site/ShareButtons";
import { titreBold } from "@/components/site/typo";
import { getArticle, getArticles, getAutresArticles, getTextesActualites } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

// Navigation bloquante assumée (params lus hors <Suspense>) : la page arrive en une fois, ce qui
// permet au titre partagé avec la carte de glisser (ViewTransition). À revoir avec <Suspense> et
// un préchargement par lien quand l'API sera branchée.
export const instant = false;

export async function generateStaticParams() {
  const articles = await getArticles({ publiesSeulement: true });
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  return { title: article.titre, description: article.resume };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const [{ page: textesPage, article: textes }, autres] = await Promise.all([
    getTextesActualites(),
    getAutresArticles(slug, 3),
  ]);

  return (
    <>
      <article className="bg-white tone-white">
        <div className="mx-auto flex w-full max-w-[920px] flex-col gap-6 px-gutter pt-5 pb-[clamp(48px,6vw,88px)]">
          <Breadcrumb
            items={[{ label: textesPage.surtitre, href: "/actualites" }, { label: article.titre }]}
          />
          <Chip className="self-start">{article.categorieDetail.etiquette}</Chip>
          {/* Élément partagé avec le titre de la carte (ArticleCard, FeaturedArticle). */}
          <ViewTransition name={`article-${article.slug}`} share="morph" default="none">
            <Heading level="pageLarge" className="w-fit max-w-full break-words">
              {article.titre}
            </Heading>
          </ViewTransition>
          {article.date ? <p className="m-0 text-small text-fg-muted">{article.date}</p> : null}
          <ArticlePhoto
            article={article}
            placeholder={textesPage.photo}
            ratio="16 / 9"
            rounded="rounded-[clamp(20px,2.4vw,32px)]"
            className="my-2"
            priority
            sizes="(min-width: 920px) 808px, 100vw"
          />
          <div className="flex flex-col gap-5 text-[19px] leading-[1.6]">
            {article.texte.map((paragraphe, index) => (
              <p key={index} className="m-0">
                {paragraphe}
              </p>
            ))}
          </div>
          <ShareButtons
            label={textes.partager}
            reseaux={textes.reseaux}
            copierLien={textes.copierLien}
            titre={article.titre}
          />
        </div>
      </article>

      {autres.length > 0 ? (
        <Section
          tone="surface"
          spacing="none"
          stack={false}
          aria-labelledby="a-lire-aussi"
          containerClassName="flex flex-col gap-[clamp(28px,3.5vw,48px)] py-[clamp(56px,7vw,104px)]"
        >
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <h2
              id="a-lire-aussi"
              className={cx(titreBold, "text-card")}
            >
              {textes.aLireAussi}
            </h2>
            <Button href="/actualites" variant="link" icon="chevron">
              {textes.toutesLesActualites}
            </Button>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-6 gap-y-10">
            {autres.map((autre) => (
              <ArticleCard
                key={autre.id}
                article={autre}
                photoPlaceholder={textesPage.photo}
                className="revele"
              />
            ))}
          </div>
        </Section>
      ) : null}

      <NewsletterSection />
    </>
  );
}
