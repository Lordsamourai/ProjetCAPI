import { useState } from "react";

/**
 * @component Session
 * @brief Composant permettant de configurer les joueurs d'une session.
 *
 * @description
 * Ce composant permet à l'utilisateur de :
 * - Choisir le nombre de joueurs.
 * - Générer dynamiquement les champs de saisie correspondants.
 * - Renseigner le pseudo de chaque joueur.
 * - Valider la liste des joueurs pour démarrer la session.
 *
 * @param onValidate Fonction callback appelée lors de la validation.
 * Elle transmet un tableau contenant les pseudos des joueurs.
 *
 * @remarks
 * Le nombre de joueurs est initialisé à 0.
 * Les pseudos sont stockés dans un tableau de chaînes de caractères.
 * Le nombre de joueurs ne peut pas être négatif.
 *
 * @returns Un composant React contenant le formulaire de configuration
 * des joueurs.
 *
 * @example
 * <Session onValidate={(players) => console.log(players)} />
 */

function Session({ onValidate }: { onValidate: (players: string[]) => void }) {
  const [number, setNumber] = useState(0);
  const [players, setPlayers] = useState<string[]>([]);

  console.log(number);

  const handleClick = () => {
    const input = document.getElementById("playerNumber") as HTMLInputElement;
    const value = Math.max(0, parseInt(input.value) || 0);

    setNumber(value);
    setPlayers(Array(value).fill(""));
  };

  const handleChange = (index: number, value: string) => {
    const newPlayers = [...players];
    newPlayers[index] = value;
    setPlayers(newPlayers);
  };

  return (
    <>
      <input type="number" id="playerNumber"/>
      <br/>

      <button onClick={handleClick}>
        Accept
      </button>

      {players.map((player, number) => (
        <div key={number}>
          <label>Joueur {number + 1}</label>
          <br/>

          <input
            type="text"
            placeholder="Mettre ton pseudo"
            value={player}
            onChange={(e) => handleChange(number, e.target.value)}
          />
        </div>
      ))}

      <button onClick={() => onValidate(players)}>
          Valider les joueurs
        </button>
    </>
  )
}

export default Session
