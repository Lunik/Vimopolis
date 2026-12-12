import { useState } from 'react';
import { JEU } from '../../../logique';
import { PERSOS } from '../../../assets/personnages';
import { enHologramme, qui, humeur } from '../../../assets/personnages/qui-parle';
import { UI } from '../../etat/interface';
import { useJeu } from '../../etat/abonnement';
import { caracteresVisibles, repliqueCourante } from '../../etat/dialogue';
import { useImage } from '../../rendu/boucle';
import { Perso } from '../../personnages/Perso';
import { Texte } from '../Texte';
import { Trans } from 'react-i18next';

/* La boîte de dialogue : le portrait de qui parle (en hologramme pour une transmission),
   son nom à sa couleur, et le texte en machine à écrire. */
export function Dialogue() {
  useJeu();
  const visible = JEU.mode === 'dialogue' && !UI.menu.ouvert && !UI.accueil.vue && !!JEU.dlg;
  const [now, setNow] = useState(0);
  useImage(setNow, 2, visible);
  if (!visible) return <div className="dlg" id="dlg" hidden></div>;

  const { nom, qui: locuteur } = JEU.dlg!,
    id = qui(locuteur),
    holo = enHologramme(locuteur),
    couleur = id ? PERSOS[id].c : undefined,
    replique = repliqueCourante();

  return (
    <div
      className={'dlg' + (id ? ' avec-portrait' : '') + (id && holo ? ' holo' : '')}
      id="dlg"
      style={{ borderColor: couleur }}
    >
      {id && (
        <Perso
          className="dlg-portrait"
          id={id}
          t={now}
          expr={humeur(id, replique)}
          holo={holo}
          qui={locuteur}
          seule
        />
      )}
      <b style={{ color: couleur }}>{nom}</b>
      <p>
        <Texte t={replique} n={caracteresVisibles(now || performance.now())} />
      </p>
      <span className="suite">
        <Trans i18nKey="interface.scene.dialogue.Dialogue.1" components={{ kbd: <kbd /> }} />
      </span>
    </div>
  );
}
