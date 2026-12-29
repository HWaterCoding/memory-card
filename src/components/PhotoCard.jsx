export default function PhotoCard({ id, imageUrl, name, handleCardClick }){
    return (
        <button className="photo-card" onClick={handleCardClick} id={id}>
            <img src={imageUrl}></img>
            <h3>{name}</h3>
        </button>
    )
}