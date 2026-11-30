import { AccentBand, AccentSection, Button, Field, StatusForm } from "@/components/ui";
import { getNewsletter } from "@/lib/data";

import { titreBandeau } from "./typo";

/** Texte provisoire, à valider : affiché après l'envoi tant que l'API n'est pas branchée. */
const MESSAGE_ENVOI =
  "Votre inscription est prête à être envoyée. L'envoi sera actif à la mise en ligne du site.";

export type NewsletterSectionProps = {
  /** after : la section suit un bloc blanc (marge haute réduite). */
  spacingTop?: "default" | "after";
};

/** Bandeau vert d'abonnement à la newsletter (accueil, Nos actions, Actualités, article). */
export async function NewsletterSection({ spacingTop = "after" }: NewsletterSectionProps) {
  const newsletter = await getNewsletter();
  const id = "newsletter-email";

  return (
    <AccentSection spacingTop={spacingTop}>
      <AccentBand>
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
          <h2 id="newsletter-titre" className={titreBandeau}>
            {newsletter.titre}
          </h2>
          <p className="m-0 max-w-[480px]">{newsletter.texte}</p>
        </div>
        <StatusForm
          statusMessage={MESSAGE_ENVOI}
          aria-labelledby="newsletter-titre"
          className="flex min-w-0 max-w-[520px] flex-[1_1_380px] flex-col gap-2.5"
        >
          <Field id={id} label={newsletter.libelleChamp} className="gap-2.5">
            <div className="flex flex-wrap gap-2.5">
              <input
                id={id}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={newsletter.exemple}
                aria-describedby={`${id}-note`}
                className="h-14 min-w-0 flex-[1_1_220px] rounded-pill border-2 border-ink bg-white px-[22px] font-sans text-body text-ink"
              />
              <Button type="submit" size="lg" className="flex-none">
                {newsletter.action}
              </Button>
            </div>
          </Field>
          <p id={`${id}-note`} className="m-0 text-[14px]">
            {newsletter.note}
          </p>
        </StatusForm>
      </AccentBand>
    </AccentSection>
  );
}
