/* Une scène complète, dans la surface 100 × 100 : ombre au sol, clignement des yeux, léger flottement,
   puis le dessin. phase décale le flottement et le clignement (le sprite de carte prend sa colonne). */
import { RM } from '../../../commun/mouvement';
import { PERSOS } from './index';
import { OptionsDessin, brancher, clignote, ctx, ellipse, opts } from './pinceau';
import { TOKENS, alpha } from '../../../design/tokens';

export interface OptionsScene extends OptionsDessin {
  expr?: string;
  nom?: string;
  phase?: number;
  decalCligne?: number;
  k?: number;
  fixe?: boolean;
  sansCligne?: boolean;
  ombre?: boolean;
}
export function scene(contexte: any, id: string, o: OptionsScene) {
  brancher(contexte, o, o.k ?? 1);
  const phase = o.phase ?? id.length;
  if (o.ombre !== false && !o.sil && !['glitchs', 'neko', 'puntatore', 'systeme'].includes(id)) {
    ctx.fillStyle = alpha(TOKENS.nuit.noir, 0.45);
    ellipse(50, 95, 27, 4);
    ctx.fill();
  }

  opts.cligne =
    !o.sansCligne &&
    !['cursy', 'systeme'].includes(id) &&
    clignote(4200, id.length * 700 + (o.decalCligne ?? 0));
  ctx.save();
  ctx.translate(0, RM || o.fixe ? 0 : Math.sin(o.t / 320 + phase) * 1.4);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  PERSOS[id].dessin(o.expr || PERSOS[id].expr);
  ctx.restore();
}
