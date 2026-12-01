"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { Menu, UserRound, X } from "lucide-react";

import { cx } from "@/components/ui/cx";

export const mainNav = [
  { label: "En savoir plus", href: "/en-savoir-plus" },
  { label: "Nos formations", href: "/formations" },
  { label: "Nos actions", href: "/nos-actions" },
  { label: "Actualités", href: "/actualites" },
] as const;

// Icônes du bouton de menu : opacité en 150 ms, quart de tour en 200 ms.
const menuIcon =
  "[grid-area:1/1] [transition:opacity_var(--duration-fast)_var(--ease-out),rotate_var(--duration-base)_var(--ease-out)]";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export type SiteHeaderProps = {
  /** Membre connecté : remplace « Se connecter » et « Créer un compte » par le bouton « Mon espace ». */
  signedIn?: boolean;
};

function MonEspaceLink({ onNavigate, className }: { onNavigate?: () => void; className?: string }) {
  return (
    <Link
      href="/mon-espace"
      onClick={onNavigate}
      className={cx(
        "inline-flex min-h-11 items-center gap-2.5 rounded-pill bg-ink py-1.5 pr-5 pl-1.5 text-small font-semibold whitespace-nowrap text-white transition-[opacity,scale] hover:opacity-80 active:scale-[0.98]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex size-8 items-center justify-center rounded-full bg-accent text-ink"
      >
        <UserRound size={18} strokeWidth={2.2} />
      </span>
      Mon espace
    </Link>
  );
}

function CreateAccountLink({ onNavigate, className }: { onNavigate?: () => void; className?: string }) {
  return (
    <Link
      href="/creer-un-compte"
      onClick={onNavigate}
      className={cx(
        "inline-flex min-h-11 items-center rounded-pill bg-ink px-4 text-[14px] font-semibold whitespace-nowrap text-white transition-[opacity,scale] hover:opacity-80 active:scale-[0.98] lg:px-5 lg:text-small",
        className,
      )}
    >
      Créer un compte
    </Link>
  );
}

/**
 * En-tête public : logo, menu principal (entrée active), accès au compte ; menu repliable sous 1024 px,
 * posé en superposition sous l'en-tête. Reste fixe pendant les transitions entre pages (site-header).
 */
export function SiteHeader({ signedIn = false }: SiteHeaderProps) {
  const pathname = usePathname() ?? "/";
  // Provisoire, sans authentification : l'espace membre affiche la variante connectée.
  const connected = signedIn || pathname.startsWith("/mon-espace");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Menu ouvert : Échap le ferme et rend le focus au bouton ☰ ; un clic hors de l'en-tête le ferme
  // (le menu en superposition ne doit pas masquer l'élément qui reçoit le focus ou le clic).
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  // Le focus quitte l'en-tête (Tab après le dernier lien du menu) : le menu se ferme.
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  return (
    <header
      ref={headerRef}
      onBlur={onBlur}
      className="relative z-30 border-b border-line bg-white tone-white [view-transition-name:site-header]"
    >
      <div className="mx-auto flex w-full max-w-page items-center justify-between gap-x-3 gap-y-1 px-gutter py-2 lg:flex-wrap lg:gap-x-8 lg:py-3">
        <Link href="/" aria-label="Investnow, retour à l'accueil" className="flex min-h-12 items-center">
          <Image
            src="/brand/logo-investnow.png"
            alt="Investnow"
            width={163}
            height={28}
            priority
            className="h-[22px] w-auto lg:h-7"
          />
        </Link>

        {/* Menu ordinateur */}
        <nav aria-label="Menu principal" className="hidden flex-wrap items-center gap-x-1 lg:flex">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? (pathname === item.href ? "page" : "true") : undefined}
                className={cx(
                  "inline-flex min-h-11 items-center rounded-pill px-3.5 text-small hover:bg-surface",
                  active ? "bg-surface font-semibold" : "font-medium",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {connected ? (
            <MonEspaceLink className="hidden min-[380px]:inline-flex" />
          ) : (
            <>
              <Link
                href="/connexion"
                aria-current={pathname === "/connexion" ? "page" : undefined}
                className="hidden min-h-11 items-center px-3.5 text-small font-medium hover:underline hover:underline-offset-4 lg:inline-flex"
              >
                Se connecter
              </Link>
              <CreateAccountLink className="hidden min-[380px]:inline-flex" />
            </>
          )}

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-grid size-11 flex-none place-items-center rounded-full bg-surface text-ink lg:hidden"
          >
            {/* ☰ et ✕ superposés : bascule en fondu avec un quart de tour. */}
            <Menu
              aria-hidden="true"
              size={22}
              strokeWidth={2.2}
              className={cx(menuIcon, open ? "rotate-90 opacity-0" : "rotate-0 opacity-100")}
            />
            <X
              aria-hidden="true"
              size={22}
              strokeWidth={2.2}
              className={cx(menuIcon, open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0")}
            />
          </button>
        </div>
      </div>

      {/*
        Menu mobile, en superposition sous l'en-tête (ne pousse pas la page).
        Ouverture : fondu + glissement de 8 px en 200 ms (@starting-style) ; fermeture en 150 ms,
        `hidden` n'appliquant display: none qu'à la fin (transition-discrete) ; `inert` l'écarte des clics
        et du focus pendant ce temps. Décalé de 1 px pour laisser voir le filet de l'en-tête.
      */}
      <div
        id="menu-mobile"
        hidden={!open}
        inert={!open}
        className={cx(
          "absolute inset-x-0 top-[calc(100%+1px)] border-b border-line bg-white lg:hidden",
          "translate-y-0 opacity-100 transition-[opacity,translate,display] duration-base transition-discrete",
          "starting:-translate-y-2 starting:opacity-0",
          "[&[hidden]]:-translate-y-2 [&[hidden]]:opacity-0 [&[hidden]]:duration-fast",
        )}
      >
        <nav aria-label="Menu principal" className="flex flex-col px-gutter pb-3">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={active ? (pathname === item.href ? "page" : "true") : undefined}
                className={cx(
                  "flex min-h-14 items-center border-b border-line font-display text-[22px] font-semibold",
                  active && "underline decoration-2 underline-offset-8",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          {connected ? (
            <MonEspaceLink onNavigate={close} className="mt-3 self-start min-[380px]:hidden" />
          ) : (
            <>
              <Link
                href="/connexion"
                onClick={close}
                className="flex min-h-14 items-center text-body font-medium text-muted"
              >
                Se connecter
              </Link>
              <CreateAccountLink onNavigate={close} className="self-start min-[380px]:hidden" />
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
