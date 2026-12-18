import { useRef, useState } from "react";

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
  const [fonctionnalites, setFonctionnalites] = useState(backlog.fonctionnalites);
  const [loadError, setLoadError] = useState("");
  const [backlogLoaded, setBacklogLoaded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const termine = index >= fonctionnalites.length;
  const courante = fonctionnalites[index];

  const validerFonctionnalite = (difficulte: number) => {
    setEstimations((prev) => [...prev, difficulte]);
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
    const resultat = {
      session: {
        date: new Date().toISOString(),
        participants: players,
      },
      backlog: {
        fonctionnalites,
      },
      resumeIndex: showTransition ? Math.min(index + 1, fonctionnalites.length) : index,
      estimations,
      rule,
      fonctionnalites: fonctionnalites
        .slice(0, estimations.length)
        .map((fonctionnalite, featureIndex) => ({
          id: fonctionnalite.id,
          titre: fonctionnalite.titre,
          estimation: estimations[featureIndex],
          regleAppliquee: rule,
        })),
    };

    const blob = new Blob([JSON.stringify(resultat, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const lien = document.createElement("a");
    lien.href = url;
    lien.download = `estimation-${Date.now()}.json`;
    lien.click();
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
      window.location.reload();
    }, 250);
  };

  const chargerBacklog = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        const savedFeatures = data.backlog?.fonctionnalites;
        const sourceFeatures = data.fonctionnalites;
        const hasSavedFormat =
          Array.isArray(savedFeatures) ||
          (Array.isArray(sourceFeatures) &&
            sourceFeatures.some((feature: { estimation?: unknown }) => feature.estimation !== undefined));

        let loadedFeatures: typeof fonctionnalites;

        if (Array.isArray(savedFeatures)) {
          loadedFeatures = savedFeatures;
        } else if (hasSavedFormat) {
          const defaultMatches = backlog.fonctionnalites.some((feature) =>
            sourceFeatures.some((saved: { id?: string }) => saved.id === feature.id)
          );
          loadedFeatures = defaultMatches ? backlog.fonctionnalites : sourceFeatures;
        } else if (Array.isArray(sourceFeatures)) {
          loadedFeatures = sourceFeatures;
        } else {
          throw new Error("Format de backlog invalide.");
        }

        setFonctionnalites(loadedFeatures);

        if (hasSavedFormat) {
          const savedEstimates = Array.isArray(data.estimations)
            ? data.estimations
            : sourceFeatures.map((feature: { estimation: number }) => feature.estimation);
          setEstimations(savedEstimates);

          const resumeIndex = Number.isInteger(data.resumeIndex)
            ? data.resumeIndex
            : loadedFeatures.findIndex((feature: { id: string }) =>
                !sourceFeatures.some((saved: { id?: string }) => saved.id === feature.id)
              );
          setIndex(
            resumeIndex >= 0
              ? Math.min(resumeIndex, loadedFeatures.length)
              : loadedFeatures.length
          );

          const savedPlayers = data.session?.participants;
          if (Array.isArray(savedPlayers) && savedPlayers.length > 0) {
            setPlayers(savedPlayers);
          } else {
            setPlayers([]);
          }
          if (data.rule === "strict" || data.rule === "median") {
            setRule(data.rule);
          } else {
            const savedRule = sourceFeatures.find(
              (feature: { regleAppliquee?: RuleType }) => feature.regleAppliquee
            )?.regleAppliquee;
            if (savedRule === "strict" || savedRule === "median") setRule(savedRule);
          }
        } else {
          setEstimations([]);
          setIndex(0);
          setPlayers([]);
        }

        setShowTransition(false);
        setCoffeePause(false);
        setLoadError("");
        setBacklogLoaded(true);
      } catch (error) {
        setLoadError(error instanceof Error ? error.message : "Impossible de charger ce fichier.");
      }
    };
    reader.readAsText(file);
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
      <p>Si vous sauvegardez le backlog, vous reviendrez à la page principale.</p>
      <button onClick={sauvegarderEstimation}>Sauvegarder le backlog</button>
    </div>
  );

  return (
    <main className="app-shell">
      {!backlogLoaded && players.length === 0 && (
        <section className="panel">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={chargerBacklog}
            style={{ display: "none" }}
          />
          <div className="action-row">
            <button type="button" onClick={() => fileInputRef.current?.click()}>
              Charger un backlog
            </button>
          </div>
          {loadError && <p role="alert">{loadError}</p>}
        </section>
      )}

      {players.length === 0 && <Session onValidate={validerSession} />}

      {players.length > 0 && (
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
                {sauvegarderBacklog}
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
