"use client";

import { useEffect, useState } from "react";
import { CircleCheck } from "lucide-react";

import { Button, type ButtonSize, type ButtonVariant } from "./Button";

export type CopyLinkButtonProps = {
  /** Adresse à copier. Absente : copie l'adresse de la page courante si `pageUrl`, sinon le bouton est désactivé. */
  url?: string;
  /** Copie l'adresse de la page courante (partage d'un article). */
  pageUrl?: boolean;
  /** Libellé du bouton (« Copier le lien »). */
  label?: string;
  /** Message annoncé et affiché après la copie. */
  copiedLabel?: string;
  /** outline sur fond clair, outlineDark sur fond noir. */
  variant?: Extract<ButtonVariant, "outline" | "outlineDark">;
  size?: ButtonSize;
  className?: string;
};

/**
 * Bouton « Copier le lien » : copie l'adresse et annonce « Lien copié » (aria-live) pendant 2,5 s.
 * Le message apparaît en fondu + 4 px avec une icône de validation ; l'annonce n'attend pas l'animation.
 */
export function CopyLinkButton({
  url,
  pageUrl = false,
  label = "Copier le lien",
  copiedLabel = "Lien copié",
  variant = "outline",
  size = "sm",
  className,
}: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  // Après une première copie, le retour au libellé apparaît aussi en fondu (pas au chargement).
  const [touched, setTouched] = useState(false);
  const disabled = !url && !pageUrl;

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    const value = url ?? (pageUrl ? window.location.href : undefined);
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTouched(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Button variant={variant} size={size} onClick={copy} disabled={disabled} className={className}>
      <span aria-live="polite" className="inline-flex">
        {copied ? (
          <span key="copie" className="inline-flex animate-apparition items-center gap-2">
            <CircleCheck aria-hidden="true" size={18} strokeWidth={2} className="flex-none" />
            {copiedLabel}
          </span>
        ) : (
          <span key="libelle" className={touched ? "animate-apparition" : undefined}>
            {label}
          </span>
        )}
      </span>
    </Button>
  );
}
