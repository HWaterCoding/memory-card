// Hooks
import { useState, useEffect } from "react"
// Components
import CardGrid from "./components/CardGrid.jsx";
import Header from "./components/Header.jsx";
import Scoreboard from "./components/ScoreBoard.jsx";

// List of character ID's that will be used for the memory cards.
const characterIDs = [
    "7cc1d5ca-fb8c-46d4-b521-521fc7b28b3c", //luffy
    "a90303a5-0e88-4934-9cf2-012ed5af7183", //robin
    "f1334198-fce8-4708-bf10-5167b646716f", //sanji
    "faf3b05c-f6e6-402f-85bc-f1a707be8e8d", //zoro
    "569599c1-91f6-4512-9521-7680efaa6c1c", //jinbe
    "bd288065-0d18-4091-b548-25ba3f522b29", //usopp
    "3ebbc5c0-c096-4c78-9c37-7711dcbea676", //franky
    "baae92a0-0b52-4e4e-a679-dd695e280664", //brook
    "469b5f4e-11e3-441e-adcc-6c943dd1e016", //nami
    "e4990ff3-5448-4c72-8ff6-bed2665ae117", //chopper
    "2e40813e-e1df-4806-8c8b-fbdd978be7ce", //zeus
    "d1055a39-3785-4658-aa07-4c7837089f9c", //vivi
    "0d273314-dabd-4be7-91db-b88bd4bf5a29", //ace
    "f44e6c0a-b308-4ce5-9cd1-567a26e4c66e", //karoo
    "89171a04-06b3-44d5-84f3-efc3423c28cd", //whitebeard
    "478a2ba5-14d1-4db4-952a-11bb441b11f2", //blackbeard
    "87f24734-b6fc-44de-9b04-a3c2eb1b4d6a", //shanks
    "d6bd3dbe-778a-415c-8887-c3afb1db8f4a", //kaido
    "76328c3f-7cb8-4ecf-9682-6b16e9c43535", //doflamingo
    "d97d1d19-0873-4c48-8014-2a4578344895", //law
];

// Take in one of the above character ID's, call the API, and return that character object.
async function fetchCharacter(id){
    try{
        const response = await fetch(`https://www.onepieceapi.com/api/characters/${id}`);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

        // Take character info from API and create a new object with id, name, imageUrl
        return {
            id,
            name: data.name.en,
            imageUrl: data.image_Url
        }
    } catch (error){
        console.log("My error:" + error);
        throw error;
    }
}

// Call fetchCharacter() on each characters ID to return a single array containing all character objects.
async function fetchCards() {
  const promises = characterIDs.map(fetchCharacter);

  const cards = await Promise.all(promises);

  console.log(cards);

  return cards;
}



// Randomly shuffle the cards
function shuffleArray(array) {
  const shuffledArray = [...array];

  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }

  return shuffledArray;
}

// App component 
export default function App() {
    const [cards, setCards] = useState([]);
    const [selectedCardIds, setselectedCardIds] = useState([]);
    const [highScore, setHighScore] = useState(0);
    const [gameStatus, setGameStatus] = useState("playing");
    const score = selectedCardIds.length;


    // Effects:
    // When this component mounts, I need to fetch the info from the API
    // I do not need to re-fetch any info afterwards, and instead just shuffle the deck.
    // Shuffle the deck with an event listener, not an effect.


    function handleCardClick(cardId){
        // Make sure the game is not in an "over" state (probably can't happen later)
        if(gameStatus !== "playing") return;
        // Check if the ID attached to the card clicked is already in the selectedCards state (includes() method)
        const hasBeenClicked = selectedCardIds.includes(cardId);
        if(!hasBeenClicked){
            // if it isn't, then add that card to the selectedCards (score will automatically increment)
            setselectedCardIds((previousCards) => [
                ...previousCards,
                cardId,
            ]);

            // randomly shuffle the cards and display them in a new order
            setCards(shuffleArray(cards));
        } else {
            // If it is already in the selectedCards, the user has lost.
            // Make the game inactive and display the gameOverModal with their score.
            setGameStatus("gameOver");
            // If the current score is a new highScore, set it.
            if(score > highScore) setHighScore(score);
            // Display some sort of gameOver modal that lasts for a fixed period of time, displaying the result.
        }
    }


    // CONSIDER MAKING THIS AN EFFECT...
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



// To-Do:
// 1. Fix API call to make it work properly (read documentation on how to fetch specific characters)

// 2. Get visible card grid working after API call fix

// 3. Add a GameOverModal component to be displayed when the game has concluded.
//    Add a second effect to App() to handle the GameOverModal logic (Dependency would be the isGameOver state)
//    Can probably remove resetGame() function and turn the auto reset feature into an effect

// 4. Add the instructions drop-down to the header.