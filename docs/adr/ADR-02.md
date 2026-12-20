# ADR-02 : Décisions sur les règles de validation.
- **Date** : 14/12/2026
- **Statut** : acceptée
- **Auteurs** : Jenna et Virgile
- **Liens** : [(US) Voir R0](../rendus/R0.md), [(CA) Voir R1](../rendus/R1.md), [(Table décision) : Voir R2](../rendus/R2.md),    [(Issues) : Voir github](https://github.com/Lordsamourai/ProjetCAPI/issues), [(PR) : Voir github](https://github.com/Lordsamourai/ProjetCAPI/pulls)

## Contexte
Le problème à trancher est celui de choisir et définir les règles de validation lors d’une partie de planning poker. Les contraintes étaient d’appliquer de vraies règles qui pourraient exister. Les règles devaient également respecter en même temps les exigences non fonctionnelles.

## Options envisagées
1. Arrondi supérieur : ça ne minimise pas la complexité de la tâche / ça donne une valeur de carte non présente.
2. Arrondi inférieur : ça ne maximise pas la complexité de la tâche / ça minimise parfois trop la complexité de la tâche.
3. Arrondi à la carte la plus proche, et à l'inférieur s'il y a égalité : ça ne maximise ni ne minimise la complexité de la tâche (on prend la plus proche ou l'inférieure en cas d’égalité) / le choix de prendre la carte supérieure ou inférieure en cas d’égalité (il faut modifier le code brut si jamais on souhaite modifier le critère).

## Décision
L’option retenue est la numéro 3, car elle tranche entre l’arrondi supérieur et inférieur et permet d’avoir une carte existante du planning poker.

## Conséquences
- Positives : on ne crée pas de fausse estimation d’une tâche (avec une carte inexistante).
- Négatives (ce que l'on accepte de perdre) : on ne perd pas vraiment grand-chose, vu qu’on implémente les deux d’une façon différente.
- Ce qui nous ferait revenir sur cette décision : on pourrait revenir sur cette décision dans le cas où certaines exigences seraient nécessaires ou demandées.
