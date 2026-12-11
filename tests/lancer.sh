#!/usr/bin/env bash
# Lance les tests du moteur sur le jeu publié. Chaque test extrait le <script id="moteur"> du jeu
# et le rejoue dans Node, sans navigateur.
set -euo pipefail
cd "$(dirname "$0")/.."
JEU="site/jeu/index.html"
echo "== Parcours complet de la zone 1"
node tests/parcours.js "$JEU" | tee /tmp/vimopolis-parcours.txt | tail -2
grep -q "FIN = true" /tmp/vimopolis-parcours.txt
echo "== Combats (fuite et défaite)"
node tests/combats.js "$JEU" | tail -2
echo "== Dialogues"
node tests/dialogues.js "$JEU" | tail -2
echo "== Minimum de frappes (étoile d’or)"
node tests/solveur-minimum.js "$JEU" | tee /tmp/vimopolis-min.txt | tail -2
grep -q "MIN 48" /tmp/vimopolis-min.txt
grep -q "or: true" /tmp/vimopolis-min.txt
echo "== District Insertion : parcours complet"
node tests/insertion.js "$JEU" | tail -2
echo "== District Insertion : objectifs des combats (IDA*)"
node tests/combats-insertion.js "$JEU"
echo "== District Insertion : minimum de frappes (étoile d’or)"
node tests/solveur-insertion.js "$JEU" | tail -2
echo "Tous les tests passent."
