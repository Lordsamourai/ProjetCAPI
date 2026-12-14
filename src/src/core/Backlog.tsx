import BacklogUI from "../ui/BacklogUI";

type Fonctionnalite = {
  id: string;
  titre: string;
};

type BacklogProps = {
  fonctionnalites: Fonctionnalite[];
  estimations: number[];
};

function Backlog({ fonctionnalites, estimations }: BacklogProps) {
  return (
    <BacklogUI
      fonctionnalites={fonctionnalites}
      estimations={estimations}
    />
  );
}

export default Backlog;