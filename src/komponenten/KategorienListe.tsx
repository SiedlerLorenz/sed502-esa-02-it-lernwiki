import type { Kategorie } from '../typen/artikel.ts';

interface KategorienListeProps {
  anzahlen: Record<Kategorie, number>;
  gesamt: number; // Anzahl aller Artikel für den Eintrag "Alle"
  aktiveKategorie: Kategorie | null; // null = alle Kategorien
  onAuswaehlen: (kategorie: Kategorie | null) => void;
}

// Listet "Alle" und jede Kategorie mit der Anzahl ihrer Artikel auf; ein Klick filtert die Artikelliste
function KategorienListe({
  anzahlen,
  gesamt,
  aktiveKategorie,
  onAuswaehlen,
}: KategorienListeProps): React.JSX.Element {
  // Der Eintrag "Alle" ist immer sichtbar: Ein Knopf, der nach dem Klick verschwindet,
  // würde den Tastaturfokus verlieren
  const eintraege: { kategorie: Kategorie | null; name: string; anzahl: number }[] = [
    { kategorie: null, name: 'Alle', anzahl: gesamt },
    ...(Object.keys(anzahlen) as Kategorie[]).map((name) => ({
      kategorie: name,
      name,
      anzahl: anzahlen[name],
    })),
  ];

  return (
    <ul className="kategorien-liste">
      {eintraege.map(({ kategorie, name, anzahl }) => {
        const isAktiv = kategorie === aktiveKategorie;
        return (
          <li key={name}>
            {/* aria-pressed: Screenreader sagen an, ob dieser Filter gerade aktiv ist */}
            <button
              type="button"
              className={isAktiv ? 'kategorie-knopf aktiv' : 'kategorie-knopf'}
              aria-pressed={isAktiv}
              onClick={() => onAuswaehlen(kategorie)}
            >
              <span>{name}</span>
              <span className="kategorie-anzahl">{anzahl}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default KategorienListe;
