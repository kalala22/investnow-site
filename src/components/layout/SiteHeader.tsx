"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, UserRound, X } from "lucide-react";

import { cx } from "@/components/ui/cx";

export const mainNav = [
  { label: "En savoir plus", href: "/en-savoir-plus" },
  { label: "Nos formations", href: "/formations" },
  { label: "Nos actions", href: "/nos-actions" },
  { label: "Actualités", href: "/actualites" },
] as const;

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
        "inline-flex min-h-11 items-center gap-2.5 rounded-pill bg-ink py-1.5 pr-5 pl-1.5 text-small font-semibold whitespace-nowrap text-white hover:opacity-80",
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
        "inline-flex min-h-11 items-center rounded-pill bg-ink px-4 text-[14px] font-semibold whitespace-nowrap text-white hover:opacity-80 lg:px-5 lg:text-small",
        className,
      )}
    >
      Créer un compte
    </Link>
  );
}

/** En-tête public : logo, menu principal (entrée active), accès au compte ; menu repliable sous 1024 px. */
export function SiteHeader({ signedIn = false }: SiteHeaderProps) {
  const pathname = usePathname() ?? "/";
  // Provisoire, sans authentification : l'espace membre affiche la variante connectée.
  const connected = signedIn || pathname.startsWith("/mon-espace");
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="border-b border-line bg-white tone-white">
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
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 flex-none items-center justify-center rounded-full bg-surface text-ink lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" size={22} strokeWidth={2.2} />
            ) : (
              <Menu aria-hidden="true" size={22} strokeWidth={2.2} />
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div id="menu-mobile" hidden={!open} className="border-t border-line lg:hidden">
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
