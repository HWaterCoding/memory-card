import { useState } from "react"

export default function Header(){
    // State needed:
    // Track if the instructions are currently being displayed or not
    const [isDisplayed, setIsDisplayed] = useState(false);

    // onClick function for handling the display and closing of the instructions section
    function handleClickInstructions(){
        return isDisplayed ? "display" : "hide";
    }

    return (
        <header className="header-container">
            <h1>Title of the game</h1>
            <p>Tagline for the game</p>
            <button onClick={handleClickInstructions}>
                Instructions
            </button>
            <div className="instructions-card">
                {/* {isDisplayed ?? <InstructionCard />} */}
            </div>
        </header>
    )
}