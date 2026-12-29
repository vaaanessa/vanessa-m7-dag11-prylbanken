// Dag 11 · Ett felgränssnitt. Om en komponent kastar fel under rendering fångar vi det här i stället för att hela sidan blir vit.
// Error boundaries MÅSTE vara klasskomponenter. Det är den enda gången vi skriver en klass i React.
// UPPGIFT:
//   state: { harFel: false }
//   static getDerivedStateFromError(): State { return { harFel: true }; }
//   componentDidCatch(error, info): console.error("ErrorBoundary fångade:", error, info.componentStack);
//   render: om harFel → <div role="alert"><p>Oj, något gick fel på sidan.</p>
//             <button type="button" onClick={() => this.setState({ harFel: false })}>Försök igen</button></div>
//           annars this.props.children
import type { ReactNode, ErrorInfo } from "react";
import { Component } from "react";

type Props = { children: ReactNode };
type State = { harFel: boolean };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { harFel: false };
  static getDerivedStateFromError(): State {
    return { harFel: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ErrorBoundary fångade:", error, info.componentStack);
  }

  render() {
    if (this.state.harFel) {
      return (
        <div role="alert">
          <p>Oj, något gick fel på sidan.</p>
          <button
            type="button"
            onClick={() => this.setState({ harFel: false })}
          >
            Försök igen
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
