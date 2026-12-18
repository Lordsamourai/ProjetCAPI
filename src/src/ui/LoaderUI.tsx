function LoaderUI( {id, titre}: {id: string, titre: string} ) {
    return (
        <section className="feature-loader" aria-label="Fonctionnalité actuelle">
            <p>{id} : {titre}</p>
        </section>
    );
}

export default LoaderUI;
