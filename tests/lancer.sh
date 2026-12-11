#!/usr/bin/env bash
# Lance les tests du moteur sur le jeu publié. Chaque test extrait le <script id="moteur"> du jeu
# et le rejoue dans Node, sans navigateur.
set -euo pipefail
cd "$(dirname "$0")/.."
JEU="site/jeu/index.html"
echo "== Parcours complet de la zone 1"
out=$(node tests/parcours.js "$JEU"); tail -2 <<<"$out"
grep -q "FIN = true" <<<"$out"
echo "== Combats (fuite et défaite)"
node tests/combats.js "$JEU" | tail -2
echo "== Dialogues"
node tests/dialogues.js "$JEU" | tail -2
echo "== Minimum de frappes (étoile d’or)"
out=$(node tests/solveur-minimum.js "$JEU"); tail -2 <<<"$out"
grep -q "MIN 48" <<<"$out"
grep -q "or: true" <<<"$out"
echo "== District Insertion : parcours complet"
node tests/insertion.js "$JEU" | tail -2
echo "== District Insertion : objectifs des combats (IDA*)"
node tests/combats-insertion.js "$JEU"
echo "== District Insertion : minimum de frappes (étoile d’or)"
node tests/solveur-insertion.js "$JEU" | tail -2
echo "== Code de progression"
out=$(node tests/code.js "$JEU"); tail -4 <<<"$out"
grep -q "CODE OK" <<<"$out"
echo "Tous les tests passent."
