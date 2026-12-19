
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
      <section className="vote-panel">
        <h2>Tour {turn} : au tour de {players[current]}</h2>
        <p>Règle appliquée : {regleAppliquee}</p>

        <div className="cards" aria-label="Cartes de vote">
          {CARTES.map((c) => (
            <button key={c} onClick={() => onVote(c)}>
              {c}
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="vote-panel">
      <h2>Tour {turn} : tous les joueurs ont voté</h2>
      <p>Règle appliquée : {regleAppliquee}</p>

      {!revealed && (
        <button onClick={onReveal}>
          Révéler les votes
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
            <p>Pause café : tous les joueurs ont joué la carte café.</p>
          )}

          {result && result.statut >= 0 && (
            <>
              <p>Tâche validée : difficulté {result.statut}</p>
              <button onClick={() => onValidated(result.statut)}>
                Tâche suivante
              </button>
            </>
          )}

          {result && result.statut === -1 && (
            <>
              <p>Le tour doit être rejoué. {raison}</p>
              <button onClick={onRedo}>
                Revoter
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}

export default VoteUI;
