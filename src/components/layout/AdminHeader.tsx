"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Chip } from "@/components/ui/Chip";
import { cx } from "@/components/ui/cx";

export type AdminHeaderProps = {
  /** Destination du lien « Déconnexion » (en attendant l'API d'authentification). */
  logoutHref?: string;
};

const adminNav = [
  { label: "Sessions", href: "/admin/sessions" },
  { label: "Actualités", href: "/admin/actualites" },
] as const;

const itemBase = "inline-flex min-h-11 items-center rounded-pill px-4 text-small hover:bg-admin-active";

/**
 * En-tête de l'espace admin, fond noir : logo fond sombre, pastille « Administration », menu Sessions / Actualités / Voir le site / Déconnexion.
 * Reste fixe pendant le fondu enchaîné entre les rubriques (admin-header). Survol des liens instantané (changement de fond, non animé).
 */
export function AdminHeader({ logoutHref = "/" }: AdminHeaderProps) {
  const pathname = usePathname() ?? "";
  return (
    <header className="bg-ink tone-dark [view-transition-name:admin-header]">
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-1 px-gutter py-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link
            href="/admin/sessions"
            aria-label="Investnow, administration"
            className="flex min-h-12 items-center"
          >
            <Image
              src="/brand/logo-investnow-fond-sombre.png"
              alt="Investnow"
              width={163}
              height={28}
              priority
              className="h-[22px] w-auto lg:h-7"
            />
          </Link>
          <Chip variant="accent">Administration</Chip>
        </div>
        <nav aria-label="Menu administration" className="flex flex-wrap items-center gap-x-1">
          {adminNav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? (pathname === item.href ? "page" : "true") : undefined}
                className={cx(itemBase, active ? "bg-admin-active font-semibold" : "font-medium")}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/" className={cx(itemBase, "font-medium")}>
            Voir le site
          </Link>
          <Link href={logoutHref} className={cx(itemBase, "font-medium text-soft-dark")}>
            Déconnexion
          </Link>
        </nav>
      </div>
    </header>
  );
}
