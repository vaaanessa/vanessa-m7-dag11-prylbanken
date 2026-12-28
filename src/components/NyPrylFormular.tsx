// Dag 9 · Ett kontrollerat formulär med validering.
// Regler vi följer: varje fält har en label, fel visas i text (inte bara färg), och fel kopplas till fältet med aria-describedby.
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Kategori, PrylFormular } from "../types.ts";
import { kategorier } from "../data/kategorier.ts";
import { arGiltigt, tomtFormular, validera } from "../utils/validera.ts";
import Button from "./Button.tsx";
import Textfalt from "./Textfalt.tsx";

type NyPrylFormularProps = {
  onSkapa: (formular: PrylFormular) => void;
};

export default function NyPrylFormular({ onSkapa }: NyPrylFormularProps) {
  const [formular, setFormular] = useState<PrylFormular>(tomtFormular);
  // Vi visar inte fel förrän man försökt skicka. Annars skäller formuläret redan innan man hunnit skriva.
  const [forsoktSkicka, setForsoktSkicka] = useState(false);
  const [skapad, setSkapad] = useState<string | null>(null);

  // Felen räknas ut från formuläret varje gång. Det behöver inte vara state: det är "härlett" värde.
  const fel = validera(formular);
  const synligaFel = forsoktSkicka ? fel : {};

  // En funktion för alla fält: name på fältet = nyckeln i formulär-objektet.
  function hanteraAndring(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setFormular({ ...formular, [name]: value });
    setSkapad(null);
  }

  function hanteraSkicka(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // stoppa webbläsarens egen sidladdning
    setForsoktSkicka(true);
    if (!arGiltigt(fel)) return;
    onSkapa(formular);
    setSkapad(formular.namn.trim());
    setFormular(tomtFormular);
    setForsoktSkicka(false);
  }

  const antalFel = Object.keys(synligaFel).length;

  return (
    // noValidate stänger av webbläsarens egna felbubblor, så att våra texter används.
    <form className="formular" aria-label="Lägg ut en pryl" onSubmit={hanteraSkicka} noValidate>
      {antalFel > 0 && (
        <p role="alert" className="formular__sammanfattning">
          Rätta {antalFel} fel innan du skickar.
        </p>
      )}
      {skapad !== null && <p role="status">Tack! {skapad} är utlagd.</p>}

      <Textfalt
        namn="namn"
        etikett="Namn på prylen"
        varde={formular.namn}
        onChange={hanteraAndring}
        fel={synligaFel.namn}
      />

      <label>
        Kategori
        <select
          name="kategori"
          value={formular.kategori}
          onChange={hanteraAndring}
          aria-invalid={synligaFel.kategori ? true : undefined}
          aria-describedby={synligaFel.kategori ? "fel-kategori" : undefined}
        >
          <option value="">Välj kategori…</option>
          {kategorier.map((k: Kategori) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </label>
      {synligaFel.kategori && (
        <p id="fel-kategori" className="formular__fel">
          {synligaFel.kategori}
        </p>
      )}

      <Textfalt
        namn="pris"
        etikett="Pris per dag (kr)"
        varde={formular.pris}
        onChange={hanteraAndring}
        fel={synligaFel.pris}
        inputMode="numeric"
      />

      <Textfalt
        namn="agare"
        etikett="Ditt namn"
        varde={formular.agare}
        onChange={hanteraAndring}
        fel={synligaFel.agare}
      />

      <Button type="submit">Lägg ut prylen</Button>
    </form>
  );
}
