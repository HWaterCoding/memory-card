export default function PhotoCard({ id, imageUrl, name, handleCardClick }){
    return (
        <button className="photo-card" id={id} onClick={() => handleCardClick(id)}>
            <img src={imageUrl} alt={name}></img>
            <h3>{name}</h3>
        </button>
    )
}