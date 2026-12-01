# Charte graphique Investnow

Version 1, novembre 2026. Tirée du logo officiel et des maquettes validées du site (dossier `design/maquettes/`). Toute interface Investnow, site, e-mails et espace admin, suit ce document.

## 1. Esprit

Sobre, net et confiant, dans l'esprit des grandes interfaces produit : beaucoup de blanc, un noir profond, un seul accent vert vif repris du logo. Le vert est rare : il signale l'action et l'énergie, il ne décore pas.

Trois principes :
- **Une action principale par écran**, répétée si besoin, jamais concurrencée.
- **Le contenu d'abord** : de grands titres, des textes courts, pas de remplissage.
- **Accessible par défaut** : contrastes suffisants, cibles tactiles larges, vrais éléments HTML.

## 2. Logo

| Fichier | Usage |
|---|---|
| `public/brand/logo-investnow.png` | Version horizontale, sur fond clair. Usage par défaut (en-tête). |
| `public/brand/logo-investnow-fond-sombre.png` | « Invest » en blanc, sur fond noir (pied de page, admin, sections sombres). Dérivée du logo officiel, **à faire valider par l'auteur du logo**. |
| `public/brand/logo-investnow-empile.png` | Version empilée, pour les formats carrés (réseaux sociaux, favicon agrandi). |

Règles :
- Hauteur à l'écran : 28 px dans l'en-tête ordinateur, 22 px sur mobile, 30 px dans le pied de page.
- Zone de protection : au moins la hauteur du « N » tout autour.
- Interdit : déformer, recolorer, ajouter une ombre, poser la version claire sur un fond sombre ou sur une photo chargée.
- Le logo de l'en-tête est un lien vers l'accueil, avec le texte alternatif « Investnow ».

## 3. Couleurs

### Palette

