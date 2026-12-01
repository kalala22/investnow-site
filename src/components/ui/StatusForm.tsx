"use client";

import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { CircleCheck } from "lucide-react";

export type StatusFormProps = Omit<ComponentPropsWithoutRef<"form">, "action" | "onSubmit"> & {
  /**
   * Action serveur à appeler. Absente : le formulaire n'envoie rien (validation native conservée),
   * en attendant l'API AdonisJS.
   */
  action?: (formData: FormData) => void | Promise<void>;
  /** Message affiché et annoncé (role="status") après l'envoi. */
  statusMessage: ReactNode;
};

/**
 * Vrai <form> qui affiche un message de statut après l'envoi.
 * La zone role="status" existe dès le départ (annonce fiable) et ne prend pas de place tant qu'elle est vide.
 * Le message apparaît en fondu + 4 px (200 ms) ; l'annonce est immédiate.
 */
export function StatusForm({ action, statusMessage, children, ...rest }: StatusFormProps) {
  const [sent, setSent] = useState(false);

  return (
    <form
      {...rest}
      action={
        action
          ? async (formData: FormData) => {
              await action(formData);
              setSent(true);
            }
          : undefined
      }
      onSubmit={
        action
          ? undefined
          : (event) => {
              // À brancher sur l'API AdonisJS : pas d'envoi réel pour l'instant.
              event.preventDefault();
              setSent(true);
            }
      }
    >
      {children}
      <div role="status" className="empty:absolute">
        {sent ? (
          <p className="m-0 flex animate-apparition items-start gap-2 text-small font-semibold">
            <CircleCheck aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 flex-none" />
            <span>{statusMessage}</span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
