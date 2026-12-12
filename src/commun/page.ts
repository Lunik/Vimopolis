import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/* Titre et description de la page, comme les <title> et <meta> des anciennes pages statiques.
   cle désigne les textes de la page : <cle>.titre et <cle>.description. */
export function usePage(cle: string) {
  const { t } = useTranslation();
  const titre = t(cle + '.titre'),
    description = t(cle + '.description');
  useEffect(() => {
    document.title = titre;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [titre, description]);
  /* Une nouvelle page s’ouvre en haut ; changer de langue ne fait pas remonter. */
  useEffect(() => window.scrollTo(0, 0), [cle]);
}
