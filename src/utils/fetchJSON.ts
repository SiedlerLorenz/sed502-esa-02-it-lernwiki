// Übersetzt einen HTTP-Statuscode in eine verständliche Fehlermeldung
export function erstelleFehlertext(status: number): string {
  if (status === 404) {
    return 'Der gesuchte Eintrag wurde nicht gefunden (404).';
  }
  if (status === 429) {
    return 'Zu viele Anfragen in kurzer Zeit. Bitte einen Moment warten und erneut versuchen (429).';
  }
  if (status >= 500) {
    return `Der Server ist gerade nicht erreichbar. Bitte später erneut versuchen (${status}).`;
  }
  return `Die Anfrage ist fehlgeschlagen (HTTP-Status ${status}).`;
}

// Erkennt, ob eine Anfrage absichtlich über einen AbortController beendet wurde
export function istAbbruch(fehler: unknown): boolean {
  return fehler instanceof DOMException && fehler.name === 'AbortError';
}

// Lädt JSON-Daten von einer URL
// fetch() wirft bei 404 oder 500 keinen Fehler, deshalb wird antwort.ok selbst geprüft
export async function fetchJSON<T>(url: string, optionen?: RequestInit): Promise<T> {
  let antwort: Response;

  try {
    antwort = await fetch(url, optionen);
  } catch (err) {
    // Ein Abbruch ist kein Verbindungsfehler und wird unverändert weitergereicht
    if (istAbbruch(err)) {
      throw err;
    }
    // Sonst wirft fetch() nur, wenn gar keine Verbindung zustande kommt
    throw new Error('Keine Verbindung zum Server. Bitte die Internetverbindung prüfen.');
  }

  if (!antwort.ok) {
    throw new Error(erstelleFehlertext(antwort.status));
  }

  try {
    // Die Struktur der Antwort wird über den Typparameter T beschrieben
    return (await antwort.json()) as T;
  } catch (err) {
    if (istAbbruch(err)) {
      throw err;
    }
    // Ohne diese Prüfung würde der englische Fehlertext von JSON.parse angezeigt
    throw new Error('Die Antwort des Servers war unvollständig. Bitte erneut versuchen.');
  }
}
