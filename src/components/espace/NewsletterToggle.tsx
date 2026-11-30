"use client";

import { Checkbox } from "@/components/ui";
import { modifierNewsletter } from "./actions-membre";

/** Case « Recevoir la newsletter d'Investnow » : enregistrée dès qu'on la coche ou la décoche. */
export function NewsletterToggle({ abonne }: { abonne: boolean }) {
  return (
    <form action={modifierNewsletter}>
      <Checkbox
        id="me-newsletter"
        name="newsletter"
        label="Recevoir la newsletter d'Investnow"
        defaultChecked={abonne}
        hint="Vous pouvez vous abonner ou vous désabonner à tout moment. Chaque newsletter contient aussi un lien de désabonnement."
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
        hintAlign="start"
        className="[&_label]:font-medium"
      />
    </form>
  );
}
