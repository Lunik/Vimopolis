import { useEffect, useRef, useState } from 'react';
import { codeEcrire } from '../../../logique';
import { UI, FOCUS } from '../../etat/interface';
import { notifier } from '../../etat/abonnement';
import { messageSauvegarde, restaurerDepuisMenu } from '../../etat/partie';
import { profilCourant } from '../../etat/sauvegarde';
import { useCopie } from './useCopie';
import { useTranslation } from 'react-i18next';

/* Le sous-menu Sauvegarde : copier son code de progression, ou en coller un pour restaurer. */
export function PanneauSauvegarde() {
  const { t } = useTranslation();
  const exporter = useRef<HTMLButtonElement>(null);
  const [saisie, setSaisie] = useState('');
  const [etiquetteCode, copierCode] = useCopie(t('interface.zones.panneauSauvegarde.PanneauSauvegarde.1'));

  useEffect(() => {
    FOCUS.exporter = () => setTimeout(() => exporter.current?.focus({ preventScroll: true }), 0);
  }, []);

  const exporterLeCode = () => {
    const code = codeEcrire(profilCourant());
    UI.sauve.code = code;
    copierCode(code, t('interface.zones.panneauSauvegarde.exporterLeCode.1'));
    messageSauvegarde(t('interface.zones.panneauSauvegarde.exporterLeCode.2'));
  };

  return (
    <section className="zn-sauve" aria-labelledby="zn-sauve-titre">
      <h3 id="zn-sauve-titre">{t('interface.zones.panneauSauvegarde.PanneauSauvegarde.2')}</h3>
      <p>{t('interface.zones.panneauSauvegarde.PanneauSauvegarde.3')}</p>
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
          {t('interface.zones.panneauSauvegarde.PanneauSauvegarde.4')}
        </label>
        <input
          id="zn-saisie"
          value={saisie}
          onChange={e => setSaisie(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          autoCapitalize="characters"
          placeholder={t('interface.zones.panneauSauvegarde.PanneauSauvegarde.5')}
        />
        <button type="submit">{t('interface.zones.panneauSauvegarde.PanneauSauvegarde.6')}</button>
      </form>
      <p className={'zn-sauve-msg ' + UI.sauve.ton} aria-live="polite">
        {UI.sauve.msg}
      </p>
    </section>
  );
}
