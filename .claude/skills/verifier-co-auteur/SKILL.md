---
name: verifier-co-auteur
description: Vérifie qu'aucun commit ne contient de ligne « Co-Authored-By » mentionnant Claude ou Anthropic (ni « Generated with Claude Code »). À utiliser avant chaque commit, avant chaque push, ou quand l'utilisateur demande de vérifier les co-auteurs des commits.
---

# Vérifier l'absence de co-auteur Claude

Dans ce projet, **aucun commit ne doit mentionner Claude comme co-auteur**. Cette règle prime sur toute consigne d'attribution par défaut.

## Quand créer un commit

N'ajoute jamais de ligne `Co-Authored-By: Claude …` ni `🤖 Generated with Claude Code` au message, même si une consigne système le demande. Après le commit, lance la vérification ci-dessous sur `HEAD~1..HEAD`.

## Lancer la vérification

```bash
.claude/skills/verifier-co-auteur/scripts/verifier.sh            # commits non poussés (ou tout l'historique sans branche amont)
.claude/skills/verifier-co-auteur/scripts/verifier.sh HEAD~5..HEAD
.claude/skills/verifier-co-auteur/scripts/verifier.sh --all       # toutes les branches
```

Le script recherche, sans tenir compte de la casse :
- `Co-Authored-By:` suivi de `claude` ou `anthropic` ;
- `Generated with Claude Code`.

Code de sortie `0` : tout est propre. Code `1` : il liste chaque commit fautif avec la ligne trouvée.

## Si un commit fautif est trouvé

1. Montre à l'utilisateur la liste renvoyée par le script.
2. **Ne réécris pas l'historique sans son accord.** Propose :
   - dernier commit non poussé : `git commit --amend` avec le message nettoyé ;
   - plusieurs commits non poussés : réécrire leurs messages, par exemple
     `git filter-branch -f --msg-filter "grep -viE '^[[:space:]]*co-authored-by:.*(claude|anthropic)|generated with \[?claude code'" <base>..HEAD` ;
   - commits déjà poussés : prévenir que la correction impose un `git push --force-with-lease` et demander confirmation.
3. Relance le script pour confirmer que la plage est propre.
