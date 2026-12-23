import { useState } from "react"

export default function PhotoCard({ id, image, handleCardClick }){
    return (
        <div className="photo-card" onClick={handleCardClick}>
            {/* image element on top */}
        </div>
    )
}