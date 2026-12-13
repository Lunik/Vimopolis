/* La mise à jour de l’application, sans avoir à recharger la page à la main (Safari sur iOS n’offre pas toujours
   de quoi le faire, et une appli rouverte depuis l’écran d’accueil n’est pas rechargée).

   Le service worker cherche une nouvelle version au lancement, chaque fois que la page redevient visible,
   et toutes les 10 minutes. Une nouvelle version s’installe en attente ; on lui passe la main (SKIP_WAITING)
   puis on recharge la page dès que c’est sans risque : tout de suite, sauf au milieu d’une zone (une partie
   en cours n’est pas sauvegardée), où elle attend que la zone soit finie et son bilan refermé. */

/* Le jeu dit ici si un rechargement lui ferait perdre quelque chose. */
export const MISE_A_JOUR = { occupe: () => false };

const VERIFIER_TOUTES_LES = 10 * 60 * 1000;
const RECHARGER_DES_QUE_POSSIBLE = 3 * 1000;

export function lancerMisesAJour() {
  if (import.meta.env.DEV || !('serviceWorker' in navigator)) return;
  const sw = navigator.serviceWorker,
    base = import.meta.env.BASE_URL;

  /* La nouvelle version a pris la main : la page tourne encore avec l’ancienne, on la recharge. */
  let recharge = false;
  sw.addEventListener('controllerchange', () => {
    if (recharge) return;
    recharge = true;
    window.location.reload();
  });

  sw.register(base + 'sw.js', { scope: base })
    .then(inscription => {
      /* Une version attend, et rien ne serait perdu : on lui passe la main. La toute première installation,
         elle, n’attend pas (aucune page n’était contrôlée) : il n’y a rien à recharger. */
      const appliquer = () => {
        if (inscription.waiting && sw.controller && !MISE_A_JOUR.occupe())
          inscription.waiting.postMessage({ type: 'SKIP_WAITING' });
      };
      const verifier = () => {
        if (navigator.onLine !== false) inscription.update().then(appliquer, () => {});
      };
      inscription.addEventListener('updatefound', () => {
        const nouveau = inscription.installing;
        nouveau?.addEventListener('statechange', () => {
          if (nouveau.state === 'installed') appliquer();
        });
      });
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') verifier();
      });
      /* Safari garde les pages en mémoire (bfcache) : y revenir ne relance rien, sauf cet évènement. */
      window.addEventListener('pageshow', e => {
        if (e.persisted) verifier();
      });
      window.addEventListener('focus', verifier);
      setInterval(verifier, VERIFIER_TOUTES_LES);
      setInterval(appliquer, RECHARGER_DES_QUE_POSSIBLE);
      appliquer();
    })
    .catch(() => {});
}
