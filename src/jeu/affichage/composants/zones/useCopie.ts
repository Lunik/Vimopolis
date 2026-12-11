import { useState } from 'react';

/* Copie dans le presse-papiers ; le bouton confirme, ou montre le texte à copier à la main. */
export function useCopie(libelle: string) {
  const [etiquette, setEtiquette] = useState(libelle);
  return [
    etiquette,
    (texte: string, fait: string) => {
      try {
        navigator.clipboard.writeText(texte).then(
          () => setEtiquette(fait),
          () => setEtiquette(texte)
        );
      } catch {
        setEtiquette(texte);
      }
    }
  ] as const;
}
