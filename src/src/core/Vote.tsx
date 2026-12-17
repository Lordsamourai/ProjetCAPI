
import { useState } from "react";
import { GetRuleResult } from "../rules";
import { contientQuestion, supprimerCafe } from "../rulesFunctions";
import VoteUI from "../ui/VoteUI";
import { RuleType } from "../components/RuleType";

function Vote({
  players,
  rule,
  onValidated,
}: {
  players: string[];
  rule: RuleType;
  onValidated: (difficulte: number) => void;
}) {
  const [current, setCurrent] = useState(0);
  const [votes, setVotes] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [turn, setTurn] = useState(1);

  const regleAppliquee =
    turn === 1
      ? "unanimité (au premier tour, toutes les règles se jouent à l'unanimité)"
      : rule === "median"
      ? "median"
      : "strict (unanimité)";

  const voter = (carte: string) => {
    setVotes([...votes, carte]);
    setCurrent(current + 1);
  };

  const refaireLeVote = () => {
    setCurrent(0);
    setVotes([]);
    setRevealed(false);
    setTurn(turn + 1);
  };

  const tousCafe = supprimerCafe(votes).length === 0;

  const result =
    revealed && !tousCafe
      ? GetRuleResult(votes, rule, turn)
      : null;

  let raison = "";

  if (result && result.statut === -1) {
    if (contientQuestion(supprimerCafe(votes)) === -1) {
      raison =
        "Au moins un joueur a joué « ? » : la fonctionnalité n'est pas comprise, il faut en discuter avant de revoter.";
    } else if (turn === 1) {
      raison =
        "Au premier tour, tous les votes doivent être identiques (unanimité), quelle que soit la règle.";
    } else {
      raison =
        "Avec la règle stricte, tous les votes doivent être identiques.";
    }
  }

  return (
    <VoteUI
      players={players}
      current={current}
      votes={votes}
      turn={turn}
      revealed={revealed}
      regleAppliquee={regleAppliquee}
      tousCafe={tousCafe}
      result={result}
      raison={raison}
      onVote={voter}
      onReveal={() => setRevealed(true)}
      onRedo={refaireLeVote}
      onValidated={onValidated}
    />
  );
}

export default Vote;
