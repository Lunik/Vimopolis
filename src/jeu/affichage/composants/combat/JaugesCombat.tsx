import { JEU, distanceEdition, patience, type Combat } from '../../../logique';
import { Texte } from '../Texte';

/* Le nom du glitch et trois jauges : la corruption qui reste, l’intégrité de Cursy,
   et le délai avant que le glitch ne morde. Puis la leçon du combat. */
export function JaugesCombat({ combat: cb, texte }: { combat: Combat; texte: string }) {
  const corruption = distanceEdition(texte, cb.def.tgt),
    delai = Math.max(0, patience(cb) - cb.frappes);
  return (
    <div className="cb-info">
      <b>{cb.def.nom}</b>
      <span>
        Corruption{' '}
        <span className="barre m">
          <i style={{ width: (100 * corruption) / Math.max(1, cb.fautes0) + '%' }}></i>
        </span>
        <span>{corruption}</span>
      </span>
      <span>
        Intégrité{' '}
        <span className="barre">
          <i style={{ width: (100 * JEU.pv) / JEU.pvMax + '%' }}></i>
        </span>
        <span>
          {JEU.pv}/{JEU.pvMax}
        </span>
      </span>
      <span>
        Délai{' '}
        <span className="barre p">
          <i style={{ width: (100 * delai) / patience(cb) + '%' }}></i>
        </span>
        <span>
          {cb.frappes} frappe{cb.frappes > 1 ? 's' : ''} sur {cb.def.par}
        </span>
      </span>
      <span className="lecon">
        <Texte t={cb.def.lecon} />
      </span>
    </div>
  );
}
