import { JEU } from '../../../logique';
import { Texte } from '../Texte';

/* Le journal : la dernière annonce du jeu, colorée selon son ton (réussite, échec, insertion). */
export function Journal() {
  return (
    <p className={'journal' + (JEU.ton ? ' ' + JEU.ton : '')} aria-live="polite">
      <Texte t={JEU.msg} />
    </p>
  );
}
