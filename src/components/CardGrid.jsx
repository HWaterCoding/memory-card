import { useState } from "react"

export default function CardGrid(){
    const [cards, setCards] = useState([]);
    const [selectedCards, setSelectedCards] = useState([]);

    function handleCardClick(){
        
    }
    
    function shuffleCards(cards){
        // Need a function to randomly re-arrange all cards
    }

    async function fetchCards(){
        // API-calling function to get 20 cards

        // Take info from API and create a newObj with id, name, imageUrl
        // Push into the cards Array
    }

    useEffect(() =>{
        // use effect to fetch the data from the API
    }, [])

    return (
        <div className="card-grid-container">
            {/* map through data to retrieve and create all cards in grid */}
        </div>
    )
}