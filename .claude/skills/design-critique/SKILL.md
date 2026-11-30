---
name: design-critique
description: Critique structurée d'un écran, d'une page ou d'une maquette du site Investnow (utilisabilité, hiérarchie visuelle, cohérence avec la charte, accessibilité). À utiliser quand l'utilisateur demande « critique cet écran », « que penses-tu de cette page / maquette ? », « revue de design », ou partage une capture, une maquette `design/maquettes/*.dc.html` ou un lien Figma.
---

# Critique de design

Donne un avis honnête et utile, comme un designer senior bienveillant : précis, argumenté, jamais cynique.

## Avant de critiquer

1. Lis `docs/charte-graphique.md` : elle fait foi pour les couleurs, la typographie, les composants, l'accessibilité et le ton.
2. Si l'écran a une maquette validée dans `design/maquettes/` (ex. `Formations.dc.html`), compare l'écran à elle. Ignore leur balisage technique (`<x-dc>`, `<helmet>`, `{{accent}}` vaut `#12FF00`, `cqw` est une unité relative à la largeur de la page).
3. Identifie l'étape : exploration (on juge l'idée) ou finition (on juge les détails). N'exige pas la finition d'une exploration.
4. Garde en tête le public : membres et visiteurs de l'ONG à Kinshasa (RDC), souvent sur téléphone, avec des connexions lentes ou coûteuses, en français.

## Grille d'analyse

1. **Première impression (2 secondes)** : qu'est-ce qui attire l'œil ? Le but de la page est-il clair ? L'action principale (s'inscrire, voir les formations, rejoindre la session) se voit-elle ?
2. **Utilisabilité** : l'utilisateur atteint-il son objectif ? La navigation est-elle évidente ? Les états vides, erreurs et confirmations sont-ils prévus ?
3. **Hiérarchie visuelle** : ordre de lecture, emphase, respiration, rythme des fonds.
4. **Cohérence** : respect de la charte (palette, règles du vert `#12FF00`, typographie Inter / Inter Tight, formes sans ombre portée, composants Boutons / Pastilles / Cartes / Formulaires) et des maquettes.
5. **Accessibilité** : contraste du texte ≥ 4,5:1 (3:1 à partir de 24 px), vert jamais en texte ou icône sur fond clair, cibles tactiles ≥ 44 × 44 px, vrais éléments HTML, lisibilité sur petit écran. Pour un audit chiffré, utilise le skill `a11y-audit`.
6. **Contexte local** : poids des images et des polices, usage hors ligne ou en connexion faible, clarté du français (ton défini en section 9 de la charte).

## Comment formuler

- Sois précis : « le bouton « S'inscrire » est concurrencé par le menu » plutôt que « mise en page confuse ».
- Explique pourquoi, en citant la règle de la charte ou le principe de design concerné.
- Propose une alternative concrète.
- Dis aussi ce qui fonctionne.

## Format de la réponse

1. Deux ou trois phrases d'impression générale.
2. Un tableau :

| Constat | Gravité | Recommandation |
|---|---|---|
| … | Bloquant / Important / Mineur | … |

3. **Priorités** : les trois corrections à faire d'abord, dans l'ordre.

Ne modifie pas le code pendant une critique : rends l'avis, puis propose de corriger si l'utilisateur le souhaite.
