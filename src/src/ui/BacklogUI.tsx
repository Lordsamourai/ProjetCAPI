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
    <section>
      <h2>Backlog terminé</h2>

      <ul className="backlog-list">
        {fonctionnalites.map((f, i) => (
          <li key={f.id}>
            <strong>{f.id}</strong>
            <span>{f.titre}</span>
            <span className="difficulty">{estimations[i] ?? "—"}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default BacklogUI;