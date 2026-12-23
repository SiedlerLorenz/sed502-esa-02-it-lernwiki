import { erstelleFehlertext } from './fetchJSON.ts';

// Übersetzt den HTTP-Status einer KI-Anfrage in eine verständliche Fehlermeldung.
// details: Text der Fehlerantwort von Gemini (z. B. mit der Art des überschrittenen Kontingents)
export function erstelleKiFehlertext(status: number, details = ''): string {
  if (status === 400 || status === 401 || status === 403) {
    // Ursache ist meist der GEMINI_API_KEY (siehe README); für Besucherinnen und Besucher ist das nicht relevant
    return `Die KI-Funktionen stehen gerade nicht zur Verfügung. Wiki und Recherche funktionieren weiterhin (${status}).`;
  }
  if (status === 404) {
    // Das in GEMINI_MODELL eingetragene Modell gibt es nicht (siehe README)
    return 'Die KI-Funktionen stehen gerade nicht zur Verfügung. Wiki und Recherche funktionieren weiterhin (404).';
  }
  if (status === 413) {
    return 'Die Anfrage an die KI ist zu lang. Bitte die Frage kürzen und erneut versuchen (413).';
  }
  if (status === 429) {
    // Gemini nennt das überschrittene Kontingent, z. B. "GenerateRequestsPerDayPerProjectPerModel-FreeTier"
    if (details.includes('PerDay')) {
      return 'Das Tageskontingent der KI ist aufgebraucht. Bitte morgen wieder versuchen; Wiki und Recherche funktionieren weiterhin (429).';
    }
    return 'Zu viele KI-Anfragen in kurzer Zeit. Bitte etwa eine Minute warten und erneut versuchen (429).';
  }
  if (status === 500 || status === 503 || status === 504) {
    return `Der KI-Dienst ist gerade überlastet. Bitte in ein paar Sekunden erneut versuchen (${status}).`;
  }
  // Alle übrigen Fälle wie bei normalen API-Anfragen behandeln
  return erstelleFehlertext(status);
}

// Liefert einen Hinweis, wenn die KI ihre Antwort nicht regulär beendet hat
export function beschreibeAbbruchgrund(grund: string | null): string | null {
  if (grund === 'MAX_TOKENS') {
    return 'Die Antwort wurde wegen der Längenbegrenzung gekürzt.';
  }
  if (grund === 'SAFETY' || grund === 'PROHIBITED_CONTENT') {
    return 'Die KI hat die Antwort aus Sicherheitsgründen abgebrochen.';
  }
  return null; // "STOP" oder kein Grund: Antwort ist vollständig
}
