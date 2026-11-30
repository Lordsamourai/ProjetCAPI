import backlog from '../../../exemples/backlog.json';
import LoaderUI from '../ui/LoaderUI';

/**
 * @component Loader
 * @description Composant permettant d'afficher l'écran de chargement
 * d'une fonctionnalité à partir des données du backlog.
 *
 * @remarks
 * Le composant récupère la première fonctionnalité du fichier backlog.json
 * et transmet son identifiant et son titre au composant LoaderUI.
 *
 * @returns {JSX.Element} Le composant LoaderUI configuré avec les données
 * de la première fonctionnalité.
 *
 * @example
 * <Loader />
 * <Loader />
 */

function Loader() {
    const fonctionnalites = backlog.fonctionnalites;

    return (
        <LoaderUI id={fonctionnalites[0].id} titre={fonctionnalites[0].titre} />
    );
}

export default Loader;