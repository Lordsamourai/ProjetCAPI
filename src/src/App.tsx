import { useRef, useState } from "react";

import Session from "./core/Session";
import Vote from "./core/Vote";
import Loader from "./core/Loader";
import Backlog, { LoadBacklog, SaveBacklog, type Fonctionnalite } from "./core/Backlog";
import { RuleType } from "./components/RuleType";

function App() {
  const [players, setPlayers] = useState<string[]>([]);
  const [rule, setRule] = useState<RuleType>("strict");
  const [estimationRules, setEstimationRules] = useState<RuleType[]>([]);
  const [index, setIndex] = useState(0);
  const [estimations, setEstimations] = useState<number[]>([]);
  const [showTransition, setShowTransition] = useState(false);
  const [coffeePause, setCoffeePause] = useState(false);
  const [voteReset, setVoteReset] = useState(0);
  const [fonctionnalites, setFonctionnalites] = useState<Fonctionnalite[]>([]);
  const [loadError, setLoadError] = useState("");
  const [backlogLoaded, setBacklogLoaded] = useState(false);
  const [configurationRequired, setConfigurationRequired] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const termine = index >= fonctionnalites.length;
  const courante = fonctionnalites[index];

  const validerFonctionnalite = (difficulte: number) => {
    setEstimations((prev) => [...prev, difficulte]);
    setEstimationRules((prev) => [...prev, rule]);
    setShowTransition(true);
  };

  const prochaineFonctionnalite = () => {
    if (index + 1 >= fonctionnalites.length) {
      setIndex(fonctionnalites.length);
      setShowTransition(false);
      return;
    }

    setIndex((prev) => prev + 1);
    setShowTransition(false);
  };

  const validerSession = (sessionPlayers: string[], sessionRule: RuleType) => {
    setPlayers(sessionPlayers);
    setRule(sessionRule);
  };

  const sauvegarderEstimation = () => {
    SaveBacklog(
      fonctionnalites,
      estimations,
      estimationRules,
      players
    );
  };

  const chargerFichier = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const data = await LoadBacklog(file);

      setFonctionnalites(data.fonctionnalites);
      setEstimations(data.estimations);
      setEstimationRules((data.estimationRules ?? []));
      setIndex(data.index);
      setPlayers(data.players);
      setRule(data.rule);
      setConfigurationRequired(data.players.length > 0);

      setShowTransition(false);
      setCoffeePause(false);
      setLoadError("");
      setBacklogLoaded(true);
    } catch (error) {
      setLoadError(
        error instanceof Error
          ? error.message
          : "Impossible de charger ce fichier."
      );
    }

    event.target.value = "";
  };

  const reprendreVote = () => {
    setCoffeePause(false);
    setVoteReset((current) => current + 1);
  };

  const retourAccueil = (
    <div className="return-home">
      <p>Si vous cliquez sur ce bouton, votre avancement ne sera pas sauvegardé.</p>
      <button onClick={() => window.location.reload()}>Retourner au menu</button>
    </div>
  );

  const sauvegarderBacklog = (
    <div className="save-backlog">
      <p>Sauvegarder le backlog pour ne pas perdre vos estimations.</p>
      <button onClick={sauvegarderEstimation}>Sauvegarder le backlog</button>
    </div>
  );

  return (
    <main className="app-shell">
      {!backlogLoaded && players.length === 0 && (
          <div style={{justifyContent: "center", alignItems: "center", display: "flex", flexDirection: "column", gap: "8px"}}>
            <div className="session-form">
              <label htmlFor="playerNumber">
                Obligatoire ! (backlog.json ou autre fichier dans le dossier exemples)
              </label>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={chargerFichier}
              style={{ display: "none" }}
            />
            <div className="load-backlog">
              <button type="button" onClick={() => fileInputRef.current?.click()}>
                Charger un backlog
              </button>
            </div>
            {loadError && <p role="alert">{loadError}</p>}
          </div>
      )}

      {players.length === 0 && <Session onValidate={validerSession} />}

      {configurationRequired && players.length > 0 && (
        <section className="panel">
          <h2>Configuration de la session</h2>

          <div className="return-home">
            <p>Participants : {players.join(", ")}</p>
          </div>

          <label htmlFor="session-rule">Règle d'estimation :</label>

          <select
            id="session-rule"
            value={rule}
            onChange={(event) =>
              setRule(event.target.value as RuleType)
            }
          >
            <option value="strict">Strict</option>
            <option value="median">Médiane</option>
          </select>

          <div className="action-row">
            <button onClick={() => setConfigurationRequired(false)}>
              Commencer la session
            </button>
          </div>

          {retourAccueil}
        </section>
      )}

      {players.length > 0 && !configurationRequired && (
        <>
          {coffeePause ? (
            <section className="panel">
              <h2>Mise en pause de la partie</h2>
              <p>Tous les votes sont des cartes café.</p>
              <div className="action-row">
                <button onClick={reprendreVote}>Reprendre</button>
              </div>
              {sauvegarderBacklog}
              {retourAccueil}
            </section>
          ) : (() => {
            if (termine && showTransition == false) {
              return (
                <section className="panel">
                  <h2>Estimation terminée</h2>
                  <Backlog fonctionnalites={fonctionnalites} estimations={estimations} />
                  <h2>N’oubliez pas de sauvegarder votre backlog.</h2>
                  {sauvegarderBacklog}
                  {retourAccueil}
                </section>
              );
            }
            if (showTransition) {
              return (
                <section className="panel">
                  <h2>Tâche estimée</h2>
                  <p>{fonctionnalites[index]?.titre}</p>

                  {index + 1 < fonctionnalites.length && (
                    <>
                      <h2>Prochaine tâche : {fonctionnalites[index + 1].titre}</h2>
                    </>
                  )}

                  <div className="action-row">
                    <select
                      value={rule}
                      onChange={(event) => setRule(event.target.value as RuleType)}
                    >
                      <option value="strict">Strict</option>
                      <option value="median">Médiane</option>
                    </select>
                    <button onClick={prochaineFonctionnalite}>Tâche suivante</button>
                  </div>
                  {sauvegarderBacklog}
                  {retourAccueil}
                </section>
              );
            }
            return (
              <>
                {courante && <Loader id={courante.id} titre={courante.titre} />}
                <Vote
                  key={players.join(",") + rule + index + voteReset}
                  players={players}
                  rule={rule}
                  onValidated={validerFonctionnalite}
                  onCoffeePause={setCoffeePause}
                />
                {retourAccueil}
              </>
            );
          })()}
        </>
      )}
    </main>
  );
}

export default App;
