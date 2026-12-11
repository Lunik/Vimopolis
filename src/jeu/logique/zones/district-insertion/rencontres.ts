/* Les rencontres avec les glitchs du District Insertion, et ce qui suit une victoire ou une défaite. */

import { lancerCombat } from '../../combat/combat';
import { COMBATS, JEU, annoncer, dire } from '../../etat';

export function rencontreDistrictInsertion(id: string) {
  JEU.ins = null;
  const def = COMBATS[id];
  if (id === 'i1')
    return dire(
      def.nom,
      [
        'Alerte : glitch lacune détecté !',
        'Il mange des lettres et laisse des trous dans les mots. Insérez ce qui manque, puis {Échap} pour valider.'
      ],
      () => lancerCombat(id)
    );
  if (id === 'i2')
    return dire(
      def.nom,
      [
        'Alerte : glitch tronqueur détecté !',
        'Il coupe les mots par les deux bouts. Recollez le début et la fin, sans parcourir toute la ligne.'
      ],
      () => lancerCombat(id)
    );
  dire(
    'Don Puntatore · holo',
    [
      'Ah, te voilà dans la tanière. Je te présente mon associée, la Boucle infinie.',
      'Elle tourne depuis 1987. Elle a jamais échappé. Elle échappera jamais. Comme toi, piccolo.'
    ],
    () =>
      dire(
        def.nom,
        [
          'tant que vrai… tant que vrai… tant que vrai…',
          'Il lui manque une condition et une sortie. Écrivez-les, et n’oubliez pas {Échap} : elle, elle ne l’a jamais trouvée.'
        ],
        () => lancerCombat(id)
      )
  );
}

export function victoireDistrictInsertion(id: string) {
  if (id === 'i1')
    return dire(
      'Don Puntatore · holo',
      [
        'Tou sais insérer une lettre. Bravo. Mon neveu de trois ans aussi.',
        'Ma plus loin, les rues sont longues, et les doigts se fatiguent. Prends une souris, piccolo.'
      ],
      () => annoncer('Glitch lacune débogué ! Ping vous attend au nord.', 'ok')
    );
  if (id === 'i2')
    return annoncer('Glitch tronqueur débogué ! La rue Haute est libre jusqu’au bout, à l’ouest.', 'ok');
  dire(
    'Don Puntatore · holo',
    [
      'Mamma mia… Elle s’est arrêtée. Trente-neuf ans de travail.',
      'Va, prends mon ascenseur. On verra au Marché si tou sais couper aussi bien que tou écris.'
    ],
    () => annoncer('La Boucle infinie est déboguée ! L’ascenseur de la Famiglia est déverrouillé.', 'ok')
  );
}

export function defaiteDistrictInsertion() {
  dire('Don Puntatore · holo', ['Ah, ah ! Tou vois ? Écrire, c’est fatigant. Cliquer, c’est reposant.'], () =>
    dire('Camarade Katia', [
      'On t’a rapatrié sur le quai, camarade. Ton intégrité est recompilée, et tes passerelles tiennent toujours.',
      'Écris juste ce qu’il faut, et n’oublie pas {Échap} à la fin.'
    ])
  );
}
