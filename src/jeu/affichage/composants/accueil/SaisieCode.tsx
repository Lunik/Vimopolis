import { useEffect, useRef, useState } from 'react';
import { UI, FOCUS } from '../../etat/interface';
import { retourAccueil, validerCodeAccueil } from '../../etat/accueil';
import { useTranslation } from 'react-i18next';

/* « Continuer une partie » : on colle son code de progression ; Échap ou « Retour » ramène aux choix. */
export function SaisieCode() {
  const { t } = useTranslation();
  const a = UI.accueil,
    saisie = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState('');

  useEffect(() => {
    FOCUS.saisieAccueil = () => setTimeout(() => saisie.current?.focus(), 0);
  }, []);

  return (
    <section className="ac-code" aria-labelledby="ac-code-titre">
      <h2 id="ac-code-titre">{t('interface.accueil.saisieCode.SaisieCode.1')}</h2>
      <p>{t('interface.accueil.saisieCode.SaisieCode.2')}</p>
      <form
        onSubmit={e => {
          e.preventDefault();
          if (validerCodeAccueil(code)) setCode('');
        }}
      >
        <label htmlFor="ac-saisie" className="sr">
          {t('interface.accueil.saisieCode.SaisieCode.3')}
        </label>
        <input
          id="ac-saisie"
          ref={saisie}
          value={code}
          onChange={e => setCode(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          autoCapitalize="characters"
          placeholder={t('interface.accueil.saisieCode.SaisieCode.4')}
          onKeyDown={e => {
            if (e.key === 'Escape') {
              e.preventDefault();
              retourAccueil();
            }
          }}
        />
        <button type="submit">{t('interface.accueil.saisieCode.SaisieCode.5')}</button>
        <button type="button" onClick={retourAccueil}>
          {t('interface.accueil.saisieCode.SaisieCode.6')}
        </button>
      </form>
      <p className={'ac-msg' + (a.ton ? ' ' + a.ton : '')} aria-live="polite">
        {a.msg}
      </p>
    </section>
  );
}
