// Serverless Function für die KI, erreichbar unter /api/ki/stream (Vercel führt Dateien in api/ auf dem Server aus).
// Sie ersetzt in der Veröffentlichung den Vite-Proxy: Der Browser kennt nur diese Adresse,
// der API-Schlüssel wird erst hier angehängt und als Umgebungsvariable in Vercel hinterlegt.

const STANDARD_MODELL = 'gemini-3.5-flash';

// Obergrenzen, damit die öffentlich erreichbare Adresse das Kontingent nicht mit riesigen Anfragen aufbraucht
const MAX_ZEICHEN = 20_000;
const MAX_ANTWORT_TOKENS = 8192;

// Nur diese Felder werden an Gemini weitergegeben
interface KiAnfrage {
  systemInstruction?: unknown;
  contents: unknown[];
  generationConfig?: Record<string, unknown>;
}

// Type Guard: prüft zur Laufzeit, ob der Browser eine brauchbare Anfrage geschickt hat
function istKiAnfrage(wert: unknown): wert is KiAnfrage {
  if (typeof wert !== 'object' || wert === null) {
    return false;
  }
  const { contents, generationConfig } = wert as Record<string, unknown>;
  return (
    Array.isArray(contents) &&
    contents.length > 0 &&
    (generationConfig === undefined ||
      (typeof generationConfig === 'object' && generationConfig !== null))
  );
}

// Liest die Anfrage; null bedeutet: kein gültiges JSON oder falsche Struktur
function leseAnfrage(text: string): KiAnfrage | null {
  try {
    const daten: unknown = JSON.parse(text);
    return istKiAnfrage(daten) ? daten : null;
  } catch {
    return null;
  }
}

// Der Funktionsname legt die HTTP-Methode fest, andere Methoden beantwortet Vercel mit 405
export async function POST(request: Request): Promise<Response> {
  const schluessel = process.env.GEMINI_API_KEY;
  if (!schluessel) {
    console.error('GEMINI_API_KEY ist in den Umgebungsvariablen nicht gesetzt.');
    return new Response(null, { status: 401 });
  }

  // Browser senden diesen Header selbst mit; Aufrufe von fremden Webseiten werden abgelehnt
  const herkunft = request.headers.get('sec-fetch-site');
  if (herkunft !== null && herkunft !== 'same-origin') {
    return new Response(null, { status: 403 });
  }

  const text = await request.text();
  if (text.length > MAX_ZEICHEN) {
    return new Response(null, { status: 413 });
  }
  const anfrage = leseAnfrage(text);
  if (anfrage === null) {
    return new Response(null, { status: 400 });
  }

  const modell = process.env.GEMINI_MODELL || STANDARD_MODELL;
  let antwort: Response;
  try {
    antwort = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${modell}:streamGenerateContent?alt=sse`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': schluessel },
        body: JSON.stringify({
          systemInstruction: anfrage.systemInstruction,
          contents: anfrage.contents,
          generationConfig: { ...anfrage.generationConfig, maxOutputTokens: MAX_ANTWORT_TOKENS },
        }),
        signal: request.signal, // bricht der Browser ab, endet auch die Anfrage an Gemini
      },
    );
  } catch (err) {
    console.error('Gemini ist nicht erreichbar:', err);
    return new Response(null, { status: 503 });
  }

  if (!antwort.ok) {
    // Den Fehlertext von Google nur ins Server-Log schreiben.
    // Der Browser erfährt neben dem Status nur, ob das Tageslimit erreicht ist (siehe utils/kiFehler.ts).
    const details = await antwort.text().catch(() => '');
    console.error(`Gemini antwortet mit ${antwort.status}:`, details);
    return new Response(details.includes('PerDay') ? 'PerDay' : null, { status: antwort.status });
  }

  // Den Stream unverändert weiterreichen, damit der Text Wort für Wort im Browser ankommt
  return new Response(antwort.body, {
    headers: { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
