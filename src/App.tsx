import { lazy, Suspense } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import FehlerGrenze from './komponenten/FehlerGrenze.tsx';
import Ladeanimation from './komponenten/Ladeanimation.tsx';
import Navigation from './komponenten/Navigation.tsx';
import Seitenwechsel from './komponenten/Seitenwechsel.tsx';
import Startseite from './seiten/Startseite.tsx';

// Code Splitting: Diese Seiten werden erst geladen, wenn sie zum ersten Mal geöffnet werden.
// Die Startseite bleibt im Hauptpaket, weil sie meistens zuerst angezeigt wird.
const ArtikelDetail = lazy(() => import('./seiten/ArtikelDetail.tsx'));
const NichtGefunden = lazy(() => import('./seiten/NichtGefunden.tsx'));
const Quiz = lazy(() => import('./seiten/Quiz.tsx'));
const Recherche = lazy(() => import('./seiten/Recherche.tsx'));

// Wurzelkomponente: gemeinsames Seitenlayout und Zuordnung von URL zu Seite
function App(): React.JSX.Element {
  const { pathname } = useLocation();

  return (
    <>
      <Seitenwechsel />
      <a className="skip-link" href="#inhalt">
        Zum Hauptinhalt springen
      </a>

      <header className="kopfbereich">
        <p className="seitenname">
          <Link to="/">IT-Lernwiki</Link>
        </p>
        <Navigation />
      </header>

      {/* tabIndex -1: per Skip-Link und Seitenwechsel fokussierbar, aber kein eigener Tab-Schritt */}
      <main id="inhalt" tabIndex={-1}>
        {/* key: Nach einem Fehler startet die nächste Seite wieder ohne Fehlermeldung */}
        <FehlerGrenze key={pathname}>
          {/* Suspense zeigt die Ladeanimation, bis der Code der Seite angekommen ist */}
          <Suspense fallback={<Ladeanimation text="Seite wird geladen …" />}>
            <Routes>
              <Route path="/" element={<Startseite />} />
              {/* :id ist ein Platzhalter, z. B. /artikel/3 */}
              <Route path="/artikel/:id" element={<ArtikelDetail />} />
              <Route path="/recherche" element={<Recherche />} />
              <Route path="/quiz" element={<Quiz />} />
              {/* Alle übrigen URLs: eigene 404-Seite */}
              <Route path="*" element={<NichtGefunden />} />
            </Routes>
          </Suspense>
        </FehlerGrenze>
      </main>

      <footer className="fussbereich">
        <p>
          Einsendeaufgabe 3 · Front-End Development (SED502) · Lorenz Siedler und Phillip Münsch
        </p>
      </footer>
    </>
  );
}

export default App;
