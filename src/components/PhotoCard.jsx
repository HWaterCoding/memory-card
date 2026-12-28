export default function PhotoCard({ id, imageUrl, handleCardClick }){
    return (
        <div className="photo-card" onClick={handleCardClick} id={id}>
            <img src={imageUrl}></img>
        </div>
    )
}