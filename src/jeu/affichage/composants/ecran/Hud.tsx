import { JEU } from '../../../logique';

/* Le HUD : niveau, intégrité (une case par point), expérience, frappes, étoiles du simulateur. */
export function Hud() {
  return (
    <span className="hud">
      <span>
        Niv. <b>{JEU.niv}</b>
      </span>
      <span aria-label={`Intégrité ${JEU.pv} sur ${JEU.pvMax}`}>
        INT
        <span className="int">
          {Array.from({ length: JEU.pvMax }, (_, i) => (
            <i key={i} className={i < JEU.pv ? '' : 'vide'}></i>
          ))}
        </span>
      </span>
      <span>
        XP <b>{JEU.xp}</b>
      </span>
      <span>
        Frappes <b>{JEU.frappes}</b>
      </span>
      {JEU.etoiles ? (
        <span>
          Sim <span className="etoile">{'★'.repeat(JEU.etoiles)}</span>
        </span>
      ) : null}
    </span>
  );
}
