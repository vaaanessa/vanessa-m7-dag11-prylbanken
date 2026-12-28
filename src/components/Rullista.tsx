// Dag 11 · Samma idé som Textfalt, fast för en <select>.
// UPPGIFT: flytta select-delen från NyPrylFormular hit. Första <option value=""> visar tomtVal, sedan en option per alternativ.
import type { ChangeEvent } from "react";

type RullistaProps = {
  namn: string;
  etikett: string;
  varde: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  alternativ: string[];
  tomtVal: string;
  fel?: string;
};

export default function Rullista({ namn, etikett, varde, onChange, alternativ, tomtVal, fel }: RullistaProps) {

  return (
    <>
      <label>
        {etikett}
        <select
          name={namn}
          value={varde}
          onChange={onChange}
          aria-invalid={fel ? true : undefined}
          aria-describedby={fel ? `fel-${namn}` : undefined}
        >
          <option value="">{tomtVal}</option>
          {alternativ.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </label>
      {fel && (
        <p id={`fel-${namn}`} className="formular__fel">
          {fel}
        </p>
      )}
    </>
  );

}
