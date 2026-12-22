import { Component } from 'react';
import FehlerMeldung from './FehlerMeldung.tsx';

interface FehlerGrenzeProps {
  children: React.ReactNode;
}

interface FehlerGrenzeState {
  hatFehler: boolean;
}

// Fängt Fehler beim Anzeigen einer Seite ab, z. B. wenn ihr Code wegen einer
// Verbindungsunterbrechung nicht nachgeladen werden kann. Ohne sie bliebe die ganze App leer.
// Einzige Klassenkomponente der App: React bietet Error Boundaries nicht als Hook an.
class FehlerGrenze extends Component<FehlerGrenzeProps, FehlerGrenzeState> {
  state: FehlerGrenzeState = { hatFehler: false };

  static getDerivedStateFromError(): FehlerGrenzeState {
    return { hatFehler: true };
  }

  render(): React.ReactNode {
    if (!this.state.hatFehler) {
      return this.props.children;
    }
    // React.lazy merkt sich einen fehlgeschlagenen Ladeversuch, deshalb hilft nur ein Neuladen der Seite
    return (
      <FehlerMeldung
        nachricht="Diese Seite konnte nicht geladen werden. Bitte die Internetverbindung prüfen und erneut versuchen."
        onErneutVersuchen={() => window.location.reload()}
      />
    );
  }
}

export default FehlerGrenze;
