# Provenance des skills

| Skills | Origine |
|---|---|
| `verifier-co-auteur` | Écrit pour ce projet. |
| `design-critique` | Adapté pour Investnow (charte, maquettes, public) à partir de la version abrégée publiée par Collective Brain (collectivebrain.de/en/skills/design-design-critique), elle-même tirée du skill Design Critique d'Anthropic ([anthropics/skills](https://github.com/anthropics/skills)). |
| `senior-frontend`, `senior-fullstack`, `code-reviewer`, `senior-qa`, `tdd-guide`, `a11y-audit`, `pw`, `pw-init`, `pw-review`, `pw-fix`, `pw-generate`, `pw-migrate`, `pw-report`, `pw-coverage` | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills), dossier `engineering-team`, commit `b0f2dfc` (2026-11-30), licence MIT (`LICENSE-claude-skills.txt`). |

Adaptations par rapport à l'original :

- Seuls les dossiers de skills sont copiés : ni hooks, ni `settings.json`, ni serveurs MCP des plugins `engineering-skills`, `a11y-audit` et `playwright-pro`.
- Les skills Playwright du plugin (`/pw:fix`, `/pw:generate`…) sont renommés `pw-fix`, `pw-generate`, `pw-migrate`, `pw-report`, `pw-coverage`, et leurs renvois `/pw:…` deviennent `/pw-…`.
- `testrail` et `browserstack` sont écartés (ils exigent des comptes et des serveurs MCP externes).

Les scripts Python de ces skills n'accèdent pas au réseau ; `code-reviewer` lance seulement `git` et ses propres scripts.
