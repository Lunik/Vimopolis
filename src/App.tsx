import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Accueil from './pages/accueil/Accueil';

const Jeu = lazy(() => import('./jeu/affichage/composants/Jeu'));
const Personnages = lazy(() => import('./pages/personnages/Personnages'));
const Design = lazy(() => import('./pages/design/Design'));
const Concept = lazy(() => import('./pages/concept/Concept'));

/* Les adresses restent celles du site statique : /jeu/, /personnages/, /design/, /concept/. */
export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/jeu/" element={<Jeu />} />
          <Route path="/personnages/" element={<Personnages />} />
          <Route path="/design/" element={<Design />} />
          <Route path="/concept/" element={<Concept />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
