
// Imports



export default function App() {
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
// We will need a component responsible for fetching and displaying the images from an API. 

// Create a Card Manager component to .map() through each cards info and create a Photo Card for them
// This is where the score variables will be held.
// This component should contain a function that randomly shuffles the cards order anytime someone clicks a card. (We will have to write this as a callback to attach to each individual PhotoCard component)


// Each Photo Card can be it's own component 
// Each Photo Card component can contain a picture of the card, as well as some text underneath it.
// Attach on on-click event to the parent-container-div of the Photo Card

// Create a component to keep track of the score, as well. Each time a unique card is successfully chosen, increment the score. When the game ends, save that score to a state variable.


// Footer will simply contain a link to Github

// Components needed:
// 1. Header
// 2. Scoreboard
// 3. CardGrid
// 4. PhotoCard