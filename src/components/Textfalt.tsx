// Dag 11 · Refaktorering: label + input + felmeddelande fanns fyra gånger i formuläret. Nu ska det finnas på ETT ställe.
// UPPGIFT: bygg Textfalt så att det ger exakt samma HTML som de tre textfälten i NyPrylFormular:
//   <label>{etikett}<input name type="text" inputMode value onChange aria-invalid aria-describedby /></label>
//   och, bara om fel finns: <p id={`fel-${namn}`} className="formular__fel">{fel}</p>
//   aria-invalid={fel ? true : undefined}   aria-describedby={fel ? `fel-${namn}` : undefined}
// Gör sedan samma sak med Rullista (select) och byt ut fälten i NyPrylFormular. Testerna ska vara gröna hela vägen.
import type { ChangeEvent } from "react";

type TextfaltProps = {
  namn: string;
  etikett: string;
  varde: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  fel?: string;
  inputMode?: "numeric" | "text";
};

export default function Textfalt({ namn, etikett, varde, onChange, fel, inputMode }: TextfaltProps) {

  return (
  <>
    <label>
      {etikett}
      <input
        name={namn}
        type="text"
        inputMode={inputMode}
        value={varde}
        onChange={onChange}
        aria-invalid={fel ? true : undefined}
        aria-describedby={fel ? `fel-${namn}` : undefined}
      />
    </label>

    {fel && (
      <p id={`fel-${namn}`} className="formular__fel">
        {fel}
      </p>
    )}

  </>
);

}
