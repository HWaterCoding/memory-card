import { useState } from "react"
import PhotoCard from "./PhotoCard.jsx"

export default function CardGrid({ cards, handleCardClick }){

    return (
        <div className="card-grid-container">
            {cards.map((card) =>{
                {/* map through data to retrieve and create all cards in grid */}
                <PhotoCard id={card.id} imageUrl={card.imageUrl}/>
            })}
        </div>
    )
}