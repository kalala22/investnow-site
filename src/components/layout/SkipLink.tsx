/** Lien d'évitement « Aller au contenu », visible au focus clavier ; cible l'id `contenu` du <main>. */
export function SkipLink() {
  return (
    <a
      href="#contenu"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-pill focus:bg-ink focus:px-5 focus:text-small focus:font-semibold focus:text-white"
    >
      Aller au contenu
    </a>
  );
}
