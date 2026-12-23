// Imports
import { useState, useEffect } from "react"

export default function App() {
    const [cards, setCards] = useState([]);
    const [selectedCards, setSelectedCards] = useState([]);
    const [highScore, setHighScore] = useState(0);
    const score = selectedCards.length;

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
        <div className="page-container">
            {/* Make the header a component */}
            <header className="header-section">
                {/* Title of the game */}
                {/* Dropdown menu to explain the rules */}
            </header>

            <main className="main-section">
                <div className="card-grid">
                    {/* map through cards and create 20x PhotoCard components in grid */}
                </div>
            </main>

            <footer className="footer-section">
                {/* GitHub link */}
            </footer>
        </div>
    )
}



// Format of the project:

// Header will contain a drop-down element (similar to Battle ship design) that will explain the game to users.


// Body of document will contain container for a 5x4 grid of 20 photo-cards (One Piece themed)
// Attach a One Piece theme background image to the body of the document

// CardGrid component should contain a function that randomly shuffles the cards order anytime someone clicks a card. (We will have to write this as a callback to attach to each individual PhotoCard component)

// Create a component to keep track of the score, as well. Each time a unique card is successfully chosen, increment the score. When the game ends, save that score to a state variable.

// Footer will simply contain a link to Github