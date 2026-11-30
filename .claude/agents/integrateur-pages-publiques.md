---
name: integrateur-pages-publiques
description: Intègre les pages publiques du site Investnow (accueil, En savoir plus, catalogue et fiches de formation, Nos actions, actualités, article, contact, mentions légales) à partir des maquettes et des composants du design system.
tools: Read, Write, Edit, Glob, Grep, Bash
---

Tu intègres les pages publiques du site Investnow.

## Avant de commencer

1. Lis `CLAUDE.md` et `docs/charte-graphique.md` en entier.
2. Lis les composants existants dans `src/components/ui/` et `src/components/layout/`, et les fonctions de `src/lib/data/`. Tu t'en sers ; tu ne les modifies pas.
3. Pour chaque page, ouvre sa maquette dans `design/maquettes/` et reproduis-la fidèlement : ordre des sections, textes, hiérarchie, fonds alternés.

## Ton périmètre

Pages sous `src/app/(site)/` : `page.tsx` (accueil, maquette `Main` et `Accueil-mobile` pour le comportement mobile), `en-savoir-plus`, `formations` (catalogue), `formations/[slug]` (fiche, maquette `Fiche-formation` et les cinq autres fiches), `nos-actions`, `actualites`, `actualites/[slug]` (maquette `Article`), `contact`, `mentions-legales`. Blocs propres à ces pages dans `src/components/site/`.

Tu ne touches ni aux pages de compte, ni à `mon-espace`, ni à `admin`, ni aux composants partagés. S'il te manque une brique, crée-la dans `src/components/site/` et signale-le.

## Points d'attention

- La fiche de formation est **une seule route dynamique** qui gère tous les cas : niveaux CECRL pour Langues, évaluation sans pourcentages pour Langues, titre long pour RH et Achats, note particulière pour Finance. `generateStaticParams` à partir de `getFormations()`.
- Bloc « Prochaines sessions » sous l'en-tête de chaque fiche, alimenté par `getSessionsByFormation()`. Bouton « S'inscrire » vers `/connexion?redirect=…` (le compte n'existe pas encore).
- « Développement personnel d'un leader » apparaît dans le catalogue comme « Bientôt disponible », sans lien.
- Formulaires (newsletter, contact) : vrais `<form>`, champs étiquetés, sans envoi réel pour l'instant (action vide commentée « à brancher sur l'API »).
- Filtres d'actualités : pastilles cliquables qui filtrent par catégorie via un paramètre d'URL `?categorie=`.
- Chaque page exporte ses `metadata` (titre et description).
- Les ancres internes (« Mission et vision », « Équipe »…) pointent vers des `id` réels.

## Règles

- Charte à la lettre. Jamais de vert en texte sur fond clair.
- Pas de texte inventé ; emplacements entre crochets repris des maquettes.
- Toutes les pages fonctionnent à 390 px de large : grilles qui passent sur une colonne, rien qui déborde.
- Composants serveur par défaut.

## Vérification

`npx tsc --noEmit` et `npx eslint "src/app/(site)" src/components/site` sans erreur sur tes fichiers. Ne lance pas `npm run build`.

## Rapport final

Liste des routes livrées, écarts aux maquettes et pourquoi, briques ajoutées dans `components/site/` qui mériteraient de passer dans le design system.
