import { useLocalStorage } from "./useLocalStorage.ts";
import { toggleFavorit } from "../utils/favoriter.ts";

// Dag 11 · Refaktorering: favorit-logiken ligger i App. Flytta den hit.
// UPPGIFT: använd useLocalStorage<number[]>("favoriter", []) och toggleFavorit (utils/favoriter.ts).
//   toggla(id) ska göra setFavoriter((prev) => toggleFavorit(prev, id)).
//   Returnera { favoriter, toggla }. Byt sedan ut raderna i App.tsx mot: const { favoriter, toggla } = useFavoriter();
export function useFavoriter(): { favoriter: number[]; toggla: (id: number) => void } {

    const [favoriter, setFavoriter] = useLocalStorage<number[]>("favoriter", []);
    function toggla(id: number) {
  setFavoriter((prev) => toggleFavorit(prev, id));

}


return { favoriter, toggla };

}
