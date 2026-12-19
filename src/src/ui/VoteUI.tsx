
const CARTES = ["0", "1/2", "1", "2", "3", "5", "8", "13", "20", "40", "100", "?", "café"];

type VoteUIProps = {
  players: string[];
  current: number;
  votes: string[];
  turn: number;
  revealed: boolean;
  regleAppliquee: string;
  tousCafe: boolean;
  result: { statut: number } | null;
  raison: string;
  onVote: (carte: string) => void;
  onReveal: () => void;
  onRedo: () => void;
  onValidated: (difficulte: number) => void;
};

function VoteUI({
  players,
  current,
  votes,
  turn,
  revealed,
  regleAppliquee,
  tousCafe,
  result,
  raison,
  onVote,
  onReveal,
  onRedo,
  onValidated,
}: VoteUIProps) {
  if (current < players.length) {
    return (
      <>
        <h2>Round {turn} : It's {players[current]}'s turn</h2>
        <p>Rule applied : {regleAppliquee}</p>

        <div style={{ display: "flex", flexDirection: "row", gap: "8px" }}>
          {CARTES.map((c) => (
            <button key={c} onClick={() => onVote(c)}>
              {c}
            </button>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <h2>Round {turn} : All players have voted</h2>
      <p>Rule applied : {regleAppliquee}</p>

      {!revealed && (
        <button onClick={onReveal}>
          Reveal votes
        </button>
      )}

      {revealed && (
        <>
          <ul>
            {players.map((p, i) => (
              <li key={i}>{p} : {votes[i]}</li>
            ))}
          </ul>

          {tousCafe && (
            <p>Coffee break : everyone played the coffee card.</p>
          )}

          {result && result.statut >= 0 && (
            <>
              <p>Feature validated : difficulty {result.statut}</p>
              <button onClick={() => onValidated(result.statut)}>
                Next feature
              </button>
            </>
          )}

          {result && result.statut === -1 && (
            <>
              <p>The round must be replayed. {raison}</p>
              <button onClick={onRedo}>
                Revote
              </button>
            </>
          )}
        </>
      )}
    </>
  );
}

export default VoteUI;
