import { useEffect, useRef, useState } from 'react';
import { UI, FOCUS } from '../../etat/interface';
import { retourAccueil, validerCodeAccueil } from '../../etat/accueil';

/* « Continuer une partie » : on colle son code de progression ; Échap ou « Retour » ramène aux choix. */
export function SaisieCode() {
  const a = UI.accueil,
    saisie = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState('');

  useEffect(() => {
    FOCUS.saisieAccueil = () => setTimeout(() => saisie.current?.focus(), 0);
  }, []);

  return (
    <section className="ac-code" aria-labelledby="ac-code-titre">
      <h2 id="ac-code-titre">Continuer une partie</h2>
      <p>Collez le code de progression copié depuis le menu des zones (il commence par CRSR).</p>
      <form
        onSubmit={e => {
          e.preventDefault();
          if (validerCodeAccueil(code)) setCode('');
        }}
      >
        <label htmlFor="ac-saisie" className="sr">
          Code de progression
        </label>
        <input
          id="ac-saisie"
          ref={saisie}
          value={code}
          onChange={e => setCode(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          autoCapitalize="characters"
          placeholder="CRSR-…"
          onKeyDown={e => {
            if (e.key === 'Escape') {
              e.preventDefault();
              retourAccueil();
            }
          }}
        />
        <button type="submit">Valider</button>
        <button type="button" onClick={retourAccueil}>
          Retour
        </button>
      </form>
      <p className={'ac-msg' + (a.ton ? ' ' + a.ton : '')} aria-live="polite">
        {a.msg}
      </p>
    </section>
  );
}
