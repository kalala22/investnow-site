import { cx } from "@/components/ui";

export type StepListItem = { titre: string; texte?: string };

export type StepListProps = {
  items: StepListItem[];
  /**
   * numbers : numéros « 01 » en Inter Tight (vert sur fond noir, muted sur fond clair) ;
   * bubbles : numéros dans un disque noir à chiffre vert (fond clair).
   */
  variant?: "numbers" | "bubbles";
  /** Titres des étapes en vrais titres h3 (true) ou en simple texte (false, pour une liste sous un h3). */
  headings?: boolean;
  /** Taille du titre de l'étape : 26 px (défaut) ou 24 px. */
  titleSize?: "md" | "sm";
  className?: string;
  /** Classes de chaque étape (ex. `revele` pour l'apparition au défilement). */
  itemClassName?: string;
};

/** Liste ordonnée d'étapes avec filet au-dessus de chaque étape (Makizar, « trois étapes » du catalogue). */
export function StepList({
  items,
  variant = "numbers",
  headings = true,
  titleSize = "md",
  className,
  itemClassName,
}: StepListProps) {
  const TitleTag = headings ? "h3" : "span";
  return (
    <ol
      className={cx(
        "m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-6 gap-y-8 p-0",
        className,
      )}
    >
      {items.map((item, index) => (
        <li
          key={item.titre}
          className={cx(
            "flex flex-col border-t border-divider pt-6",
            variant === "bubbles" ? "items-start gap-3.5" : "gap-3",
            itemClassName,
          )}
        >
          {variant === "bubbles" ? (
            <span
              aria-hidden="true"
              className="inline-flex size-11 items-center justify-center rounded-full bg-ink font-display text-body font-semibold text-accent"
            >
              {index + 1}
            </span>
          ) : (
            <span aria-hidden="true" className="font-display text-small font-semibold text-eyebrow-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
          <TitleTag
            className={cx(
              "m-0 font-display font-semibold tracking-[-0.012em]",
              titleSize === "md" ? "text-item" : "text-[24px] leading-[1.2]",
              variant === "bubbles" && "mt-1",
            )}
          >
            {item.titre}
          </TitleTag>
          {item.texte ? <p className="m-0 text-fg-muted">{item.texte}</p> : null}
        </li>
      ))}
    </ol>
  );
}
