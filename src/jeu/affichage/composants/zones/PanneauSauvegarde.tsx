import { useEffect, useRef, useState } from 'react';
import { codeEcrire } from '../../../logique';
import { UI, FOCUS } from '../../etat/interface';
import { notifier } from '../../etat/abonnement';
import { messageSauvegarde, restaurerDepuisMenu } from '../../etat/partie';
import { profilCourant } from '../../etat/sauvegarde';
import { useCopie } from './useCopie';

/* Le sous-menu Sauvegarde : copier son code de progression, ou en coller un pour restaurer. */
export function PanneauSauvegarde() {
  const exporter = useRef<HTMLButtonElement>(null);
  const [saisie, setSaisie] = useState('');
  const [etiquetteCode, copierCode] = useCopie('Copier mon code');

  useEffect(() => {
    FOCUS.exporter = () => setTimeout(() => exporter.current?.focus({ preventScroll: true }), 0);
  }, []);

  const exporterLeCode = () => {
    const code = codeEcrire(profilCourant());
    UI.sauve.code = code;
    copierCode(code, 'Code copié !');
    messageSauvegarde(
      'Gardez ce code en lieu sûr : il restaure vos records, vos étoiles et vos stats sur n’importe quel navigateur.'
    );
  };

  return (
    <section className="zn-sauve" aria-labelledby="zn-sauve-titre">
      <h3 id="zn-sauve-titre">Sauvegarde</h3>
      <p>
        Votre progression reste dans ce navigateur. Pour la retrouver ailleurs, copiez votre code de
        progression, puis collez-le ici sur l’autre appareil.
      </p>
      <div className="zn-sauve-ligne">
        <button type="button" ref={exporter} onClick={exporterLeCode}>
          {etiquetteCode}
        </button>
        <code hidden={!UI.sauve.code}>{UI.sauve.code}</code>
      </div>
      <form
        className="zn-sauve-ligne"
        onSubmit={e => {
          e.preventDefault();
          if (restaurerDepuisMenu(saisie)) {
            setSaisie('');
            notifier();
          }
        }}
      >
        <label htmlFor="zn-saisie" className="sr">
          Code de progression
        </label>
        <input
          id="zn-saisie"
          value={saisie}
          onChange={e => setSaisie(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          autoCapitalize="characters"
          placeholder="CRSR-…"
        />
        <button type="submit">Restaurer</button>
      </form>
      <p className={'zn-sauve-msg ' + UI.sauve.ton} aria-live="polite">
        {UI.sauve.msg}
      </p>
    </section>
  );
}
