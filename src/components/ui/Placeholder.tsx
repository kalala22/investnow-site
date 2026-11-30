import { Image as ImageIcon } from "lucide-react";

import { cx } from "./cx";

export type PlaceholderRadius = "media" | "card" | "card-lg" | "info" | "none";

export type PlaceholderProps = {
  /** Description de la photo attendue, affichée en clair (ex. « Photo à fournir : atelier Makizar »). */
  description: string;
  /**
   * Proportions CSS, ex. "16 / 10" (articles) ou "4 / 5" (accueil).
   * Facultatif : sans ratio, la hauteur vient du contenu ou d'une classe (`min-h-70`, `h-24`).
   */
  ratio?: string;
  /**
   * media : 24 px (images d'articles) ; card : 28 px ; card-lg : 32 px (médias, blocs d'en-tête) ;
   * info : 16 px (petits blocs, logos) ; none : rayon fourni par `className`.
   */
  radius?: PlaceholderRadius;
  /** Affiche l'icône d'image au-dessus du texte. */
  showIcon?: boolean;
  className?: string;
};

const radiusClasses: Record<PlaceholderRadius, string> = {
  media: "rounded-media",
  card: "rounded-card",
  "card-lg": "rounded-card-lg",
  info: "rounded-info",
  none: "",
};

/**
 * Emplacement pointillé d'une photo pas encore fournie. Jamais de photo de banque d'images.
 * Couleurs adaptées au fond : surface sur blanc, blanc sur surface, gris foncé sur noir.
 */
export function Placeholder({
  description,
  ratio,
  radius = "media",
  showIcon = false,
  className,
}: PlaceholderProps) {
  return (
    <div
      style={ratio ? { aspectRatio: ratio } : undefined}
      className={cx(
        "flex w-full flex-col items-center justify-center gap-3.5 border border-dashed border-media-border bg-media p-6 text-center text-small text-media-text",
        radiusClasses[radius],
        className,
      )}
    >
      {showIcon ? <ImageIcon aria-hidden="true" size={32} strokeWidth={1.6} /> : null}
      <span className="max-w-60">{description}</span>
    </div>
  );
}
