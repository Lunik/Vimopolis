import { ZONES, REGLES } from '../../../logique';
import { UI } from '../../etat/interface';
import { jouerZone } from '../../etat/menu-zones';

/* Le conseil du bilan garde ses touches telles quelles : {A} reste « A », sans Maj. */
const kbdSimples = (t: string) => t.split(/\{(\w)\}/).map((x, i) => (i % 2 ? <kbd key={i}>{x}</kbd> : x));

/* Le bilan de la zone terminée : frappes, étoile, conseil pour l’or, et la suite. */
export function Bilan({
  etiqScore,
  copierScore
}: {
  etiqScore: string;
  copierScore: (t: string, fait: string) => void;
}) {
  const m = UI.menu,
    b = m.bilan!,
    z = ZONES.find(x => x.id === b.zone)!,
    ecart = b.frappes - b.min,
    r = REGLES[b.zone];
  const fin =
    (r.suite ? ' ' + r.suite : '') + (b.record && b.ancien ? ` Nouveau record (ancien : ${b.ancien}).` : '');
  return (
    <div className="zn-bilan">
      <h3>{b.or ? 'Étoile d’or !' : 'Zone terminée : étoile d’argent'}</h3>
      <p>
        <span className="chiffre">{b.frappes}</span> frappes · minimum possible {b.min}
      </p>
      <p>
        {b.or
          ? 'Vous avez trouvé une route parfaite. Pas une frappe de trop.'
          : kbdSimples(`Encore ${ecart} frappe${ecart > 1 ? 's' : ''} à économiser pour l’or. ${r.conseil}`)}
        {fin}
      </p>
      <div className="zn-sauve-ligne">
        {m.suite !== null && (
          <button type="button" className="zn-suite" onClick={() => jouerZone(m.suite!)}>
            Zone suivante : {ZONES[m.suite].nom} (Entrée)
          </button>
        )}
        <button
          type="button"
          onClick={() =>
            copierScore(
              `Curseur · ${z.nom} : ${b.frappes} frappes ${b.or ? '★ or' : '★ argent'} (minimum ${b.min}). Ferez-vous mieux ?`,
              'Score copié !'
            )
          }
        >
          {etiqScore}
        </button>
      </div>
    </div>
  );
}
