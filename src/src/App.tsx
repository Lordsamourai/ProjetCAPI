import { useState } from "react";

import Session from "./core/Session";
import Vote from "./core/Vote";
import Loader from "./core/Loader";
import Backlog from "./core/Backlog";

import backlog from "../../exemples/backlog.json";

function App() {
  const [players, setPlayers] = useState<string[]>([]);
  const [rule, setRule] = useState("stricte");
  const [index, setIndex] = useState(0);
  const [estimations, setEstimations] = useState<number[]>([]);

  const fonctionnalites = backlog.fonctionnalites;
  const termine = index >= fonctionnalites.length;
  const courante = fonctionnalites[index];

  const validerFonctionnalite = (difficulte: number) => {
    setEstimations(prev => [...prev, difficulte]);
    setIndex(prev => prev + 1);
  };

  const validerSession = (players: string[], rule: string) => {
    setPlayers(players);
    setRule(rule);
  };

  const sauvegarderEstimation = () => {
    const resultat = {
      session: {
        date: new Date().toISOString(),
        participants: players,
        regle: rule,
      },
      fonctionnalites: fonctionnalites
        .slice(0, estimations.length)
        .map((fonctionnalite, index) => ({
          id: fonctionnalite.id,
          titre: fonctionnalite.titre,
          estimation: estimations[index],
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

  return (
    <>

    <div style={{ border: "1px solid #ccc", padding: "20px", justifyContent: "center", alignItems: "center", display: "flex", flexDirection: "column" }}>
      
      <Session onValidate={validerSession}/>

      {players.length > 0 && (
        <>
          {termine ? (
            <>
              <Backlog
                fonctionnalites={fonctionnalites}
                estimations={estimations}
              />

              <div style={{ marginTop: "20px" }}>
                <button onClick={sauvegarderEstimation}>
                  Save Backlog
                </button>
              </div>

              <button onClick={() => window.location.reload()} style={{ marginTop: "20px" }}>
                Return Home
              </button>
            </>
          ) : (
            <>
              {courante && (
                <Loader
                  id={courante.id}
                  titre={courante.titre}
                />
              )}

              <Vote
                key={players.join(",") + rule + index}
                players={players}
                rule={rule}
                onValidated={validerFonctionnalite}
              />

              <div style={{ marginTop: "20px" }}>
                <button onClick={sauvegarderEstimation}>
                  Save Backlog
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
    </>
  );
}

export default App;
