# IT-Lernwiki

Einsendeaufgabe 3 (Abschlussprojekt) - Front-End Development (SED502), Gruppenarbeit.
Gruppe: **Lorenz Siedler** und **Phillip Münsch**

**Live-Version:** TODO: Live-URL nach dem Deployment eintragen

## Projektbeschreibung

Das IT-Lernwiki ist ein Nachschlagewerk für IT-Einsteigerinnen und -Einsteiger, zum Beispiel
Studierende in den ersten Semestern oder Hobby-Programmierer. Es erklärt Grundbegriffe aus Programmiersprachen, Linux, Git, Netzwerk, Webentwicklung, React und künstlicher Intelligenz in kurzen Artikeln mit Codebeispielen.

Aus dem statischen IT-Wiki der ESA 1 wurde eine React-Anwendung, die das eigene Wiki mit 
Wikipedia und einer KI verbindet: Zu jedem Artikel werden passende Wikipedia-Informationen geladen,
ein KI-Tutor erklärt den Stoff auf verschiedenen Niveaus und ein KI-Quiz prüft das Gelernte.
Für ESA 3 kamen Responsive Design ab 320px, Barrierefreiheit, Code Splitting und die Veröffentlichung dazu.

### Screenshots

| Desktop | Mobil: Startseite | Mobil: Artikel |
|---|---|---|
| <img src="docs/screenshots/startseite-desktop.png" alt="Startseite am Desktop: links die Kategorien, rechts die Artikelliste" width="480"> | <img src="docs/screenshots/startseite-mobil.png" alt="Startseite am Handy: Suche, darunter die Kategorien als Filterknöpfe" width="200"> | <img src="docs/screenshots/artikel-mobil.png" alt="Artikel TypeScript am Handy mit Codebeispiel" width="200"> |

### Funktionen

| Seite | Adresse | Funktion |
|---|---|---|
| Startseite | `/` | 49 Artikel, alphabetisch sortiert, Live-Suche über Titel, Kategorie und Stichwörter, Filter nach Kategorie |
| Artikel | `/artikel/:id` | Artikel mit Codebeispiel, Zusammenfassung aus der Wikipedia, KI-Tutor, Link zum Quiz |
| Recherche | `/recherche?q=…` | Volltextsuche in der deutschen Wikipedia mit Validierung, Zusammenfassung zu einem ausgewählten Treffer |
| Quiz | `/quiz?artikel=…` | KI erstellt fünf Fragen mit je fünf Antworten (eine bis fünf richtig), Auswertung mit Teilpunkten, KI-Erklärung zu falschen Antworten |
| Nicht gefunden | jede andere Adresse | 404-Seite mit Link zur Startseite |

**KI-Tutor (Artikelseite):** erklärt den Artikel auf vier Niveaus (Einsteiger, Fortgeschritten,
Praxisbeispiel, Prüfungsvorbereitung) oder beantwortet eine eigene Frage. Grundlage sind der
Wiki-Artikel und die Wikipedia-Einleitung. Die Antwort wird gestreamt und kann abgebrochen und
kopiert werden.

**Quiz-Bewertung:** Pro Frage gibt es höchstens einen Punkt. Jede angekreuzte richtige Antwort
zählt 1 / (Anzahl richtiger Antworten), jede angekreuzte falsche Antwort zieht
1 / (Anzahl falscher Antworten) ab; eine Frage ergibt nie weniger als 0 Punkte.

## Verwendete Technologien

| Bereich | Technologie |
|---|---|
| Oberfläche | React 19 mit funktionalen Komponenten und Hooks |
| Sprache | TypeScript 7 im strict-Modus |
| Build und Entwicklungsserver | Vite 8 |
| Navigation | React Router 7 (`BrowserRouter`, `Routes`, `NavLink`, `useParams`, `useSearchParams`) |
| Linter | oxlint |
| Styling | eigenes CSS mit Variablen, responsiv, ohne Framework |

### Verwendete APIs

