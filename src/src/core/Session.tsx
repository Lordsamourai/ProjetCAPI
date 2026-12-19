import { useState } from "react";
import { RuleType } from "../components/RuleType.tsx";

function Session({ onValidate }: { onValidate: (players: string[], rule: RuleType) => void }) {
  const [players, setPlayers] = useState<string[]>([]);
  const [rule, setRule] = useState<RuleType>("strict");
  const [validated, setValidated] = useState(false);
  const [error, setError] = useState("");

  const onRuleChange = (rule: RuleType) => {
    setRule(rule);
  };

  const handleClick = () => {
    const input = document.getElementById("playerNumber") as HTMLInputElement;
    const value = Math.max(0, parseInt(input.value) || 0);

    setPlayers(Array(value).fill(""));
  };

  const handleChange = (index: number, value: string) => {
    const newPlayers = [...players];
    newPlayers[index] = value;
    setPlayers(newPlayers);
    setError("");
  };

  const handleValidate = () => {
    const normalizedPlayers = players.map((player) => player.trim());
    const uniquePlayers = new Set(normalizedPlayers.map((player) => player.toLocaleLowerCase()));

    if (uniquePlayers.size !== normalizedPlayers.length) {
      setError("Veuillez utiliser des pseudos différents.");
      return;
    }

    onValidate(normalizedPlayers, rule);
    setValidated(true);
  };

  if (validated) {
    return null;
  }

  return (
    <div style={{justifyContent: "center", alignItems: "center", display: "flex", flexDirection: "column", gap: "8px"}}>
      {!validated && (
        <>
          {players.length === 0 && (
            <>
              <div className="session-form">
                <label htmlFor="playerNumber">
                  Nombre de joueurs :
                </label>

                <input type="number" id="playerNumber" />

                <label>
                  Règle de validation :
                </label>

                <select value={rule} onChange={(e) => onRuleChange(e.target.value as RuleType)}>
                  <option value="strict">Strict</option>
                  <option value="median">Médiane</option>
                </select>
              </div>

              <div className="session-actions">
                <button onClick={handleClick}>
                  Confirmer
                </button>
              </div>
            </>
          )}

          {players.map((player, index) => (
            <div className="player-field" key={index}>
              <label>Joueur {index + 1}</label>

              <input
                type="text"
                placeholder="Saisir un pseudo"
                value={player}
                onChange={(e) => handleChange(index, e.target.value)}
              />
            </div>
          ))}

          {players.length > 0 && (
            <div className="session-actions">
              {error && <p role="alert">{error}</p>}
              <button onClick={handleValidate}>
                Confirmer les joueurs
              </button>
            </div>
          )}
      </>
      )}
    </div>
  );
}

export default Session;
