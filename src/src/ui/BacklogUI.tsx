type Fonctionnalite = {
  id: string;
  titre: string;
};

type BacklogUIProps = {
  fonctionnalites: Fonctionnalite[];
  estimations: number[];
};

function BacklogUI({
  fonctionnalites,
  estimations,
}: BacklogUIProps) {
  return (
    <>
      <h2>Backlog terminé</h2>

      <ul>
        {fonctionnalites.map((f, i) => (
          <li key={f.id}>
            {f.id} : {f.titre} : difficulté {estimations[i]}
          </li>
        ))}
      </ul>
    </>
  );
}

export default BacklogUI;