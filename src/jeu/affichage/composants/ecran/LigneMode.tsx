import { JEU } from '../../../logique';

const NOMS_DES_MODES = {
  monde: 'NORMAL',
  dialogue: 'CANAL',
  combat: 'NORMAL · COMBAT',
  enigme: 'NORMAL · SIMULATION'
};

/* La ligne de mode, comme celle de Vim : le mode, la commande en cours de frappe, la position de Cursy. */
export function LigneMode() {
  const insertion = (JEU.combat && JEU.combat.vim.mode === 'insert') || (JEU.mode === 'monde' && !!JEU.ins);
  return (
    <div className="ligne-mode">
      <span className="m" data-m={insertion ? 'insert' : JEU.mode}>
        {insertion ? '-- INSERTION --' : NOMS_DES_MODES[JEU.mode]}
      </span>
      <span className="pend">{commandeEnCours()}</span>
      <span className="droite">
        {JEU.mode === 'monde' || JEU.mode === 'dialogue' ? `${JEU.r + 1},${JEU.c + 1}` : ''}
      </span>
    </div>
  );
}

/* Ce que le joueur est en train de taper : une commande « : », un préfixe (3, d…) ou le texte inséré. */
function commandeEnCours() {
  const deuxPoints =
    JEU.mode === 'combat' && JEU.combat!.cmd !== null
      ? ':' + JEU.combat!.cmd
      : JEU.mode === 'enigme' && JEU.enig!.cmd !== null
        ? ':' + JEU.enig!.cmd
        : '';
  if (deuxPoints) return deuxPoints;
  if (JEU.mode === 'combat') return JEU.combat!.vim.t.join('');
  if (JEU.mode === 'enigme') return JEU.enig!.pend;
  return JEU.ins ? JEU.ins.txt : JEU.pend;
}
