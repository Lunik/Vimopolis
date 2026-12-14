import { JEU } from '../../../logique';
import { useTranslation } from 'react-i18next';

/* La ligne de mode, comme celle de Vim : le mode, la commande en cours de frappe, la position de Cursy. */
export function LigneMode() {
  const { t } = useTranslation();
  const insertion = (JEU.combat && JEU.combat.vim.mode === 'insert') || (JEU.mode === 'monde' && !!JEU.ins);
  const visuel =
    JEU.mode === 'combat' ? JEU.combat!.vim.visuel : JEU.mode === 'monde' && JEU.vis ? JEU.vis.genre : null;
  return (
    <div className="ligne-mode">
      <span className="m" data-m={insertion ? 'insert' : visuel ? 'visuel' : JEU.mode}>
        {insertion
          ? t('interface.ecran.ligneMode.LigneMode.1')
          : visuel
            ? t('interface.ecran.ligneMode.visuel.' + visuel)
            : t('interface.ecran.ligneMode.modes.' + JEU.mode)}
      </span>
      <span className="pend">{commandeEnCours()}</span>
      <span className="droite">
        {JEU.mode === 'monde' || JEU.mode === 'dialogue' ? `${JEU.r + 1},${JEU.c + 1}` : ''}
      </span>
    </div>
  );
}

/* Ce que le joueur est en train de taper : une commande « : », un préfixe (3, d…), un opérateur qui attend
   son mouvement, ou le texte inséré. */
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
  if (JEU.ins) return JEU.ins.txt;
  return (JEU.op ? JEU.op.n + JEU.op.k : '') + JEU.pend;
}
