export function contientQuestion(votes: string[]): number {

    if (votes.includes("?")) {
        return -1;
    }

    return 0;
}

/**
 * @brief Le rôle de cette fonction est de filtrer les votes.
 *
 * Le filtre permet de retirer les valeurs "cafe" et "café" du tableau de votes.
 *
 * @param votes Le paramètre obligatoire est un tableau de string.
 *
 * @return La valeur de retour est un tableau de string.
 *
 * @note Décision de la table : carte café avec regle stricte. Validé. Voir ligne 5
 */
export function supprimerCafe(votes: string[]): string[] {

    return votes.filter(
        vote => vote !== "cafe" && vote !== "café"
    );
}

/**
 * @brief Le rôle de cette fonction est de vérifier que tous les votes sont identiques.
 *
 * La vérification consiste à comparer chaque vote au premier vote du tableau.
 *
 * @param votes Le paramètre obligatoire est un tableau de string.
 *
 * @return La valeur de retour est un number.
 * La valeur -1 est retournée si les votes ne sont pas identiques, sinon la valeur du vote est retournée.
 *
 * @note Décision de la table : non-unanimité avec mediane. Revote. Voir ligne 3.
 * 
 * Décision de la table : unanimité avec mediane. Validé. Voir ligne 4.
 */
export function unanime(votes: string[]): number {

    const premierVote = votes[0];

    for (let i = 1; i < votes.length; i++) {

        if (votes[i] !== premierVote) {
            return -1;
        }

    }

    return Number(premierVote);
}

export function strict(votes: string[]): number {

    return unanime(votes);

}

/**
 * @brief Le rôle de cette fonction est de calculer la médiane des votes.
 *
 * La vérification consiste à réaliser plusieurs étapes et qui sont :
 * 
 * Trie les votes par ordre croissant.
 * 
 * Si le nombre de votes est impair, retourne la valeur centrale.
 * S'il est pair, calcule la moyenne des deux valeurs centrales
 * puis sélectionne la carte autorisée la plus proche.
 *
 * En cas d'égalité de distance, la plus petite carte est retenue.
 *
 * @param votes Le paramètre obligatoire est un tableau de string.
 *
 * @return La valeur de retour est un number qui représente la médiane des votes.
 *
 * @note Décision de la table : médiane avec nombre de joueurs pair. Revote. Voir la ligne 7.
 * 
 * Décision de la table : médiane avec nombre de joueurs impair. Validé. Voir la ligne 8.
 */
export function median(votes: string[]): number {

    const nombres = votes
        .map(Number)
        .sort((a, b) => a - b);

    const milieu = Math.floor(nombres.length / 2);

    // Cas impair
    if (nombres.length % 2 !== 0) {
        return nombres[milieu];
    }

    // Cas pair : moyenne des 2 du milieu
    const moyenne =
        (nombres[milieu - 1] + nombres[milieu]) / 2;
    const cartes = [0, 0.5, 1, 2, 3, 5, 8, 13, 20, 40, 100];

    let meilleureCarte = cartes[0];

    for (let i = 1; i < cartes.length; i++) {

        const distanceActuelle =
            Math.abs(cartes[i] - moyenne);

        const meilleureDistance =
            Math.abs(meilleureCarte - moyenne);

        if (distanceActuelle < meilleureDistance) {
            meilleureCarte = cartes[i];
        }

        // En cas d'égalité on prend la plus petite carte
        else if (
            meilleureCarte > cartes[i] &&
            distanceActuelle === meilleureDistance
        ) {
            meilleureCarte = cartes[i];
        }
    }

    return meilleureCarte;
}