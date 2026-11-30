// Assemble des classes CSS en ignorant les valeurs vides : utilitaire interne aux composants.
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
