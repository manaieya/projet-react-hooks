import React from "react";
import Time from "../components/Time";

export default function Exercice1() {
  return (
    <div>
      <h1> Exercice 1 : useEffect</h1>
      <p>Affichage de l'heure actuelle mise à jour chaque seconde :</p>
      <Time />
    </div>
  );
}
