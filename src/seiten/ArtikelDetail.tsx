import { Link, useParams } from 'react-router-dom';
import useSeitentitel from '../hooks/useSeitentitel.ts';
import useWikipedia from '../hooks/useWikipedia.ts';
import KiTutor from '../komponenten/KiTutor.tsx';
import WikipediaInfo from '../komponenten/WikipediaInfo.tsx';
import { artikelListe } from '../daten/artikel.ts';

// Detailseite eines Wiki-Artikels, erreichbar unter /artikel/:id
function ArtikelDetail(): React.JSX.Element {
  // useParams liest den variablen Teil der URL, z. B. "3" aus /artikel/3
  const { id } = useParams<{ id: string }>();
  const artikel = artikelListe.find((eintrag) => eintrag.id === Number(id));

  // Hooks immer vor einem frühen return aufrufen; ohne Artikel wird nichts geladen
  const wikipedia = useWikipedia(artikel?.wikipediaTitel ?? null);
  useSeitentitel(artikel?.titel ?? 'Artikel nicht gefunden');

  // Unbekannte oder ungültige ID (z. B. /artikel/999 oder /artikel/abc)
  if (artikel === undefined) {
    return (
      <section className="karte" aria-labelledby="detail-titel">
        <h1 id="detail-titel">Artikel nicht gefunden</h1>
        <p>Zu dieser Adresse gibt es keinen Artikel im IT-Lernwiki.</p>
        <p>
          <Link className="einzel-link" to="/">Zur Artikelübersicht</Link>
        </p>
      </section>
    );
  }

  return (
    <div className="detailseite">
      <article className="karte artikel-detail" aria-labelledby="detail-titel">
        <p>
          <Link className="einzel-link" to="/">← Zur Artikelübersicht</Link>
        </p>
        <h1 id="detail-titel">{artikel.titel}</h1>
        <p className="artikel-kategorie">{artikel.kategorie}</p>
        <p>{artikel.zusammenfassung}</p>

        {artikel.beispiel !== undefined && (
          // tabIndex: Lange Codezeilen lassen sich so auch mit den Pfeiltasten scrollen
          <pre tabIndex={0} role="region" aria-label={`Codebeispiel zu ${artikel.titel}`}>
            <code>{artikel.beispiel}</code>
          </pre>
        )}

        <p className="artikel-stichwoerter">Stichwörter: {artikel.stichwoerter.join(', ')}</p>
        <p>
          <Link className="einzel-link" to={`/quiz?artikel=${artikel.id}`}>Wissen testen: Quiz zu diesem Artikel</Link>
        </p>
      </article>

      {/* Zusatzinformationen aus der Wikipedia-REST-API */}
      <WikipediaInfo wikipedia={wikipedia} />

      {/* key: Beim Wechsel zu einem anderen Artikel startet der Tutor ohne alte Antwort */}
      <KiTutor
        key={artikel.id}
        artikel={artikel}
        wikipediaText={wikipedia.daten?.extract ?? null}
      />
    </div>
  );
}

export default ArtikelDetail;
