import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { CircleAlert, ChevronDown } from "lucide-react";

import { cx } from "./cx";

/* ------------------------------------------------------------------ */
/* Field                                                               */
/* ------------------------------------------------------------------ */

export type FieldProps = {
  /** id du contrôle : relie l'étiquette, l'aide et l'erreur. */
  id: string;
  /** Étiquette, toujours visible (15 px, graisse 600). */
  label: ReactNode;
  /** Message d'aide sous le champ (15 px, muted). */
  hint?: ReactNode;
  /** Message d'erreur : affiché en noir gras avec une icône (la charte n'a pas de rouge), apparaît en fondu + 4 px. */
  error?: ReactNode;
  /** Mention « (facultatif) » après l'étiquette. */
  optional?: boolean;
  className?: string;
  children: ReactNode;
};

/** Identifiants des messages liés à un champ, pour aria-describedby. */
export function fieldDescribedBy(id: string, hint?: ReactNode, error?: ReactNode) {
  const ids = [hint ? `${id}-aide` : null, error ? `${id}-erreur` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

/** Enveloppe d'un champ : étiquette au-dessus, contrôle, aide et erreur. Pour un contrôle sur mesure. */
export function Field({ id, label, hint, error, optional, className, children }: FieldProps) {
  return (
    <div className={cx("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-small font-semibold">
        {label}
        {optional ? <span className="font-normal text-fg-muted"> (facultatif)</span> : null}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-aide`} className="m-0 text-small text-fg-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-erreur`} className="m-0 flex animate-apparition items-start gap-2 text-small font-semibold">
          <CircleAlert aria-hidden="true" size={18} strokeWidth={2} className="mt-0.5 flex-none" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

const controlBase =
  "w-full rounded-field border border-input-border bg-white px-4 font-sans text-body text-ink " +
  "aria-invalid:border-2 aria-invalid:border-ink disabled:cursor-not-allowed disabled:bg-surface";

type FieldOwnProps = {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  /** Classes de l'enveloppe Field. */
  fieldClassName?: string;
};

/* ------------------------------------------------------------------ */
/* TextInput                                                           */
/* ------------------------------------------------------------------ */

export type TextInputProps = FieldOwnProps &
  Omit<ComponentPropsWithoutRef<"input">, "id" | "children"> & {
    /** default : rayon 14 px, 52 px ; pill : champ rond 56 px à contour noir 2 px (newsletter). */
    shape?: "default" | "pill";
  };

/** Champ texte avec étiquette visible (texte, e-mail, mot de passe, date, URL…). */
export function TextInput({
  id,
  label,
  hint,
  error,
  optional,
  fieldClassName,
  shape = "default",
  className,
  type = "text",
  ...rest
}: TextInputProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} optional={optional} className={fieldClassName}>
      <input
        {...rest}
        id={id}
        type={type}
        aria-invalid={error ? true : rest["aria-invalid"]}
        aria-describedby={fieldDescribedBy(id, hint, error) ?? rest["aria-describedby"]}
        className={cx(
          controlBase,
          shape === "default" ? "h-13" : "h-14 rounded-pill border-2 border-ink px-[22px]",
          className,
        )}
      />
    </Field>
  );
}

/* ------------------------------------------------------------------ */
/* Textarea                                                            */
/* ------------------------------------------------------------------ */

export type TextareaProps = FieldOwnProps & Omit<ComponentPropsWithoutRef<"textarea">, "id">;

/** Zone de texte sur plusieurs lignes (message de contact, texte d'article). Redimensionnable en hauteur. */
export function Textarea({
  id,
  label,
  hint,
  error,
  optional,
  fieldClassName,
  className,
  rows = 6,
  ...rest
}: TextareaProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} optional={optional} className={fieldClassName}>
      <textarea
        {...rest}
        id={id}
        rows={rows}
        aria-invalid={error ? true : rest["aria-invalid"]}
        aria-describedby={fieldDescribedBy(id, hint, error) ?? rest["aria-describedby"]}
        className={cx(controlBase, "min-h-42 resize-y py-3.5 leading-normal", className)}
      />
    </Field>
  );
}

/* ------------------------------------------------------------------ */
/* Select                                                              */
/* ------------------------------------------------------------------ */

export type SelectProps = FieldOwnProps & Omit<ComponentPropsWithoutRef<"select">, "id">;

/** Liste déroulante native, avec chevron. Passer les <option> en enfants. */
export function Select({
  id,
  label,
  hint,
  error,
  optional,
  fieldClassName,
  className,
  children,
  ...rest
}: SelectProps) {
  return (
    <Field id={id} label={label} hint={hint} error={error} optional={optional} className={fieldClassName}>
      <div className="relative">
        <select
          {...rest}
          id={id}
          aria-invalid={error ? true : rest["aria-invalid"]}
          aria-describedby={fieldDescribedBy(id, hint, error) ?? rest["aria-describedby"]}
          className={cx(controlBase, "h-13 appearance-none pr-12", className)}
        >
          {children}
        </select>
        <ChevronDown
          aria-hidden="true"
          size={20}
          strokeWidth={2}
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink"
        />
      </div>
    </Field>
  );
}

/* ------------------------------------------------------------------ */
/* Checkbox                                                            */
/* ------------------------------------------------------------------ */

export type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "id" | "children"> & {
  id: string;
  /** Étiquette, toujours visible, à droite de la case. */
  label: ReactNode;
  /** Aide sous l'étiquette (15 px, muted). */
  hint?: ReactNode;
  /** label (défaut) : aide alignée sur le texte de l'étiquette ; start : aide alignée sur la case (blocs de réglages). */
  hintAlign?: "label" | "start";
  className?: string;
};

/** Case à cocher de 22 px, cible de 44 px. Coche noire sur fond clair, verte sur fond noir (automatique). */
export function Checkbox({ id, label, hint, hintAlign = "label", className, ...rest }: CheckboxProps) {
  return (
    <div className={cx("flex flex-col gap-1", className)}>
      <label htmlFor={id} className="flex min-h-11 items-center gap-3 text-body">
        <input
          {...rest}
          id={id}
          type="checkbox"
          aria-describedby={hint ? `${id}-aide` : rest["aria-describedby"]}
          className="m-0 size-[22px] flex-none accent-check"
        />
        <span>{label}</span>
      </label>
      {hint ? (
        <p
          id={`${id}-aide`}
          className={cx("m-0 text-small text-fg-muted", hintAlign === "label" && "pl-[34px]")}
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}
