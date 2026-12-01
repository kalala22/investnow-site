# Site Investnow

Site web de l'ONG Investnow (Kinshasa, RDC) : présentation, catalogue de formations, comptes membres, inscription gratuite à des sessions de formation en direct (lien Google Meet ou Zoom), espace admin.

## Sources de vérité

1. `docs/charte-graphique.md` : couleurs, typographie, composants, règles. **Toujours la lire avant de toucher à l'interface.**
2. `design/maquettes/*.dc.html` : maquettes validées, une par écran. Ce sont des pages HTML : la mise en page et les textes font foi. Ignorer leur balisage technique (`<x-dc>`, `<helmet>`, `{{accent}}` vaut `#12FF00`, `cqw` est une unité relative à la largeur de la page).
3. Ce fichier : organisation du code et répartition du travail.

## Pile technique

- Next.js 16 (App Router, `src/`), React 19, TypeScript strict, Tailwind CSS v4 (jetons dans `src/app/globals.css` via `@theme`, compilé par le loader Turbopack `@tailwindcss/turbopack` déclaré dans `next.config.ts` : pas de PostCSS).
- **Next.js 16 n'est pas le Next.js habituel** : lire le guide concerné dans `node_modules/next/dist/docs/` avant d'écrire du code (voir `AGENTS.md`).
- `cacheComponents` est activé : pas de `dynamic`, `dynamicParams`, `revalidate` ni `fetchCache` dans les segments ; pas de `new Date()`, `Math.random()`… non mis en cache pendant le prérendu (utiliser `"use cache"`, cf. `SiteFooter`). Les pages qui lisent `searchParams`, des `params` sans `generateStaticParams` ou la session portent `export const instant = false;` en attendant d'être converties avec `<Suspense>` (guide `migrating-to-cache-components.md`).
- Polices auto-hébergées : `@fontsource/inter` et `@fontsource/inter-tight` (pas de `next/font/google` : l'accès à Google Fonts n'est pas garanti au build).
- Icônes : `lucide-react`.
- **Pas encore d'API.** Les comptes, sessions et articles viendront plus tard d'une API AdonisJS séparée. En attendant, toutes les données passent par `src/lib/data/` (fonctions `async` qui lisent des données fictives) : les pages n'importent jamais `src/content/` directement, pour qu'on puisse brancher l'API sans toucher aux pages.

## Arborescence

```
src/
  app/
    globals.css              jetons de la charte (@theme) et styles de base
    layout.tsx               racine : polices, <html lang="fr">, métadonnées
    (site)/layout.tsx        en-tête + pied de page publics
    (site)/page.tsx          accueil
    (site)/en-savoir-plus, formations, formations/[slug], nos-actions,
          actualites, actualites/[slug], contact, mentions-legales
    (site)/creer-un-compte, connexion, mot-de-passe-oublie
    (site)/mon-espace, mon-espace/sessions/[id]
    admin/layout.tsx         en-tête admin (fond noir), sans pied de page public
    admin/sessions, admin/sessions/nouvelle, admin/sessions/[id],
          admin/sessions/[id]/inscrits, admin/actualites,
          admin/actualites/nouveau, admin/actualites/[id]
  components/
    ui/                      briques de la charte (Button, Chip, Card, Field…)
    layout/                  SiteHeader, SiteFooter, AdminHeader, Container, Section
    site/                    blocs propres aux pages publiques
    espace/                  blocs propres au compte, à l'espace membre et à l'admin
  content/                   textes et données fictives (formations, articles…)
  lib/types.ts               types partagés
  lib/data/                  accès aux données (fictives pour l'instant)
  emails/                    gabarits d'e-mails (lien de session)
```

## Les agents

| Agent | Fichier | Périmètre (fichiers qu'il peut modifier) |
|---|---|---|
| Architecte du design system | `.claude/agents/architecte-design-system.md` | `globals.css`, `app/layout.tsx`, `(site)/layout.tsx`, `admin/layout.tsx`, `components/ui/`, `components/layout/` |
| Contenu et données | `.claude/agents/contenu-donnees.md` | `content/`, `lib/` |
| Pages publiques | `.claude/agents/integrateur-pages-publiques.md` | `(site)/` hors compte et espace membre, `components/site/` |
| Compte, espace membre et admin | `.claude/agents/integrateur-espace-membre-admin.md` | pages de compte, `mon-espace/`, `admin/` (hors layout), `components/espace/`, `emails/` |
| Gardien de la charte | `.claude/agents/gardien-charte.md` | aucun : relit et rend un rapport |
| Gestionnaire des commits | `.claude/agents/gestionnaire-commits.md` | aucun fichier du projet : propose les commits, et ne les crée qu'après accord |

Ordre de travail : 1) architecte et contenu en parallèle, 2) les deux intégrateurs en parallèle, 3) le gardien relit tout, 4) corrections.

Règle commune : **un agent ne modifie que son périmètre.** S'il lui manque une brique d'un autre périmètre, il la crée dans son propre dossier et le signale dans son rapport, sans toucher au fichier de l'autre.

## Règle des commits

**Après chaque nouvelle fonctionnalité ou changement terminé** (y compris à la fin d'une série d'agents, après les corrections du gardien), proposer un commit à l'utilisateur :

1. Lancer l'agent `gestionnaire-commits` en mode *Proposer* : il analyse `git status` / `git diff`, regroupe les modifications par intention et rédige le(s) message(s).
2. Montrer sa proposition à l'utilisateur (fichiers + message) et lui demander s'il valide, modifie ou refuse.
3. **Ne jamais commiter sans son accord explicite.** S'il valide, relancer l'agent en mode *Valider* avec la proposition acceptée (éventuellement corrigée).
4. Jamais de `git push` sans demande explicite.

Messages : en français, titre à l'infinitif (« Ajouter… », « Corriger… »), liste à tirets en corps, **aucune ligne `Co-Authored-By: Claude` ni `Generated with Claude Code`** (vérifiée par le skill `verifier-co-auteur`).

Pas de proposition pour une simple question, une lecture ou un rapport sans modification de fichier.

## Commandes

- `npm run dev` : serveur de développement.
- `npx tsc --noEmit` : vérification des types (à lancer par chaque agent).
- `npx eslint <fichiers>` : vérification du style de code.
- `npm run build` : build complet. **À ne pas lancer en parallèle de plusieurs agents** (dossier `.next` partagé).
