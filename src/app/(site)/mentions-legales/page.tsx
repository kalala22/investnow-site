import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Eyebrow, Heading, cx } from "@/components/ui";
import { titreBold } from "@/components/site/typo";

// Textes repris tels quels de design/maquettes/Mentions-legales.dc.html (absents de src/lib/data).
// Les emplacements entre crochets restent à compléter par Investnow.

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site Investnow : éditeur, hébergement, données personnelles, cookies et propriété intellectuelle.",
};

function Bloc({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3.5 border-t border-divider pt-7">
      <h2 className={cx(titreBold, "text-card")}>{titre}</h2>
      {children}
    </section>
  );
}

export default function MentionsLegalesPage() {
  return (
    <div className="bg-white tone-white">
      <div className="mx-auto flex w-full max-w-[920px] flex-col gap-stack px-gutter pt-[clamp(48px,6.5vw,104px)] pb-section">
        <div className="flex flex-col gap-5">
          <Eyebrow>Informations légales</Eyebrow>
          <Heading level="pageLarge">Mentions légales</Heading>
          <p className="m-0 text-small text-fg-muted">Dernière mise à jour : [Date]</p>
        </div>

        <Bloc titre="Éditeur du site">
          <p className="m-0">
            Investnow, organisation sans but lucratif basée à Kinshasa, République démocratique du Congo.
          </p>
          <p className="m-0 text-fg-muted">
            [Adresse complète du siège] · [Numéro d&apos;enregistrement de l&apos;organisation] · [Numéro
            officiel] · [Adresse e-mail officielle]
          </p>
          <p className="m-0 text-fg-muted">Responsable de la publication : [Nom et fonction]</p>
        </Bloc>

        <Bloc titre="Hébergement">
          <p className="m-0 text-fg-muted">[Nom de l&apos;hébergeur] · [Adresse de l&apos;hébergeur]</p>
        </Bloc>

        <Bloc titre="Données personnelles">
          <p className="m-0">
            Le site collecte uniquement les informations que vous saisissez : nom, prénom et adresse e-mail
            pour un compte, adresse e-mail pour la newsletter, et le contenu des messages envoyés par le
            formulaire de contact.
          </p>
          <p className="m-0">
            Vous pouvez modifier vos informations dans Mon espace et vous désabonner de la newsletter à tout
            moment, depuis Mon espace ou par le lien présent dans chaque envoi.
          </p>
          <p className="m-0 text-fg-muted">
            [Durée de conservation des données] · [Contact pour exercer vos droits]
          </p>
        </Bloc>

        <Bloc titre="Cookies">
          <p className="m-0 text-fg-muted">
            [Cookies utilisés par le site et finalités, à préciser avec le développeur]
          </p>
        </Bloc>

        <Bloc titre="Propriété intellectuelle">
          <p className="m-0">
            Les textes, le logo et les supports de formation publiés sur ce site appartiennent à Investnow
            ou à leurs auteurs. Toute reproduction demande un accord écrit.
          </p>
        </Bloc>
      </div>
    </div>
  );
}
