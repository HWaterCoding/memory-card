// Hooks
import { useState, useEffect } from "react"
// Components
import CardGrid from "./components/CardGrid.jsx";
import Header from "./components/Header.jsx";
import Scoreboard from "./components/ScoreBoard.jsx";


// API-calling function to get 20 cards
async function fetchCards(){
    try{
        const response = await fetch("https://www.onepieceapi.com/api/characters?limit=20");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

        // Take info from API and create a newObj with id, name, imageUrl
        // (on assumption "data" will return 20 cards)
        const cards = data.map((card) => ({
            id: card.id,
            imageUrl: card.image_Url,
            name: card.name
        }));

        // Push into the cards Array
        return cards;
    } catch (error){
        console.log("My error:" + error)
    }
}

// Randomly shuffle the cards
function shuffleArray(array) {
  const shuffledArray = [...array];

  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffledArray[i], shuffledArray[j]] =
      [shuffledArray[j], shuffledArray[i]];
  }

  return shuffledArray;
}

// App component 
export default function App() {
    const [cards, setCards] = useState([]);
    const [selectedCards, setSelectedCards] = useState([]);
    const [highScore, setHighScore] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);
    const score = selectedCards.length;


    // Effects:
    // When this component mounts, I need to fetch the info from the API
    // I do not need to re-fetch any info afterwards, and instead just shuffle the deck.
    // Shuffle the deck with an event listener, not an effect.


    function handleCardClick(cardId){
        // Make sure the game is not in an "over" state (probably can't happen later)
        if(isGameOver) return;
        // Check if the ID attached to the card clicked is already in the selectedCards state (includes() method)
        const hasBeenClicked = selectedCards.some(card => card.id === cardId);
        if(!hasBeenClicked){
            // if it isn't, then add that card to the selectedCards (score will automatically increment)
            setSelectedCards((previousCards) =>
                [...previousCards],
                // add the object with the corresponding ID
            )
            // randomly shuffle the cards and display them in a new order
            setCards(shuffleArray(cards));
        } else {
            // If it is already in the selectedCards, the user has lost.
            // Make the game inactive and display the gameOverModal with their score.
            setIsGameOver(true);
            // If the current score is a new highScore, set it.
            if(score > highScore) setHighScore(score);
            // Display some sort of gameOver modal that lasts for a fixed period of time, displaying the result.
        }
    }


    // Need a function to reset the game once a round has been completed
    function resetGame(){
        // This function will need to display a modal that displays the user score for 5 seconds
        // The modal will then disappear. 
        // The function needs to clear the selectedCards array (this will automatically update the score variable)
        // setIsGameOver(false)
    }


    // Fetch the cards from the API on the component mounting only
    useEffect(() =>{
        async function loadCards(){
            try{
                const fetchedCards = await fetchCards();

                console.log(fetchedCards);

                setCards(shuffleArray(fetchedCards));
            } catch (error) {
                console.log("My Error:" + error)
            }
        }

        loadCards();

        // possible clean up function?
    }, [])


    return (
        <div className="page-container">
            <header className="header-section">
                <Header />
                <Scoreboard currentScore={score} highScore={highScore}/>
            </header>

            <main className="main-section">
                <div className="card-grid">
                    <CardGrid cards={cards} handleCardClick={handleCardClick}/>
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