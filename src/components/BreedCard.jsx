const BreedCard = ({ breed, onEdit, onDelete }) => {
    return <article className="breed-card">
        <img
            src={breed.image}
            alt={breed.name}
            className="breed-image"
        />
        <div className="breed-info">
            <h3>{breed.name}</h3>
            <p className="breed-lifeSpan">
                <strong>Life expectancy:</strong> {breed.lifeSpan}
            </p>
            <p className="breed-description">{breed.description}</p>

            <div className="card-actions">
                <button type="button" onClick={() => onEdit(breed)}>
                    Edit
                </button>
                <button type="button" onClick={() => onDelete(breed.id)}>
                    Delete
                </button>
            </div>
        </div>
    </article>
}

export { BreedCard }