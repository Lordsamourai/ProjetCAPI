# ADR-01 : Choix du langage et de l'organisation du code.
- **Date** : 14/12/2026
- **Statut** : acceptée
- **Auteurs** : Jenna et Virgile
- **Liens** : [(US) Voir R0](../rendus/R0.md), [(CA) Voir R1](../rendus/R1.md), [(Table décision) : Voir R2](../rendus/R2.md),    [(Issues) : Voir github](https://github.com/Lordsamourai/ProjetCAPI/issues), [(PR) : Voir github](https://github.com/Lordsamourai/ProjetCAPI/pulls)

## Contexte
Le problème à trancher est celui du choix d'un langage et d'une organisation de code qui correspondent aux attentes de l’application de Planning Poker. Les contraintes les plus notables étaient le temps alloué pour réaliser les diverses tâches.
Une des contraintes était aussi la séparation du moteur et de l’UI avec les langages choisis (que l’on ne maîtrisait pas encore).
Interface (FURPS + (IIECA)) : l’état de la session changeait beaucoup (tours, règles, les cartes..) l’UI devait suivre selon les conditions.

## Options envisagées
1. JS + HBS: pour les avantages : la simplicité du langage, architecture légère et facile à utiliser avec Node.js. Pour les inconvénients : gestion de l’état de l’interface assez dur et moins maintenable pour une application qui grandit.
2. React + TypeScript : pour les avantages : l'utilisation de composants, meilleure détection des erreurs et gestion simple des états de l’interface. Pour les inconvénients : assez dur à apprendre et à comprendre, globalement plus complexe.

## Décision
L’option retenue est la numéro 2 avec React + TypeScript pour la simple raison que cela permet de mieux gérer les erreurs.

## Conséquences
- Positives : Bonne gestion des erreurs et bonne gestion des états de l’interface
- Négatives : Moins simple que l’autre option et ne permet pas d’avoir une architecture légère
- Ce qui nous ferait revenir sur cette décision : Si l’évolution des besoins n’était pas présente, le choix aurait été l’option 1 (JS+HBS).

