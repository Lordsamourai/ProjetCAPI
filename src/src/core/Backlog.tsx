
import BacklogUI from "../ui/BacklogUI";
import { RuleType } from "../components/RuleType";

export type Fonctionnalite = {
  id: string;
  titre: string;
};

export type Estimation = {
  id: string;
  titre: string;
  estimation: number;
  regleAppliquee: RuleType;
};

export type BacklogData = {
  fonctionnalites: Fonctionnalite[];
  estimations: number[];
  estimationRules: RuleType[];
  index: number;
  players: string[];
  rule: RuleType;
};

type BacklogProps = {
  fonctionnalites: Fonctionnalite[];
  estimations: number[];
};

type SavedData = {
  fonctionnalites?: Fonctionnalite[];
  estimations?: Estimation[];
  participants?: string[];
};

// Chargement du backlog
export const LoadBacklog = (
  file: File
): Promise<BacklogData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const data: SavedData = JSON.parse(
          String(reader.result)
        );

        if (!Array.isArray(data.fonctionnalites)) {
          throw new Error("Format de backlog invalide.");
        }

        // Les estimations sont facultatives
        const savedEstimations = Array.isArray(data.estimations)
          ? data.estimations
          : [];

        const estimations = savedEstimations.map(
          (item) => item.estimation
        );

        const estimationRules = savedEstimations.map(
          (item) => item.regleAppliquee ?? "strict"
        );

        // Nombre de fonctionnalités déjà estimées
        const index = estimations.length;

        // Récupération de la dernière règle utilisée
        const lastRule =
          savedEstimations[savedEstimations.length - 1]
            ?.regleAppliquee;

        const rule: RuleType =
          lastRule === "median" ? "median" : "strict";

        resolve({
          fonctionnalites: data.fonctionnalites,
          estimations,
          estimationRules,
          index,
          players: data.participants ?? [],
          rule,
        });

      } catch (error) {
        reject(
          error instanceof Error
            ? error
            : new Error("Impossible de charger ce fichier.")
        );
      }
    };

    reader.onerror = () => {
      reject(new Error("Impossible de lire ce fichier."));
    };

    reader.readAsText(file);
  });
};


// Sauvegarde du backlog
export const SaveBacklog = (
  fonctionnalites: Fonctionnalite[],
  estimations: number[],
  estimationRules: RuleType[],
  players: string[]
) => {
  const resultat = {
    participants: players,
    fonctionnalites,
    estimations: fonctionnalites
      .slice(0, estimations.length)
      .map((fonctionnalite, featureIndex) => ({
        id: fonctionnalite.id,
        titre: fonctionnalite.titre,
        estimation: estimations[featureIndex],
        regleAppliquee: estimationRules[featureIndex] ?? "strict",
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

  document.body.appendChild(lien);
  lien.click();
  document.body.removeChild(lien);

  window.setTimeout(() => URL.revokeObjectURL(url), 250);
};

// Affichage du backlog
function ShowBacklog({
  fonctionnalites,
  estimations,
}: BacklogProps) {
  return (
    <BacklogUI
      fonctionnalites={fonctionnalites}
      estimations={estimations}
    />
  );
}

export default ShowBacklog;
