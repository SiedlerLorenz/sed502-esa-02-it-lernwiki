import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Bildet nach, was der Browser bei einem normalen Seitenwechsel macht:
// an den Seitenanfang scrollen und den Fokus auf den neuen Inhalt setzen.
// Ohne den Fokuswechsel bliebe er auf einem Link, den es auf der neuen Seite evtl. nicht mehr gibt.
function Seitenwechsel(): null {
  const { pathname } = useLocation();
  // Beim ersten Laden soll der Fokus am Seitenanfang bleiben, damit der Skip-Link erreichbar ist
  const letzterPfadRef = useRef<string>(pathname);

  useEffect(() => {
    if (letzterPfadRef.current === pathname) {
      return;
    }
    letzterPfadRef.current = pathname;
    window.scrollTo(0, 0);
    document.getElementById('inhalt')?.focus({ preventScroll: true });
  }, [pathname]);

  // Die Komponente zeigt selbst nichts an
  return null;
}

export default Seitenwechsel;
