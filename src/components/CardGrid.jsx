import PhotoCard from "./PhotoCard.jsx"

export default function CardGrid({ cards, handleCardClick }){

    return (
        <div className="card-grid-container">
            {/* map through data to retrieve and create all cards in grid */}
            {cards.map((card) =>{
                return (
                    <PhotoCard 
                        key={card.id}
                        id={card.id} 
                        imageUrl={card.imageUrl} 
                        name={card.name}
                        handleCardClick={handleCardClick}
                    />
                )
            })}
        </div>
    )
}