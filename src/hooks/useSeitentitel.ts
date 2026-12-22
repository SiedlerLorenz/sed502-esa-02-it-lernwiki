import { useEffect } from 'react';

const APP_NAME = 'IT-Lernwiki';

// Setzt den Titel des Browser-Tabs passend zur Seite, z. B. "Quiz – IT-Lernwiki".
// Screenreader lesen ihn beim Seitenwechsel vor, außerdem hilft er bei Verlauf und Lesezeichen.
function useSeitentitel(titel: string): void {
  useEffect(() => {
    document.title = titel === APP_NAME ? APP_NAME : `${titel} – ${APP_NAME}`;
  }, [titel]);
}

export default useSeitentitel;
