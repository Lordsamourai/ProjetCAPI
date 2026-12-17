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
      setError("pseudo different svp");
      return;
    }

    onValidate(normalizedPlayers, rule);
    setValidated(true);
  };

  return (
    <div style={{
      justifyContent: "center",
      alignItems: "center",
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    }}>

      {!validated && (
        <>
          {players.length === 0 && (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor="playerNumber">
                  Number of players :
                </label>

                <input type="number" id="playerNumber" />

                <label>
                  Validation rule :
                </label>

                <select value={rule} onChange={(e) => onRuleChange(e.target.value as RuleType)}>
                  <option value="strict">Strict</option>
                  <option value="median">Median</option>
                </select>
              </div>

              <div style={{ marginTop: "10px" }}>
                <button onClick={handleClick}>
                  Confirm
                </button>
              </div>
            </>
          )}

          {players.map((player, index) => (
            <div key={index}>
              <label>Player {index + 1}</label>
              <br />

              <input
                type="text"
                placeholder="Enter a username"
                value={player}
                onChange={(e) => handleChange(index, e.target.value)}
              />
            </div>
          ))}

          {players.length > 0 && (
            <>
              {error && <p role="alert">{error}</p>}
              <button onClick={handleValidate}>
                Confirm players
              </button>
            </>
          )}
        </>
      )}

    </div>
  );
}

export default Session;
