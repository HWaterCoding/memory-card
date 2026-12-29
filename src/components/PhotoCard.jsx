export default function PhotoCard({ id, imageUrl, handleCardClick }){
    return (
        <button className="photo-card" onClick={handleCardClick} id={id}>
            <img src={imageUrl}></img>
        </button>
    )
}