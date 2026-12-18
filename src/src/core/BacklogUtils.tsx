
import type { RuleType } from "../components/RuleType";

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

export type Backlog = {
  participants: string[];
  fonctionnalites: Fonctionnalite[];
  estimations: Estimation[];
};

// Sauvegarder le backlog dans un fichier JSON
export function saveBacklog(
  fonctionnalites: Fonctionnalite[],
  estimations: number[],
  reglesEstimations: RuleType[],
  participants: string[],
): void {
  const backlog: Backlog = {
    participants,
    fonctionnalites,
    estimations: fonctionnalites.slice(0, estimations.length).map((f, i) => ({
      id: f.id,
      titre: f.titre,
      estimation: estimations[i],
      regleAppliquee: reglesEstimations[i]
    }))
  };

  const blob = new Blob(
    [JSON.stringify(backlog, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const lien = document.createElement("a");

  lien.href = url;
  lien.download = "backlog.json";
  lien.click();

  URL.revokeObjectURL(url);
}

// Charger un backlog depuis un fichier JSON
export async function loadBacklog(fichier: File): Promise<Backlog> {
  const backlog = JSON.parse(await fichier.text()) as Backlog;

  if (
    !backlog.participants ||
    !Array.isArray(backlog.participants) ||
    !Array.isArray(backlog.fonctionnalites) ||
    !Array.isArray(backlog.estimations)
  ) {
    throw new Error("Fichier backlog invalide.");
  }

  if (
    backlog.fonctionnalites.some(
      f => typeof f.id !== "string" || typeof f.titre !== "string"
    ) ||
    backlog.estimations.some(
      e =>
        typeof e.id !== "string" ||
        typeof e.titre !== "string" ||
        typeof e.estimation !== "number" ||
        !Number.isFinite(e.estimation) ||
        !["strict", "median"].includes(e.regleAppliquee)
    )
  ) {
    throw new Error("Données du backlog invalides.");
  }

  return backlog;
}
