import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";

import { cx } from "./cx";

export type ButtonVariant = "primary" | "accent" | "outline" | "outlineDark" | "link";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonIcon = "arrow" | "chevron" | "none";

type ButtonOwnProps = {
  /**
   * primary : noir (action principale sur fond clair) ; accent : vert, texte noir (sur fond noir ou action phare) ;
   * outline : secondaire sur fond clair ; outlineDark : secondaire sur fond noir (contour line-dark-strong, texte blanc) ;
   * link : tertiaire (hérite la couleur du texte, ex. `className="text-muted"`).
   */
  variant?: ButtonVariant;
  /** sm 44 px, md 52 px, lg 56 px. */
  size?: ButtonSize;
  /** arrow : vers une action ; chevron : lien de navigation. */
  icon?: ButtonIcon;
  /** Flèche dans un disque vert de 40 px (ex. « S'inscrire à une session »). Ignoré pour la variante link. */
  iconBubble?: boolean;
  /** Prend toute la largeur disponible. */
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = ButtonOwnProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof ButtonOwnProps>;

type ButtonAsButton = ButtonOwnProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof ButtonOwnProps> & { href?: undefined };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white",
  accent: "bg-accent text-ink",
  outline: "border border-ink bg-white text-ink",
  outlineDark: "border border-line-dark-strong bg-transparent text-white",
  // Pas de couleur imposée : le lien hérite celle du texte (une classe text-* peut la changer).
  link: "",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-5 text-small",
  md: "min-h-13 px-[26px] text-body",
  lg: "min-h-14 px-7 text-body",
};

const linkSizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 text-small",
  md: "min-h-11 text-body",
  lg: "min-h-11 text-body",
};

function buttonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  icon: ButtonIcon,
  bubble: boolean,
  fullWidth: boolean,
  className?: string,
) {
  const isLink = variant === "link";
  return cx(
    "inline-flex items-center text-center font-semibold transition-opacity hover:opacity-80",
    "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    variantClasses[variant],
    isLink
      ? cx(
          linkSizeClasses[size],
          "gap-1.5",
          // Un lien sans icône est souligné (charte) ; avec un chevron ou une flèche, l'icône suffit (maquettes).
          icon === "none" && "underline decoration-1 underline-offset-4",
        )
      : cx("justify-center gap-3 rounded-pill", sizeClasses[size], bubble && "gap-4 pr-2"),
    fullWidth && "w-full",
    className,
  );
}

function ButtonContent({
  variant,
  icon,
  bubble,
  children,
}: {
  variant: ButtonVariant;
  icon: ButtonIcon;
  bubble: boolean;
  children: ReactNode;
}) {
  if (bubble) {
    return (
      <>
        <span>{children}</span>
        <span
          aria-hidden="true"
          className={cx(
            "inline-flex size-10 flex-none items-center justify-center rounded-full",
            variant === "accent" ? "bg-ink text-accent" : "bg-accent text-ink",
          )}
        >
          <ArrowUpRight size={18} strokeWidth={2.4} />
        </span>
      </>
    );
  }
  const Icon = icon === "arrow" ? ArrowUpRight : icon === "chevron" ? ChevronRight : null;
  return (
    <>
      <span>{children}</span>
      {Icon ? <Icon aria-hidden="true" size={18} strokeWidth={2.2} className="flex-none" /> : null}
    </>
  );
}

/**
 * Bouton de la charte. Rend un <Link> si `href` est fourni, sinon un <button type="button">.
 * Une seule action principale (primary ou accent) par écran.
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      variant = "primary",
      size = "md",
      icon = "none",
      iconBubble = false,
      fullWidth = false,
      className,
      children,
      ...rest
    } = props;
    const bubble = iconBubble && variant !== "link";
    return (
      <Link {...rest} className={buttonClasses(variant, size, icon, bubble, fullWidth, className)}>
        <ButtonContent variant={variant} icon={icon} bubble={bubble}>
          {children}
        </ButtonContent>
      </Link>
    );
  }

  const {
    variant = "primary",
    size = "md",
    icon = "none",
    iconBubble = false,
    fullWidth = false,
    className,
    children,
    type = "button",
    ...rest
  } = props;
  const bubble = iconBubble && variant !== "link";
  return (
    <button
      {...rest}
      type={type}
      className={buttonClasses(variant, size, icon, bubble, fullWidth, className)}
    >
      <ButtonContent variant={variant} icon={icon} bubble={bubble}>
        {children}
      </ButtonContent>
    </button>
  );
}
