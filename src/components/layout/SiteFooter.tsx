import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";

const columns = [
  {
    title: "Investnow",
    links: [
      { label: "En savoir plus", href: "/en-savoir-plus" },
      { label: "Nos actions", href: "/nos-actions" },
      { label: "Actualités", href: "/actualites" },
    ],
  },
  {
    title: "Formations",
    links: [
      { label: "Catalogue", href: "/formations" },
      { label: "Créer un compte", href: "/creer-un-compte" },
      { label: "Se connecter", href: "/connexion" },
    ],
  },
] as const;

const columnTitle =
  "m-0 mb-2 text-pastille leading-normal uppercase tracking-[0.06em] text-fg-muted";
const footerLink =
  "flex min-h-11 items-center text-small hover:underline hover:underline-offset-4";

/** Pied de page public, toujours noir : logo fond sombre, colonnes Investnow / Formations / Contact, mentions légales. */
export async function SiteFooter() {
  const year = await anneeCourante();
  return (
    <footer className="border-t border-line-dark bg-ink tone-dark">
      <div className="mx-auto flex w-full max-w-page flex-col gap-14 px-gutter pt-18 pb-8">
        <div className="flex flex-wrap justify-between gap-x-12 gap-y-10">
          <div className="flex min-w-0 flex-[1_1_280px] flex-col items-start gap-5">
            <Image
              src="/brand/logo-investnow-fond-sombre.png"
              alt="Investnow"
              width={174}
              height={30}
              className="h-[30px] w-auto"
            />
            <p className="m-0 max-w-[300px] text-small text-fg-muted">
              ONG basée à Kinshasa, au service de l&apos;écosystème
              entrepreneurial africain.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="flex flex-[0_1_180px] flex-col">
              <h2 className={columnTitle}>{column.title}</h2>
              <ul className="m-0 list-none p-0">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={footerLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-[0_1_260px] flex-col">
            <h2 className={columnTitle}>Contact</h2>
            <address className="flex flex-col not-italic">
              <p className="m-0 py-2.5 text-small">
                Kinshasa, République démocratique du Congo
              </p>
              <p className="m-0 py-2.5 text-small">[Numéro officiel]</p>
              <p className="m-0 py-2.5 text-small">
                [Adresse e-mail officielle]
              </p>
            </address>
            <Link
              href="/contact"
              className="flex min-h-11 items-center text-small font-semibold text-accent hover:underline hover:underline-offset-4"
            >
              Nous écrire
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-divider pt-6 text-[14px] text-fg-muted">
          <span>© {year} Investnow · [Liens des réseaux sociaux]</span>
          <Link
            href="/mentions-legales"
            className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4"
          >
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
}

/** Année du copyright, mise en cache (Cache Components interdit `new Date()` non mis en cache au prérendu). */
async function anneeCourante() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
