import { useEffect } from 'react';

/* Titre et description de la page, comme les <title> et <meta> des anciennes pages statiques. */
export function usePage(titre: string, description: string) {
  useEffect(() => {
    document.title = titre;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    window.scrollTo(0, 0);
  }, [titre, description]);
}
