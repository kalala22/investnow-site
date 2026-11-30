#!/usr/bin/env bash
# Vérifie qu'aucun commit ne mentionne Claude comme co-auteur.
# Usage : verifier.sh [plage]   (ex. HEAD~5..HEAD, main, --all)
# Sans argument : commits non poussés si une branche amont existe, sinon tout l'historique.
set -euo pipefail

if [ $# -gt 0 ]; then
  plage=("$@")
elif git rev-parse --abbrev-ref --symbolic-full-name '@{u}' >/dev/null 2>&1; then
  plage=('@{u}..HEAD')
else
  plage=(HEAD)
fi

motif='^[[:space:]]*co-authored-by:.*(claude|anthropic)|generated with \[?claude code'
trouves=0

while read -r sha; do
  [ -z "$sha" ] && continue
  lignes=$(git log -1 --format=%B "$sha" | grep -inE "$motif" || true)
  if [ -n "$lignes" ]; then
    trouves=$((trouves + 1))
    echo "✗ $(git log -1 --format='%h %s' "$sha")"
    echo "$lignes" | sed 's/^/    /'
  fi
done < <(git rev-list "${plage[@]}")

total=$(git rev-list --count "${plage[@]}")
if [ "$trouves" -gt 0 ]; then
  echo
  echo "$trouves commit(s) sur $total mentionnent Claude comme co-auteur (plage : ${plage[*]})."
  exit 1
fi
echo "✓ Aucun co-auteur Claude dans $total commit(s) (plage : ${plage[*]})."