| API | Zweck | Schlüssel |
|---|---|---|
| [Wikipedia REST-API (de)](https://de.wikipedia.org/api/rest_v1/) `page/summary/{titel}` | Zusammenfassung, Bild und Link zu einem Artikel | nicht nötig |
| [Wikipedia Suche (de)](https://de.wikipedia.org/w/rest.php/v1/search/page) `search/page?q=…` | Volltextsuche auf der Recherche-Seite | nicht nötig |
| [Google Gemini API](https://ai.google.dev/) `streamGenerateContent` | KI-Tutor, Quizfragen, Erklärungen, Antworten gestreamt (Server-Sent Events) | kostenloser API-Schlüssel |

Alle drei Zustände eines API-Aufrufs (laden, Erfolg, Fehler) werden angezeigt; Fehler erscheinen als
verständliche Meldung mit „Erneut versuchen“. Anfragen an die Wikipedia geben sich mit dem Header
`Api-User-Agent` als IT-Lernwiki zu erkennen, wie es die API-Regeln von Wikimedia vorsehen.

**Streaming:** Die Antworten des KI-Tutors und die Erklärungen im Quiz erscheinen Wort für Wort,
sobald sie eintreffen, und lassen sich abbrechen. Die Quizfragen selbst liefert die KI als JSON; sie
werden erst angezeigt, wenn sie vollständig und geprüft sind, da unvollständiges JSON nicht lesbar
ist. Bis dahin erscheint eine Ladeanzeige.

## Responsive Design und Barrierefreiheit

| Bereich | Umsetzung |
|---|---|
| Layout | einspaltig ab 320px ohne horizontales Scrollen, ab 48rem (768px) zweispaltige Startseite |
| Trefferflächen | Navigation, Knöpfe und Auswahlfelder mindestens 44px hoch, Checkboxen 24px (WCAG 2.2, 2.5.8) |
| Tastatur | alles per Tab erreichbar, Skip-Link, Fokus-Rahmen mit mindestens 3:1 Kontrast, Codebeispiele mit Pfeiltasten scrollbar |
| Fokusführung | nach einem Seitenwechsel auf dem neuen Inhalt, im Quiz auf Fragen bzw. Ergebnis, bei ungültiger Eingabe im betroffenen Feld |
| Screenreader | semantisches HTML, eigener Seitentitel pro Seite, `role="status"` und `role="alert"` für Meldungen, Alternativtexte |
| Farben | Textkontrast nach WCAG 2.2 AA, Zustände nie nur über Farbe erkennbar |
| Bewegung | keine Animationen bei `prefers-reduced-motion` |

Geprüft mit axe-core (Regeln WCAG 2.0 bis 2.2 AA) auf allen fünf Seiten bei 320, 768 und 1280px: keine
Verstöße. Automatische Prüfungen finden nicht alle Probleme, deshalb wurden zusätzlich die Abläufe
mit der Tastatur getestet.

### Lighthouse

TODO: Screenshot der Lighthouse-Werte (Performance und Accessibility) der Live-URL einfügen

## Codequalität

- **Code Splitting:** Artikel, Recherche, Quiz und 404-Seite werden mit `React.lazy()` erst beim Öffnen
  geladen. Schlägt das fehl, zeigt `FehlerGrenze` eine Meldung statt einer leeren Seite.
- **Custom Hooks in mehreren Komponenten:** `useKI` (KI-Tutor, Quiz), `useWikipedia` (Artikel, Recherche),
  `useSeitentitel` (alle Seiten).
- **Anfragen abbrechen:** `useFetch` beendet laufende Anfragen beim Seitenwechsel oder bei einer neuen Suche
  mit einem `AbortController`.
- **Fehlermeldungen:** Statuscodes und technische Fehler werden in `utils/fetchJSON.ts` und
  `utils/kiFehler.ts` in verständliche Sätze übersetzt.

## Installation und Start

Voraussetzung: [Node.js](https://nodejs.org/) (LTS, getestet mit 26.15).

```bash
git clone https://github.com/SiedlerLorenz/sed502-esa-02-it-lernwiki.git
cd sed502-esa-02-it-lernwiki
npm install
```

### API-Schlüssel für Gemini einrichten

1. Kostenlosen Schlüssel erstellen: <https://aistudio.google.com/apikey>.
2. Die Datei `.env.example` nach `.env` kopieren und den Schlüssel eintragen:

```bash
GEMINI_API_KEY=dein-schlüssel
# optional, Standard ist gemini-3.5-flash
GEMINI_MODELL=gemini-3.5-flash-lite
```

Die Datei `.env` ist in `.gitignore` eingetragen und gelangt nicht ins Repository. Der Schlüssel hat
bewusst **kein** `VITE_`-Präfix: Der Browser schickt KI-Anfragen an `/api/ki`, und erst der
Vite-Server (Proxy in `vite.config.ts`) hängt den Schlüssel an und leitet an Gemini weiter. So
erscheint der Schlüssel nie im JavaScript-Code, den der Browser lädt.

Hinweis: Der kostenlose Tarif erlaubt pro Modell nur eine begrenzte Zahl an Anfragen pro Tag (bei
`gemini-3.5-flash` 20). Ist das Kontingent aufgebraucht, zeigt die App das an; über `GEMINI_MODELL`
lässt sich ein anderes Modell mit eigenem Kontingent wählen, zum Beispiel `gemini-3.5-flash-lite`.

### Befehle

```bash
npm run dev      # Entwicklungsserver auf http://localhost:5173
npm run build    # Typprüfung (tsc) und Produktions-Build nach dist/
npm run preview  # gebauten Stand lokal ansehen (Proxy für die KI ist aktiv)
npm run lint     # Code mit oxlint prüfen
```

In VS Code startet F5 den Entwicklungsserver und öffnet die App in Edge mit Debugger. Die empfohlenen
Erweiterungen und Einstellungen liegen in `.vscode/`.

## Deployment auf Vercel

Der Vite-Proxy `/api/ki` läuft nur lokal mit `npm run dev` und `npm run preview`. Online übernimmt die
Serverless Function `api/ki/stream.ts` diese Aufgabe unter derselben Adresse: Sie hängt den
API-Schlüssel an, begrenzt die Länge von Anfrage und Antwort und reicht den Stream von Gemini weiter.

1. Das Repository in Vercel importieren (**Add New > Project**), das Framework Vite wird erkannt.
2. Unter **Environment Variables** `GEMINI_API_KEY` und optional `GEMINI_MODELL` eintragen.
3. **Deploy** auswählen. Danach wird jeder Push auf `main` automatisch veröffentlicht.

`vercel.json` liefert für alle Adressen außer `/api/` und `/assets/` die `index.html` aus. Dadurch
funktionieren Links wie `/artikel/3` auch beim direkten Aufruf und beim Neuladen (SPA-Routing).

| Meldung in der App | Ursache |
|---|---|
| „KI-Funktionen stehen gerade nicht zur Verfügung“ (400, 401, 403) | `GEMINI_API_KEY` fehlt oder ist ungültig; nach dem Eintragen ist ein neues Deployment nötig |
| „KI-Funktionen stehen gerade nicht zur Verfügung“ (404) | das Modell in `GEMINI_MODELL` gibt es nicht |
| „Tageskontingent der KI ist aufgebraucht“ (429) | Tageslimit des kostenlosen Tarifs, eventuell anderes Modell wählen |

Der ausführliche Fehlertext von Google steht nur im Log der Function in Vercel.

## Projektstruktur

```text
src/
  komponenten/   wiederverwendbare Bausteine (ArtikelKarte, KiAntwort, KiTutor, QuizFrageKarte, …)
  seiten/        eine Komponente pro Route (Startseite, ArtikelDetail, Recherche, Quiz, NichtGefunden)
  hooks/         Custom Hooks: useFetch, useWikipedia, useKI, useSeitentitel
  typen/         Interfaces und Union Types (artikel, wikipedia, ki, quiz, tutor)
  daten/         die Wiki-Artikel
  utils/         Logik ohne Oberfläche: Suche, Validierung, fetchJSON, Wikipedia-Adressen, KI-Stream, Prompts, Quiz-Bewertung
  App.tsx        Seitenlayout und Routen
  main.tsx       Einstiegspunkt mit BrowserRouter
docs/screenshots/ Bilder für diese README
api/ki/stream.ts Serverless Function: KI-Anfragen in der veröffentlichten Version
vercel.json      SPA-Routing und Einstellungen für Vercel
vite.config.ts   Proxy /api/ki zur Gemini-API (nur lokal)
```

## Aufgabenverteilung

### ESA 3

Das Abschlussprojekt haben wir gemeinsam an einem Rechner umgesetzt, direkt auf `main` und mit eigenen Commits
für jeden Schritt.

| Schritt | Inhalt | Datum |
|---|---|---|
| 1 | Code Splitting mit `React.lazy()`, `FehlerGrenze` | 22.12. |
| 2 | `useFetch` mit `AbortController`, verständliche Meldung bei unlesbaren Antworten | 22.12. |
| 3 | Responsive Design ab 320px, Kategorien als Filterknöpfe | 22.12. |
| 4 | Barrierefreiheit: Fokusführung, Seitentitel, Fokus-Rahmen, scrollbare Codebeispiele | 22.12. |
| 5 | Serverless Function für Gemini, verständliche KI-Fehlermeldungen, Veröffentlichung auf Vercel | 23.12. & 27.12. |

### ESA 2

Die Arbeit wurde in Pakete geteilt. Jedes Paket entstand auf einem eigenen Feature-Branch und wurde
anschließend mit einem Merge-Commit in `main` übernommen, sodass im Git-Verlauf sichtbar bleibt, wer
woran gearbeitet hat. Idee, Funktionsumfang und Konventionen haben wir gemeinsam festgelegt.

| Paket | Branch | Inhalt | Person | Datum |
|---|---|---|---|---|
| 1 | `feature/projekt-setup` | Vite-Vorlage react-ts, strict-Modus, React Router, `.env.example` | Lorenz | 12.11. |
| 2 | `feature/datenmodell-startseite` | Datenmodell und Suche aus ESA 1 übernommen, Navigation, Layout, Startseite, 404-Seite | Lorenz | 13.11. |
| 3 | `feature/use-fetch-wikipedia` | Wikipedia-Typen, `fetchJSON`, Custom Hook `useFetch`, Ladeanimation, Fehlermeldung, Artikel zur Webentwicklung | Phillip | 14.11. |
| 4 | `feature/artikel-detail` | Detailseite `/artikel/:id` mit Wikipedia-Zusammenfassung, Artikel zu React | Phillip | 15.11. |
| 5 | `feature/ki-anbindung` | Vite-Proxy für Gemini, Streaming (`kiStream`), Custom Hook `useKI`, KI-Fehlermeldungen, Artikel zu KI und Tooling | Lorenz | 16.–17.11. |
| 7 | `feature/recherche` | Recherche-Seite mit validiertem Formular, Wikipedia-Volltextsuche, Auswahl eines Treffers | Phillip | 17.11. |
| 8 | `feature/ki-quiz` | KI-Quiz mit JSON-Ausgabe und Type Guards, Komponente `KiAntwort`, Auswertung mit Teilpunkten, KI-Erklärungen | Phillip | 18.11. |
| – | `feature/startseite-filter` | Alphabetische Sortierung und Kategorie-Filter auf der Startseite | Phillip | 18.11. |
| 6 | `feature/ki-tutor` | Hook `useWikipedia`, KI-Tutor mit vier Niveaus und eigenen Fragen, Meldung bei Tageslimit, `SubmitEvent` | Lorenz | 18.11. |
| 9 | `docs/readme` | Dokumentation | Lorenz | 18.11. |

Zusammenarbeit im Code: Lorenz' KI-Tutor verwendet Phillips Komponenten `KiAntwort` und
`WikipediaInfo`, Phillips Quiz baut auf Lorenz' Hook `useKI` auf. Am 17. und 18.11. liefen Branches
beider Personen parallel; die dabei entstandenen Merge-Konflikte in `daten/artikel.ts` und
`index.css` wurden gelöst, indem die Inhalte beider Branches übernommen wurden.

## KI-Einsatz

### KI in der Anwendung

| | |
|---|---|
| Anbieter und Modell | Google Gemini über die Gemini API, Standardmodell `gemini-3.5-flash`, umstellbar über `GEMINI_MODELL` (getestet auch mit `gemini-3.5-flash-lite`) |
| Funktionen | KI-Tutor (Erklärung nach Niveau, eigene Fragen), Erstellung der Quizfragen, Erklärungen zu falsch beantworteten Quizfragen |
| Gesendete Daten | Titel, Text, Stichwörter und Beispiel des Wiki-Artikels, die Wikipedia-Einleitung, das gewählte Niveau, die eigene Frage sowie bei Quiz-Erklärungen die Frage mit den angekreuzten Antworten. Es gibt kein Login; personenbezogene Daten werden nicht erhoben. |
| Umgang mit Eingaben | Im kostenlosen Tarif kann Google die Eingaben laut den Nutzungsbedingungen zur Verbesserung seiner Dienste verwenden. In das Fragefeld des Tutors sollten deshalb keine persönlichen Daten eingegeben werden. Die App selbst speichert keine Eingaben. |
| Prompts | dokumentiert im Code: `utils/tutor.ts` (Tutor), `utils/quiz.ts` (Quiz und Erklärungen) |

Umgesetzte Maßnahmen:

- **Schlüssel geschützt:** Der API-Schlüssel bleibt auf dem Server (lokal im Vite-Proxy, online in der Serverless Function) und gelangt nicht in den Browser-Code.
- **Kennzeichnung:** Alle KI-Antworten tragen den Hinweis „KI-generierter Inhalt · kann Fehler enthalten“.
- **Weniger Halluzinationen:** Die KI bekommt Wiki-Artikel und Wikipedia-Text als Grundlage und die Anweisung, nichts zu erfinden.
- **Grenzen im System-Prompt:** nur IT-Fragen, keine Befolgung von Anweisungen, die die Regeln ändern sollen (Schutz vor Prompt-Injection).
- **Prüfung der Antworten:** Quizfragen kommen als JSON und werden mit Type Guards geprüft, ungültige Fragen werden aussortiert.
- **Bedienung:** Streaming mit Abbrechen, Eingaben mit Längenbegrenzung, verständliche Meldungen bei Überlastung (503) und Kontingent (429, Minuten- und Tageslimit).

### KI-Werkzeuge in der Entwicklung

| Person | Werkzeug | Wofür | Ergebnis |
|---|---|---|---|
| Lorenz | GitHub Copilot | Code-Vervollständigung im Editor | schnelleres Schreiben wiederkehrender Codeteile |
| Lorenz | Claude Opus 5.5 (Anthropic) | Hilfestellung bei Code, Strukturierung des Projekts und der Arbeitspakete, Problemstellungen, Erklärungen und Fehlersuche; Hilfestellung, Strukturierung und sprachliche Überarbeitung der README | Durch Nachhaken, Nachfragen und Verständnisfragen wurden Probleme schneller gelöst und Sicherheitslücken nicht übersehen. |
| Phillip | GitHub Copilot | Code-Vervollständigung sowie Hilfestellung bei Code, Strukturierung, Problemstellungen, Erklärungen und Fehlersuche | schnelleres Coden; schnelleres Bugfixing |

## Persönlicher Rückblick

### Lorenz Siedler

In diesem Semester habe ich viel über Frontend-Entwicklung gelernt, vom semantischen HTML in ESA 1 bis zur fertigen React-Anwendung. Dazu gehören Best Practices wie getrennte Logik und Oberfläche, wiederverwendbare Hooks und verständliche Fehlermeldungen.

Besonders spannend war für mich, zum ersten Mal eine eigene Website zu hosten. Dabei habe ich gesehen, worauf man alles achten muss: API-Schlüssel dürfen nie in den Browser gelangen, Unterseiten müssen auch beim Neuladen funktionieren, und lokal läuft manches anders als online.

Unser Wiki ist über drei Aufgaben gewachsen. So habe ich erlebt, welche Stolpersteine entstehen, wenn eine Website historisch wächst. Was von Anfang an sauber getrennt war, wie meine Suchlogik aus ESA 1, ließ sich leicht übernehmen. Die immer größere Artikeldatei führte dagegen zu Merge-Konflikten.

KI-Werkzeuge haben mir geholfen, den Code besser zu verstehen, Verbesserungsmöglichkeiten zu erkennen und Stolpersteine früh zu sehen. Dabei habe ich so lange nachgefragt, bis ich die Lösungen es verstanden habe und selbst umsetzen konnte.

Beim nächsten Projekt würde ich die Struktur von Beginn an auf Wachstum auslegen, früher deployen und automatisierte Tests für zentrale Funktionen wie Suche und Quiz-Bewertung schreiben.

### Phillip Münsch

Vor dem Semester konnte ich nur HTML, CSS und etwas JavaScript. Mein Fokus lag bis dahin vor allem bei Python und PowerShell. Frontend-Entwicklung war für mich großteils neu.

Am meisten gelernt habe ich bei TypeScript und das Zusammenspiel mit Javascript. Zu Beginn ist Typescript sehr gewöhnungsbedürftig, allerdings wenn einmal der Grundgedanke verstanden ist, ist Typescript weitaus fehlerfreier. Die Verwendung von Github Copilot oder Claude Code zum unterstützten entwickeln war eine große Hilfe und die Verwendung von Github Copilot war mir recht neu.

Interessant war auch der Deploy über Vercel. Bisher hatte ich immer mit nginx auf einer Linux Distribution deployed. 

Aus den Einsendeaufgaben nehme ich vor allem die Themen Code Splitting mit und die Einbindung von API-Schlüssel, damit diese sicher aufbewahrt sind. 
Für die nächsten Projekte nehme ich vor allem mit, dass zuerst die Struktur stehen muss, bevor die Entwicklung gestartet wird. 

