#!/usr/bin/env bash
# Lance les tests de la logique du jeu (src/jeu/logique), sans navigateur : chaque test importe le moteur TypeScript
# et le rejoue dans Node grâce à tsx.
set -euo pipefail
cd "$(dirname "$0")/.."
t() { npx --no-install tsx "tests/$1.mjs"; }
echo "== Parcours complet de la zone 1"
out=$(t parcours); tail -2 <<<"$out"
grep -q "FIN = true" <<<"$out"
echo "== Combats (fuite et défaite)"
t combats | tail -2
echo "== Dialogues"
t dialogues | tail -2
echo "== Minimum de frappes (étoile d’or)"
out=$(t solveur-minimum); tail -2 <<<"$out"
grep -q "MIN 48" <<<"$out"
grep -q "or: true" <<<"$out"
echo "== District Insertion : parcours complet"
t insertion | tail -2
echo "== District Insertion : objectifs des combats (IDA*)"
t combats-insertion
echo "== District Insertion : minimum de frappes (étoile d’or)"
out=$(t solveur-insertion); tail -2 <<<"$out"
grep -q "MIN 78" <<<"$out"
grep -q "or: true" <<<"$out"
echo "== Code de progression"
out=$(t code); tail -4 <<<"$out"
grep -q "CODE OK" <<<"$out"
echo "== Codes de l’ancien site"
out=$(t compat); tail -2 <<<"$out"
grep -q "COMPAT OK" <<<"$out"
echo "== En anglais : parcours, combats et minimums (aucune règle ne dépend du français)"
en() { LANGUE=en npx --no-install tsx "tests/$1.mjs"; }
out=$(en parcours); grep -q "FIN = true" <<<"$out"
out=$(en insertion); grep -q "FIN = true" <<<"$out"
en combats-insertion | tail -3
out=$(en solveur-minimum); grep -q "MIN 48" <<<"$out"
out=$(en solveur-insertion); grep -q "MIN 78" <<<"$out"
echo "Parcours et minimums identiques en anglais."
echo "== Textes : français et anglais"
t textes
echo "Tous les tests passent."
