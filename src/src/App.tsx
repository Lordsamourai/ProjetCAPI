
import { useState } from "react";

import Session from "./core/Session";
import Vote from "./core/Vote";
import Loader from "./core/Loader";
import Backlog from "./core/Backlog";

import backlog from "../../exemples/backlog.json";
import { RuleType } from "./components/RuleType";

function App() {
  const [players, setPlayers] = useState<string[]>([]);
  const [rule, setRule] = useState<RuleType>("strict");
  const [index, setIndex] = useState(0);
  const [estimations, setEstimations] = useState<number[]>([]);
  const [showTransition, setShowTransition] = useState(false);
  const [coffeePause, setCoffeePause] = useState(false);
  const [voteReset, setVoteReset] = useState(0);

  const fonctionnalites = backlog.fonctionnalites;

  const termine = index >= fonctionnalites.length;
  const courante = fonctionnalites[index];

  const validerFonctionnalite = (difficulte: number) => {
    setEstimations(prev => [...prev, difficulte]);
    setShowTransition(true);
  };

  const prochaineFonctionnalite = () => {
    if (index + 1 >= fonctionnalites.length) {
      setIndex(fonctionnalites.length);
      setShowTransition(false);
      return;
    }

    setIndex(prev => prev + 1);
    setShowTransition(false);
  };

  const validerSession = (players: string[], rule: RuleType) => {
    setPlayers(players);
    setRule(rule);
  };

  const sauvegarderEstimation = () => {
    const resultat = {
      session: {
        date: new Date().toISOString(),
        participants: players,
      },
      fonctionnalites: fonctionnalites
        .slice(0, estimations.length)
        .map((fonctionnalite, index) => ({
          id: fonctionnalite.id,
          titre: fonctionnalite.titre,
          estimation: estimations[index],
          regleAppliquee: rule
        })),
    };

    const blob = new Blob(
      [JSON.stringify(resultat, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const lien = document.createElement("a");

    lien.href = url;
    lien.download = `estimation-${Date.now()}.json`;
    lien.click();

    URL.revokeObjectURL(url);
  };

  const reprendreVote = () => {
    setCoffeePause(false);
    setVoteReset((current) => current + 1);
  };

  return (
    <div style={{
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>

      <Session onValidate={validerSession} />

      {players.length > 0 && (
        <>
          {coffeePause ? (
            <>
              <h2>Mise en pause de la partie</h2>
              <button onClick={sauvegarderEstimation}>
                Save Backlog
              </button>
              <button onClick={reprendreVote}>
                Reprendre
              </button>
            </>
          ) : (() => {
            if (termine && showTransition == false) {
              return (
                <>
                  <h2>Estimation completed</h2>

                  <Backlog
                    fonctionnalites={fonctionnalites}
                    estimations={estimations}
                  />

                  <h2>!!! Don't forget to save your backlog !!!</h2>

                  <div style={{display: "flex", flexDirection: "row", alignItems: "center", gap: "10px"}}>
                    <button onClick={sauvegarderEstimation}>
                      Save Backlog
                    </button>

                    <button onClick={() => window.location.reload()}>
                      Return Home
                    </button>
                  </div>
                </>
              );
            }
            else if (showTransition) {
              return (
                <>
                  <h2>Feature estimated</h2>

                  <p>{fonctionnalites[index].titre}</p>

                  {index + 1 < fonctionnalites.length && (
                    <>
                      <h2>Next feature</h2>
                      <p>{fonctionnalites[index + 1].titre}</p>
                    </>
                  )}

                  <div style={{display: "flex", flexDirection: "row", alignItems: "center", gap: "10px"}}>
                    <button onClick={sauvegarderEstimation}>
                      Save Backlog
                    </button>

                    <select
                      value={rule}
                      onChange={(e) =>
                        setRule(e.target.value as RuleType)
                      }
                    >
                      <option value="strict">Strict</option>
                      <option value="median">Median</option>
                    </select>

                    <button onClick={prochaineFonctionnalite}>
                      Next feature
                    </button>
                  </div>
                </>
              );
            }
            else {
              return (
                <>
                  {courante && (
                    <Loader
                      id={courante.id}
                      titre={courante.titre}
                    />
                  )}

                  <Vote
                    key={players.join(",") + rule + index + voteReset}
                    players={players}
                    rule={rule}
                    onValidated={validerFonctionnalite}
                    onCoffeePause={setCoffeePause}
                  />
                </>
              );
            }
          })()}
        </>
      )}
    </div>
  );
}

export default App;
