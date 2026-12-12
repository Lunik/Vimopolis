/* Le menu des zones : enregistrement du résultat (records, étoiles), sélection, enchaînement vers la zone suivante. */

import { notifier } from './abonnement';
import { FOCUS, UI } from './interface';
import { rejouer } from './partie';
import { PROFIL_SAUVE, ZONES_SAUVEES, ecrireProfil, ecrireZones } from './sauvegarde';
import { rafraichir } from './touches';
import { JEU, ZONES } from '../../logique';
import { t } from '../../logique/i18n';

/* Une zone vient d’être terminée : on garde le record et l’étoile, on compte les stats, et on ouvre le bilan. */
export function enregistrerResultat() {
  const res = JEU.resultat!;
  res.enregistre = true;
  const avant: Partial<{ argent: boolean; or: boolean; record: number }> = ZONES_SAUVEES[res.zone] || {},
    rejeu = !!avant.record;
  const ici = ZONES.findIndex(z => z.id === res.zone),
    suiv = ZONES[ici + 1];
  const record = !avant.record || res.frappes < avant.record;
  ZONES_SAUVEES[res.zone] = {
    argent: true,
    or: !!avant.or || res.or,
    record: record ? res.frappes : avant.record!
  };

  ecrireZones();
  const st = PROFIL_SAUVE.stats || { terminees: 0, frappes: 0, defaites: 0 };
  PROFIL_SAUVE.stats = {
    terminees: st.terminees + 1,
    frappes: st.frappes + res.frappes,
    defaites: st.defaites + (JEU.defaites || 0)
  };

  ecrireProfil();
  UI.menu.bilan = { ...res, record, ancien: avant.record || null, orNeuf: res.or && !avant.or };
  /* Première victoire et une suite jouable : bilan seul, puis Entrée enchaîne. Rejeu ou dernière zone : sélection. */
  ouvrirMenu(true, { suite: !rejeu && suiv && suiv.jouable ? ici + 1 : null });
}

/* depart : ouvert au lancement, sans zone en cours (Échap ne ferme pas) ;
   suite : la zone à enchaîner, que le bilan propose seul. */
export function ouvrirMenu(ouvert: boolean, { depart = false, suite = null as number | null } = {}) {
  const m = UI.menu;
  m.ouvert = ouvert;
  m.sauve = false;
  m.depart = ouvert && depart;
  m.suite = ouvert ? suite : null;
  UI.accueil.vue = null;
  if (!ouvert) m.bilan = null;
  else {
    /* Après une zone terminée, le menu propose la suivante ; sinon, la zone en cours. */
    const ici = ZONES.findIndex(z => z.id === (m.bilan ? m.bilan.zone : JEU.zone)),
      suiv = ZONES[ici + 1];
    m.i = m.bilan && suiv && suiv.jouable ? ici + 1 : Math.max(0, ici);
    /* Au lancement : la première zone jouable pas encore terminée. */
    if (depart) {
      const libre = ZONES.findIndex(z => z.jouable && !ZONES_SAUVEES[z.id]);
      if (libre >= 0) m.i = libre;
    }
  }

  rafraichir();
  FOCUS.ecran();
}

/* Montre le sous-menu Sauvegarde à la place de la liste, ou revient à la liste. */
export function basculerSauve(oui: boolean) {
  UI.menu.sauve = oui;
  if (oui) UI.menu.suite = null;
  rafraichir();
  if (oui) FOCUS.exporter();
  else FOCUS.ecran();
}

/* La ligne d’aide en haut du menu. */
export const aideMenu = () =>
  UI.menu.sauve
    ? t('interface.etat.menuZones.aideMenu.1')
    : UI.menu.suite !== null
      ? t('interface.etat.menuZones.aideMenu.2')
      : t('interface.etat.menuZones.aideMenu.3') +
        (UI.menu.depart ? '' : t('interface.etat.menuZones.aideMenu.4'));

/* Les touches dans le menu : {j} {k} choisir, Entrée jouer, Échap fermer ou revenir. */
export function toucheMenu(k: string) {
  const m = UI.menu;
  if (m.sauve) {
    if (k === '<Esc>' || k === 'q') basculerSauve(false);
    return;
  }

  if (m.suite !== null) {
    if (k === '<CR>' || k === 'l' || k === ' ') return jouerZone(m.suite);
    if (k === '<Esc>' || k === 'q') {
      m.suite = null;
      m.i = Math.min(m.i, ZONES.length - 1);
    }

    return;
  }

  if (k === 'j' || k === 'k') {
    const n = ZONES.length;
    m.i = (m.i + (k === 'j' ? 1 : n - 1)) % n;
    return;
  }

  if (k === '<CR>' || k === 'l' || k === ' ') {
    if (ZONES[m.i].jouable) jouerZone(m.i);
    return;
  }

  if ((k === '<Esc>' || k === 'q') && !m.depart) ouvrirMenu(false);
}

export function jouerZone(i: number) {
  Object.assign(UI.menu, { ouvert: false, sauve: false, bilan: null, depart: false, suite: null });
  rejouer(ZONES[i].id);
}

/* La souris choisit une zone, sans la lancer. */
export function pointerZone(i: number) {
  UI.menu.i = i;
  notifier();
}
