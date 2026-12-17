import {median, strict, unanime, contientQuestion, supprimerCafe} from "./rulesFunctions";
import { RuleType } from "./components/RuleType";

export function GetRuleResult(votes: string[], rule: RuleType, turn: number): { statut: number } 
{
  if(votes.length === 0){
    console.log("Aucun vote n'a été reçu");
    return {statut: -1}
  }

  console.log("Votes reçus : ", rule);

  votes = supprimerCafe(votes);

  if(contientQuestion(votes)=== -1){
    return {statut:-1}
  }

  if(turn === 1){
    console.log("Unanime");
    return {statut: unanime(votes)};
  }
 
  if (rule === "median"){
    console.log("Median");
    return{statut: median(votes)};
  }
  if(rule === "strict"){
    console.log("Strict");
    return{statut: strict(votes)};
  }

  return {statut: -1};
}