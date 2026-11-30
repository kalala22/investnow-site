import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Chip, Placeholder, cx } from "@/components/ui";
import type { ArticleAvecCategorie } from "@/lib/types";

export type ArticlePhotoProps = {
  article: ArticleAvecCategorie;
  /** Texte de l'emplacement tant que la photo n'est pas fournie. */
  placeholder: string;
  /** Proportions CSS (16 / 10 par défaut). */
  ratio?: string;
  /** Classe de rayon (24 px par défaut). */
  rounded?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/** Photo d'un article, ou emplacement pointillé (Placeholder, couleurs adaptées au fond) s'il n'y en a pas encore. */
export function ArticlePhoto({
  article,
  placeholder,
  ratio = "16 / 10",
  rounded = "rounded-media",
  className,
  sizes = "(min-width: 1024px) 400px, 100vw",
  priority,
}: ArticlePhotoProps) {
  if (article.photo) {
    return (
      <div className={cx("relative w-full overflow-hidden", rounded, className)} style={{ aspectRatio: ratio }}>
        <Image
          src={article.photo.src}
          alt={article.photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }
  return <Placeholder description={placeholder} ratio={ratio} radius="none" className={cx(rounded, className)} />;
}

export type ArticleCardProps = {
  article: ArticleAvecCategorie;
  /** Texte de l'emplacement photo (« Photo de l'article »). */
  photoPlaceholder: string;
  /** Balise du titre, pour garder l'ordre des titres de la page (h3 par défaut). */
  titleAs?: "h2" | "h3";
};

/** Carte d'article : photo, catégorie (étiquette au singulier), titre, date. Un seul lien. */
export function ArticleCard({
  article,
  photoPlaceholder,
  titleAs: Titre = "h3",
}: ArticleCardProps) {
  return (
    <Link
      href={`/actualites/${article.slug}`}
      className="flex flex-col items-start gap-3.5 hover:opacity-90"
    >
      <ArticlePhoto article={article} placeholder={photoPlaceholder} />
      <Chip className="mt-1.5">{article.categorieDetail.etiquette}</Chip>
      <Titre className="m-0 font-display text-[24px] leading-[1.2] font-semibold tracking-[-0.012em]">
        {article.titre}
      </Titre>
      {article.date ? <p className="m-0 text-small text-fg-muted">{article.date}</p> : null}
    </Link>
  );
}

export type FeaturedArticleProps = {
  article: ArticleAvecCategorie;
  etiquetteUne: string;
  photoPlaceholder: string;
  actionLire: string;
};

/** Article à la une (page Actualités) : grande carte `surface`, entièrement cliquable. */
export function FeaturedArticle({
  article,
  etiquetteUne,
  photoPlaceholder,
  actionLire,
}: FeaturedArticleProps) {
  return (
    <Link
      href={`/actualites/${article.slug}`}
      className="flex flex-wrap items-center gap-x-[clamp(32px,5vw,72px)] gap-y-8 rounded-[clamp(28px,3vw,44px)] bg-surface p-[clamp(16px,2vw,28px)] tone-surface hover:opacity-90"
    >
      <ArticlePhoto
        article={article}
        placeholder={photoPlaceholder}
        priority
        sizes="(min-width: 1024px) 700px, 100vw"
        rounded="rounded-[clamp(20px,2.2vw,28px)]"
        className="min-w-0 flex-[1.4_1_420px]"
      />
      <div className="flex min-w-0 flex-[1_1_340px] flex-col items-start gap-4 px-[clamp(8px,2vw,28px)] pt-2 pb-4">
        <span className="flex flex-wrap gap-2">
          <Chip variant="positive">{etiquetteUne}</Chip>
          <Chip variant="onSurface">{article.categorieDetail.etiquette}</Chip>
        </span>
        <h2 className="m-0 font-display text-[clamp(28px,3vw,44px)] leading-[1.08] font-bold tracking-[-0.02em]">
          {article.titre}
        </h2>
        <p className="m-0 text-fg-muted">{article.resume}</p>
        {article.date ? <p className="m-0 text-small text-fg-muted">{article.date}</p> : null}
        <span className="inline-flex min-h-11 items-center gap-1.5 text-body font-semibold">
          {actionLire}
          <ChevronRight aria-hidden="true" size={18} strokeWidth={2.2} />
        </span>
      </div>
    </Link>
  );
}
