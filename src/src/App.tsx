import { useEffect, useState } from "react";
import type { RuleType } from "./components/RuleType";
import type { Fonctionnalite } from "./core/BacklogUtils";

import Session from "./core/Session";
import Vote from "./core/Vote";
import Loader from "./core/Loader";
import Backlog from "./core/Backlog";
import backlogInitial from "../../exemples/backlog.json";
import { saveBacklog, loadBacklog} from "./core/BacklogUtils";

function App() {
  const [players, setPlayers] = useState<string[]>([]);
  const [rule, setRule] = useState<RuleType>("strict");
  const [reglesEstimations, setReglesEstimations] = useState<RuleType[]>([]);

  const [fonctionnalites, setFonctionnalites] = useState<Fonctionnalite[]>(backlogInitial.fonctionnalites);

  const [index, setIndex] = useState(0);
  const [estimations, setEstimations] = useState<number[]>([]);

  const [showTransition, setShowTransition] = useState(false);
  const [coffeePause, setCoffeePause] = useState(false);
  const [voteReset, setVoteReset] = useState(0);
  const [partieChargee, setPartieChargee] = useState(false);

  const termine = index >= fonctionnalites.length;
  const courante = fonctionnalites[index];

  useEffect(() => {
    if (termine && players.length > 0) {
      saveBacklog(
        fonctionnalites,
        estimations,
        reglesEstimations,
        players
      );
    }
  }, [termine]);

  const save = () => {
    saveBacklog(
      fonctionnalites,
      estimations,
      reglesEstimations,
      players
    );
  };

  const validerFonctionnalite = (difficulte: number) => {
    const nouvellesEstimations = [...estimations, difficulte];
    const nouvellesRegles = [...reglesEstimations, rule];

    setEstimations(nouvellesEstimations);
    setReglesEstimations(nouvellesRegles);
    setShowTransition(true);
  };

  const prochaineFonctionnalite = () => {
    setIndex(prev => prev + 1);
    setShowTransition(false);
  };

  const validerSession = (
    nouveauxPlayers: string[],
    nouvelleRegle: RuleType
  ) => {
    setPlayers(nouveauxPlayers);
    setRule(nouvelleRegle);
  };

  const gererPauseCafe = (pause: boolean) => {
    if (pause) {
      saveBacklog(
        fonctionnalites,
        estimations,
        reglesEstimations,
        players,
      );
    }

    setCoffeePause(pause);
  };

  const reprendrePartie = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const fichier = event.target.files?.[0];

    if (!fichier) return;

    try {
      const sauvegarde = await loadBacklog(fichier);

      setFonctionnalites(sauvegarde.fonctionnalites);

      setEstimations(
        sauvegarde.estimations.map(e => e.estimation)
      );

      setReglesEstimations(
        sauvegarde.estimations.map(e => e.regleAppliquee)
      );

      setPlayers(sauvegarde.participants);

      // Reprendre à la première fonctionnalité non estimée
      setIndex(sauvegarde.estimations.length);

      setPartieChargee(true);
      setShowTransition(false);
      setCoffeePause(false);

      setVoteReset(current => current + 1);

      alert("Backlog chargé avec succès !");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Impossible de charger le backlog."
      );
    }

    event.target.value = "";
  };

  const reprendreVote = () => {
    setCoffeePause(false);
    setVoteReset(current => current + 1);
  };

  const retourAccueil = (
    <div className="return-home">
      <p>Si vous cliquez sur ce bouton, votre avancement ne sera pas sauvegardé.</p>
      <button onClick={() => window.location.reload()}>Retourner au menu</button>
    </div>
  );

  const sauvegarderBacklog = (
    <div className="save-backlog">
      <p>Si vous sauvegardez le backlog, vous reviendrez à la page principale.</p>
      <button onClick={sauvegarderEstimation}>Sauvegarder le backlog</button>
    </div>
  );

  return (
    <div style={{
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      {players.length === 0 && (
        <div>
          <h2>Reprendre une partie</h2>

          <input
            type="file"
            accept=".json,application/json"
            onChange={reprendrePartie}
          />
        </div>
      )}

      {!partieChargee && (
        <Session onValidate={validerSession} />
      )}

      {players.length > 0 && (
        <>
          {coffeePause ? (
            <section className="panel">
              <h2>Mise en pause de la partie</h2>

              <button onClick={save}>
                Save Backlog
              </button>

              <button onClick={reprendreVote}>
                Reprendre
              </button>
            </>
          ) : termine && !showTransition ? (
            <>
              <h2>Estimation completed</h2>

              <Backlog
                fonctionnalites={fonctionnalites}
                estimations={estimations}
              />

              <button onClick={save}>
                Save Backlog
              </button>

              <button onClick={() => window.location.reload()}>
                Return Home
              </button>
            </>
          ) : showTransition ? (
            <>
              <h2>Feature estimated</h2>

              <p>{fonctionnalites[index].titre}</p>

              {index + 1 < fonctionnalites.length && (
                <>
                  <h2>Next feature</h2>
                  <p>{fonctionnalites[index + 1].titre}</p>
                </>
              )}

              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}>
                <button onClick={save}>
                  Save Backlog
                </button>

                <select
                  value={rule}
                  onChange={e => setRule(e.target.value as RuleType)}
                >
                  <option value="strict">Strict</option>
                  <option value="median">Median</option>
                </select>

                <button onClick={prochaineFonctionnalite}>
                  Next feature
                </button>
              </div>
            </>
          ) : (
            /* Vote en cours */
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
                onCoffeePause={gererPauseCafe}
              />
            </>
          )}
        </>
      )}
    </main>
  );
}

export default App;
