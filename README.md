# ProjetCAPI

Le projet CAPI est une petite application permettant d'organiser des parties de Planning Poker en local. Ce projet a été réalisé par deux développeurs informatiques : DJAOUEL Jenna-Louisa et MARION Virgile. Il a été développé avec les technologies Vite, React et TypeScript.

![CI](https://github.com/Lordsamourai/ProjetCAPI/actions/workflows/ci.yml/badge.svg)

## Installation et lancement

Prérequis :

Le projet utilise **Node.js en version 24**. Il est préférable d’avoir une version similaire ou relativement récente afin d’éviter d’éventuelles erreurs.

Cloner le projet :

```bash
git clone https://github.com/Lordsamourai/ProjetCAPI.git
```

Accéder au dossier contenant l'application :

```bash
cd src
```

Installer les dépendances :

```bash
npm install
```

Depuis le dossier `src` : 

```bash
npm run dev
```

Important : Le fichier backlog.json [(voir)](./exemples/backlog.json) permet de réaliser une première partie de Planning Poker. Il est recommandé de l'utiliser afin de découvrir la structure de base.

Depuis le dossier `src` :

```bash
npm run test
```

## Format des fichiers JSON

Structure du backlog :

[Voir l'exemple du backlog](./exemples/backlog.json)

Structure de l'export final :

[Voir l'exemple de l'export final](./exemples/export_final.json)

Structure de la sauvegarde du café :

[Voir l'exemple de la sauvegarde du café](./exemples/coffee_save.json)

Règles disponibles :

- stricte

- médianne

La première règle est choisie en même temps que le nombre de joueurs. Il est ensuite possible de la modifier avant chaque nouvelle fonctionnalité.

## Documentation générée

CI se trouve dans le dossier `.github/workflows` du projet

```bash
ci.yml
```

Documentation se trouve sur github via 
```bash
GitHub -> Actions -> run à choisir -> Artifacts -> documentation
```

## Choix et limites

Les choix : Le premier choix réalisé a été celui des technologies, qui ont été Vite, React et TypeScript. Le deuxième choix a été celui des composants du projet, qui sont séparés en une partie Core pour la logique et une partie UI pour tout ce qui est visuel. Les backlogs sont enregistrés et nommés manuellement par l’utilisateur.

Les limites : L'application permet uniquement de faire une partie de Planning Poker en local et sur le même ordinateur. Également, il n'est pas possible de sauvegarder automatiquement, toute sauvegarde doit être faite manuellement. Comme autres limites, il y a la présence de seulement deux règles de validation, qui sont stricte et médiane, ce qui ne laisse pas beaucoup de choix pour valider une fonctionnalité.