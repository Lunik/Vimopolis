import { useId, type CSSProperties, type JSX } from 'react';
import { SvgCtx } from '../svg/SvgCtx';
import { rendreNoeuds } from '../svg/noeuds';
import { PERSOS } from '../../assets/personnages';
import { scene, type OptionsScene } from '../../assets/personnages/scene';
import { RM } from '../../../commun/mouvement';
import { TOKENS, alpha } from '../../../design/tokens';

export interface PropsPerso extends Omit<OptionsScene, 't'> {
  id: string;
  t: number;
  /* En transmission : même dessin, projeté (teinte, balayage, scintillement, faisceau et socle). */
  holo?: boolean;
  /* Fond de case de carte, pour montrer le sprite à sa taille réelle. */
  tuile?: boolean;
  className?: string;
  style?: CSSProperties;
  titre?: string;
}

/* Un personnage de Vimopolis en SVG, dans une surface de 100 × 100. */
export function Perso({ id, t, holo, tuile, className, style, titre, ...opts }: PropsPerso) {
  const prefixe = useId().replace(/:/g, '') + '-';
  const h = !!holo && id !== 'neko' && !opts.mini && !opts.sil;
  const ctx = new SvgCtx(prefixe, undefined, [-40, -40, 180, 180]);
  /* Projeté, le personnage n’a pas d’ombre au sol : le socle du projecteur la remplace. */
  scene(ctx, id, { ...opts, t, ombre: h ? false : opts.ombre });
  const corps = rendreNoeuds(ctx.sortie);
  const aria = titre ? { role: 'img', 'aria-label': titre } : { 'aria-hidden': true };
  const fond = tuile ? (
    <>
      <rect width="100" height="100" fill={TOKENS.perso.portrait} />
      <rect
        x=".75"
        y=".75"
        width="98.5"
        height="98.5"
        fill="none"
        stroke={alpha(TOKENS.neon.cyan, 0.12)}
        strokeWidth="1.5"
      />
    </>
  ) : null;
  if (!h)
    return (
      <svg viewBox="0 0 100 100" className={className} style={style} {...aria}>
        <defs>{rendreNoeuds(ctx.defs, 'd')}</defs>
        {fond}
        {corps}
      </svg>
    );

  /* Hologramme : le dessin sert de masque à la teinte, aux lignes de balayage et à la bande lumineuse ;
     de temps en temps, une tranche saute de côté, comme un signal perturbé. */
  const c = PERSOS[id].c,
    tic = Math.floor(t / 110) + id.length * 3,
    saute = !RM && (tic % 11 === 0 || tic % 17 === 0);
  const opacite = RM ? 0.8 : 0.7 + 0.08 * Math.sin(t / 70) + (tic % 23 === 0 ? -0.25 : 0);
  const lignes: JSX.Element[] = [];
  for (let y = 0; y < 100; y += 2.6)
    lignes.push(<rect key={y} x="0" y={y} width="100" height="1" fill={alpha(TOKENS.nuit.profonde, 0.5)} />);
  const projete = (
    <>
      <use href={`#${prefixe}corps`} />
      <g mask={`url(#${prefixe}masque)`}>
        <rect width="100" height="100" fill={alpha(c, 0.4)} />
        {lignes}
        {!RM && (
          <rect
            x="0"
            y={((t / 16) % 130) - 15}
            width="100"
            height="5"
            fill={alpha(TOKENS.neon.glace, 0.22)}
          />
        )}
      </g>
    </>
  );
  const b1 = 25 + (tic % 5) * 8,
    b2 = b1 + 12,
    dx = tic % 2 ? 4 : -4;
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} {...aria}>
      <defs>
        {rendreNoeuds(ctx.defs, 'd')}
        <g id={`${prefixe}corps`}>{corps}</g>
        <mask
          id={`${prefixe}masque`}
          maskUnits="userSpaceOnUse"
          x="-50"
          y="-50"
          width="200"
          height="200"
          style={{ maskType: 'alpha' }}
        >
          <use href={`#${prefixe}corps`} />
        </mask>
        <clipPath id={`${prefixe}h`}>
          <rect x="-50" y="-50" width="200" height={b1 + 50} />
        </clipPath>
        <clipPath id={`${prefixe}m`}>
          <rect x="-50" y={b1} width="200" height={b2 - b1} />
        </clipPath>
        <clipPath id={`${prefixe}b`}>
          <rect x="-50" y={b2} width="200" height={150 - b2} />
        </clipPath>
      </defs>
      {fond}
      <path d="M40 97L60 97L90 6L10 6Z" fill={alpha(c, 0.1)} />
      <ellipse cx="50" cy="97" rx="13" ry="2.4" fill={TOKENS.perso.corps} stroke={c} strokeWidth="1.2" />
      <ellipse cx="50" cy="96.6" rx="7" ry="1.2" fill={alpha(c, 0.5)} />
      <g opacity={opacite}>
        {!saute ? (
          projete
        ) : (
          <>
            <g clipPath={`url(#${prefixe}h)`}>{projete}</g>
            <g clipPath={`url(#${prefixe}m)`}>
              <g transform={`translate(${dx} 0)`}>{projete}</g>
            </g>
            <g clipPath={`url(#${prefixe}b)`}>{projete}</g>
          </>
        )}
      </g>
    </svg>
  );
}