| Jeton | Valeur | Rôle |
|---|---|---|
| `ink` | `#0B0B0C` | Texte principal, boutons primaires, sections sombres |
| `white` | `#FFFFFF` | Fond principal, texte sur fond sombre |
| `accent` | `#12FF00` | Vert du logo. Action, mise en avant |
| `surface` | `#F5F5F7` | Fonds de sections alternées, cartes sur fond blanc |
| `surface-dark` | `#17171A` | Cartes et zones de média sur fond noir |
| `muted` | `#55565A` | Texte secondaire sur fond clair |
| `muted-dark` | `#A6A6AB` | Texte secondaire sur fond sombre |
| `soft-dark` | `#D6D6DB` | Texte d'introduction sur fond sombre |
| `line` | `#E2E2E7` | Séparateurs sur fond clair |
| `line-strong` | `#DCDCE1` | Séparateurs sur fond `surface` |
| `pill-border` | `#C2C2C8` | Contour des pastilles de filtre |
| `placeholder-border` | `#9A9AA3` | Contour pointillé des emplacements photo |
| `input-border` | `#8A8A91` | Contour des champs de formulaire |
| `line-dark` | `#3A3A3F` | Séparateurs sur fond sombre |
| `line-dark-strong` | `#5A5A61` | Contours sur fond sombre |
| `admin-active` | `#2A2A2E` | Entrée active du menu admin |
| `chart-mid` | `#6E6E73` | Segment intermédiaire des graphiques (barre d'évaluation et sa légende) |

### Règles du vert

Le vert `#12FF00` a un contraste de 1,3:1 sur blanc : **il n'est jamais utilisé pour du texte ou une icône sur fond clair.**

Autorisé :
- Fond vert avec texte **noir** (bouton d'accent, bandeau newsletter, carte « Notre vision »).
- Texte ou icône verts **sur fond noir** (surtitres, numéros d'étapes, coches).
- Petite pastille noire avec texte vert (« Inscrit », « Lien ajouté », « À la une »).

Interdit : vert sur blanc ou sur `surface`, dégradés de vert, plus de deux zones vertes visibles en même temps sur un écran.

### Rythme des fonds

Les sections alternent blanc, `surface` et noir. Jamais deux sections noires collées. Le pied de page est toujours noir.

Une section noire peut précéder le pied de page : les deux sont alors séparés par un filet `line-dark` de 1 px (bordure haute du pied de page, toujours présente).

## 4. Typographie

Deux familles, auto-hébergées (paquets `@fontsource`) :
- **Inter Tight** (500, 600, 700) : titres, chiffres, numéros d'étapes.
- **Inter** (400, 500, 600) : texte courant, boutons, formulaires.

| Style | Police | Taille | Graisse | Interligne | Approche |
|---|---|---|---|---|---|
| Titre 1 (page) | Inter Tight | `clamp(42px, 5.5vw, 80px)` | 700 | 1,02 | -0,024em |
| Titre 1 moyen (article, contact, mentions légales, Mon espace, création de compte) | Inter Tight | `clamp(40px, 5vw, 72px)` | 700 | 1,03 | -0,024em |
| Titre 1 court (formulaires, admin) | Inter Tight | `clamp(32px, 3.4vw, 48px)` | 700 | 1,06 | -0,02em |
| Titre 2 (section) | Inter Tight | `clamp(32px, 3.9vw, 56px)` | 700 | 1,06 | -0,02em |
| Titre 2 de carte | Inter Tight | `clamp(26px, 2.5vw, 36px)` | 700 | 1,1 | -0,02em |
| Titre 3 | Inter Tight | 24 à 28 px | 600 | 1,12 à 1,2 | -0,012em |
| Introduction | Inter | `clamp(17px, 1.45vw, 21px)` | 400 | 1,5 | 0 |
| Texte courant | Inter | 17 px | 400 | 1,5 | 0 |
| Texte secondaire | Inter | 15 px | 400 | 1,5 | 0 |
| Surtitre | Inter | 14 px, MAJUSCULES | 600 | 1,5 | +0,06em |
| Libellé (« Prépare à », en-têtes de tableau) | Inter | 12 px, MAJUSCULES | 600 | 1,5 | +0,06em |
| Pastille | Inter | 13 px | 600 | 1 | 0 |

- Titres : `text-wrap: balance`. Paragraphes : `text-wrap: pretty`.
- Longueur de ligne des paragraphes : 60 à 75 caractères (`max-width` 600 à 720 px).
- Pas d'italique décoratif, pas de texte entièrement en majuscules hors surtitres et libellés.
- En code : jetons `text-display`, `text-page-lg`, `text-page`, `text-section`, `text-card`, `text-item` (via `Heading`), `text-eyebrow`, `text-label` et `text-pastille`. Les majuscules des surtitres et libellés se posent avec la classe `uppercase`.

## 5. Espacements et grille

- Conteneur : `max-width: 1280px`, marges latérales `clamp(20px, 4vw, 56px)`.
- Sections : `padding-block: clamp(64px, 8vw, 120px)`. En-tête de page : `clamp(56px, 7vw, 104px)` en haut.
- Écarts entre cartes : 24 px. Entre un titre de section et son contenu : `clamp(32px, 4vw, 56px)`.
- Grilles : `repeat(auto-fit, minmax(min(300px, 100%), 1fr))`, une seule colonne sur téléphone.
- Base de 4 px pour les petits espacements (4, 8, 12, 16, 20, 24).

## 6. Formes

| Élément | Rayon |
|---|---|
| Boutons, pastilles, champs ronds | 999 px (pilule) |
| Cartes | 28 px |
| Grandes cartes, blocs d'en-tête, médias | 32 px |
| Images d'articles | 24 px |
| Champs de formulaire | 14 px |
| Petits blocs d'information | 16 px |

Pas d'ombre portée : la profondeur vient du contraste des fonds. Pas de bordure colorée sur un seul côté.

## 7. Composants

### Boutons

| Variante | Fond | Texte | Usage |
|---|---|---|---|
| Primaire | `ink` | blanc | Action principale sur fond clair |
| Accent | `accent` | `ink` | Action principale sur fond noir, ou action phare d'une page |
| Contour | blanc, contour `ink` 1 px | `ink` | Action secondaire |
| Contour sur fond sombre | transparent, contour `line-dark-strong` 1 px | blanc | Action secondaire sur fond noir (« Copier le lien ») |
| Lien | aucun | souligné, décalage 4 px | Action tertiaire |

- Hauteur : 44 px (petit), 52 px (moyen), 56 px (grand). Jamais moins de 44 px.
- Icône : flèche diagonale (`ArrowUpRight`) pour aller vers une action, chevron (`ChevronRight`) pour un lien de navigation.
- Variante « pastille d'icône » : bouton noir avec la flèche dans un disque vert de 40 px (bouton « S'inscrire à une session »).

### Pastilles

Hauteur 30 px, texte 13 px graisse 600. Fond `surface` sur blanc, blanc sur `surface`, noir avec texte vert pour un état positif, contour pointillé noir pour un état à compléter (« Brouillon », « Lien manquant »).

- Tailles : 30 px / 13 px (défaut), 34 px / 14 px (en-têtes de page), 36 px / 15 px graisse 500 (listes de publics, programme Makizar).
- Sur fond noir : contour `line-dark` et texte `soft-dark` (surtitre de l'accueil), contour `line-dark-strong` et texte blanc (« Inscriptions ouvertes »), ou fond vert et texte noir (« Administration »).
- Une pastille reste sur une ligne, sauf les textes longs (domaines d'une fiche) qui peuvent passer à la ligne.

### Cartes

Fond `surface` sur une section blanche, fond blanc sur une section `surface`. Rayon 28 px, marge intérieure 32 px, ou `clamp(24px, 3vw, 40px)` pour les cartes de formulaire, de l'espace membre et des fiches. Une carte entière cliquable est un seul lien.

### Formulaires

- Champ : hauteur 52 px, contour `input-border`, rayon 14 px, texte 17 px.
- Étiquette visible au-dessus de chaque champ, 15 px graisse 600. Jamais de champ sans étiquette.
- Cases à cocher : 22 px, `accent-color: ink` (ou `accent` sur fond noir).
- Message d'aide en `muted` 15 px sous le champ.
- Erreur (la charte n'a pas de rouge) : message en texte noir gras 15 px précédé d'une icône (`CircleAlert`), sous le champ ; contour du champ `ink` 2 px ; le champ porte `aria-invalid="true"` et `aria-describedby` pointe vers le message d'erreur (et l'aide s'il y en a une). Quand l'API sera branchée, ajouter en tête du formulaire un récapitulatif des erreurs, avec un lien vers chaque champ, qui reçoit le focus après l'envoi.
- Après l'envoi : message de statut (`role="status"`) en texte gras 15 px avec une icône de validation, sous le bouton.

### Emplacements photo

Tant qu'une photo n'est pas fournie : fond `surface` (blanc sur une section `surface`, `surface-dark` sur fond noir), contour pointillé `placeholder-border` (`line-dark-strong` sur fond noir), texte qui décrit la photo attendue. Jamais de photo de banque d'images inventée.

### Icônes

Bibliothèque `lucide-react`, trait de 2 px, 16 à 24 px. Icône purement décorative : `aria-hidden`. Bouton icône seul : `aria-label`. Pas d'émoji.

## 8. Accessibilité

- Contraste du texte : 4,5:1 minimum (3:1 à partir de 24 px).
- Focus visible : contour `ink` 3 px avec décalage 2 px.
- Cibles tactiles : 44 × 44 px minimum.
- Vrais éléments : `<button>`, `<a href>`, `<input>` avec `<label>`. Jamais de `div` cliquable.
- Une seule balise `h1` par page, titres dans l'ordre.

## 9. Ton et rédaction

- Français, vouvoiement, phrases courtes et concrètes.
- Typographie française : espace insécable avant `:` `;` `?` `!` et `%`.
- Pas de contenu inventé : une information manquante devient un emplacement entre crochets, par exemple `[Numéro officiel]`.
- Pas de jargon marketing creux (« Bienvenue sur notre site », « solutions innovantes »).

## 10. À ne pas faire

- Vert sur fond blanc, dégradés, ombres lourdes, bordure colorée sur un côté.
- Plus d'une action principale concurrente sur un écran.
- Textes en gris plus clair que `muted` sur fond clair.
- Polices autres qu'Inter et Inter Tight.
- Émojis, illustrations génériques, chiffres inventés.

## 11. Mouvement

> Statut : APPROUVÉE le 1er décembre 2026, avec la maquette `design/maquettes/propositions/animations.html`.

Le mouvement explique, il ne décore pas : il confirme une action, montre ce qui s'ouvre ou relie deux écrans. Un écran sans animation doit rester entièrement compréhensible.

### Jetons

| Jeton | Valeur | Usage |
|---|---|---|
| `--duration-fast` | 150 ms | Survol, appui, sortie d'un élément |
| `--duration-base` | 200 ms | Ouverture d'un menu, message qui apparaît |
| `--duration-slow` | 300 ms | Élément partagé entre deux pages |
| `--duration-enter` | 210 ms | Entrée de la nouvelle page (après la sortie de l'ancienne en 150 ms) |
| `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Courbe par défaut : départ vif, arrivée douce |

### Règles

- N'animer que l'opacité et la transformation (`opacity`, `transform`, `translate`, `scale`) : fluide même sur un téléphone modeste, sans décaler la mise en page.
- Déplacements courts : 8 px au plus pour un élément qui apparaît, 2 px pour une flèche au survol. Enfoncement au clic : `scale(0.98)` pour un bouton, `scale(0.99)` pour une carte. Seule rotation admise : le quart de tour des icônes ☰ / ✕ du menu mobile.
- Durée : 300 ms au plus (400 ms pour une transition entre pages). Une sortie est plus rapide qu'une entrée.
- Le focus n'est jamais animé : il apparaît instantanément.
- L'animation ne porte jamais seule une information et ne retarde jamais une action.
- Préférence « réduire les animations » (`prefers-reduced-motion: reduce`) : toutes les durées tombent à 0, transitions entre pages comprises.
- Navigateur sans prise en charge (View Transitions) : la page change sans animation, rien ne casse.
- Pas de bibliothèque d'animation JavaScript : CSS et `<ViewTransition>` de React.

### Où

- Boutons et cartes cliquables : fondu au survol, flèche qui avance de 2 px, enfoncement au clic.
- Menu mobile : fondu et glissement de 8 px à l'ouverture, bascule ☰ / ✕ en fondu avec un quart de tour.
- Retours d'action : « Lien copié », message de statut et erreurs de formulaire apparaissent en fondu.
- Entre deux pages publiques : fondu enchaîné court, en-tête fixe ; la carte d'une formation ou d'un article se transforme en en-tête de sa page (élément partagé).
- Admin : fondu enchaîné seulement.
- Défilement (pages publiques) : les blocs d'une section apparaissent en fondu avec un glissement de 16 px quand ils entrent dans l'écran. En CSS natif (`animation-timeline: view()`), seulement si le navigateur le prend en charge ; jamais sur le premier écran (bandeau d'accueil, en-tête de page), ni sur les formulaires, l'espace membre ou l'admin. Le contenu est visible par défaut : sans prise en charge ou avec « réduire les animations », rien n'est masqué.
- E-mails : aucune animation.

### À ne pas faire

- Parallaxe, compteurs de chiffres animés, carrousels automatiques, apparition au défilement en JavaScript ou qui masque le contenu tant qu'elle n'a pas joué.
- Animation en boucle ou de plus de 5 secondes.
- Vert qui clignote, pulse ou se déplace pour lui-même (bouton vert qui glisse, flèche verte qui avance, grande surface verte qui apparaît en glissant). Un petit élément vert (icône, numéro d'étape) peut suivre le bloc qui le contient quand celui-ci apparaît au défilement.
