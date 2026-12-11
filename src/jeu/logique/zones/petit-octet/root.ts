/* Root, à la planque : il installe les comptes ({6l}), puis ses répliques tournent. */

import type { Pnj } from '../../types';
import { JEU, annoncer, dire, repliqueSuivante } from '../../etat';

export function parlerARoot(p: Pnj, deja: boolean) {
  if (!JEU.cap.has('x') && !deja)
    return dire(
      p.nom,
      [
        '*slurp* Ah, Cursy ! Pardon, je finissais mes nouilles. Néko-chan m’avait dit que tu passerais ce soir.',
        'Don Puntatore s’est barricadé dans sa tour, de l’autre côté du flux, au nord-est. Et un bloc corrompu ferme la rue du Nord.',
        'Va voir la camarade Katia, à l’atelier de patchs, à l’est. Elle a de quoi le désintégrer.',
        'Tiens, je t’installe la routine de comptes. Un nombre devant une commande la répète : {6l}, et tu es chez elle. Une frappe gâchée, c’est une frappe de trop.'
      ],
      () => {
        JEU.chiffres = true;
        JEU.cap.add('comptes');
        annoncer('Nouvelle routine : les comptes ({4j}, {6l}…)', 'ok');
        dire('Néko-chan · holo', ['Ganbatte, Cursy ! Root-senpai compte sur toi ♡']);
      }
    );
  if (!JEU.chiffres)
    return dire(
      p.nom,
      [
        '*slurp* Tiens, Cursy ! Katia t’a déjà équipé, à ce que je vois. Personne ne t’a appris les comptes ?',
        'Je t’installe la routine. Un nombre devant une commande la répète : {4k}, et tu montes de quatre cases en un seul ordre.'
      ],
      () => {
        JEU.chiffres = true;
        JEU.cap.add('comptes');
        annoncer('Nouvelle routine : les comptes ({4j}, {6l}…)', 'ok');
      }
    );
  if (!JEU.cap.has('x'))
    return dire(
      p.nom,
      repliqueSuivante('root0', [
        [
          'Katia, c’est à l’est. Elle est sur ta ligne : {6l}. Moi, je reste ici : quelqu’un doit surveiller le réseau. Et les nouilles.'
        ],
        [
          'Tu sais pourquoi on m’appelle Root ? Parce que j’ai tous les droits sur cette ville.',
          'Et parce que mon vrai nom tient sur trop de caractères.'
        ]
      ])
    );
  if (JEU.vivants.c1)
    return dire(
      p.nom,
      repliqueSuivante('root1', [
        [
          'La rue du Nord est infestée. Un glitch parasite y monte la garde : Néko-chan l’a repéré sur les caméras.',
          'Si le combat tourne mal, tape {:q!} pour te déconnecter. Même les meilleurs ont déjà fait un rage quit.'
        ],
        [
          'Un glitch, c’est juste une faute qui a pris confiance en elle. Vise-la avec {f}, efface-la avec {x}. Pas besoin de taper fort.',
          'Taper fort, c’est pour les gens qui cliquent.'
        ]
      ])
    );
  const r = repliqueSuivante('root2', [
    [
      'Pas mal du tout. Néko-chan est impressionnée, et crois-moi, elle est difficile.',
      'Ping, le farmeur, campe près du flux : il connaît le relais.'
    ],
    [
      'Tu veux un secret ? J’ai écrit le premier pilote clavier de Vimopolis. En une nuit, avec Néko-chan qui me lisait la doc à voix haute.',
      'Puntatore, je l’ai connu quand ce n’était qu’une petite flèche de souris dans un coin de l’écran. Il voulait déjà tout contrôler.'
    ],
    [
      'Les gens se moquent de ma queue de cheval. Puis ils voient mes macros. Après, ils ne disent plus rien.',
      'Garde tes doigts sur {hjkl}, Cursy. Les miens n’en sont pas sortis depuis vingt ans.'
    ],
    [
      'Katia a réparé mon clavier avec une cuillère et du ruban adhésif. Il tape mieux qu’avant. Je n’ai jamais compris comment elle fait.'
    ],
    [
      'Néko-chan dit que je devrais dormir. Néko-chan a raison. Néko-chan a toujours raison.',
      'Mais tant que la Famiglia tient le réseau, je reste devant mon écran.'
    ]
  ]);

  if (r[0].startsWith('Néko-chan dit'))
    return dire(p.nom, r, () =>
      dire('Néko-chan · holo', [
        'Il n’a pas dormi depuis 72 heures… Cursy, finis vite, s’il te plaît. Pour lui.'
      ])
    );
  return dire(p.nom, r);
}
