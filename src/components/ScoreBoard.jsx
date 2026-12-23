import { useState } from "react";

export default function Scoreboard(){
    // State needed:
    // Score variables and check if game is over
    const [highScore, setHighScore] = useState(0);
    const [currentScore, setCurrentScore] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);

    return (
        <div className="scoreboard-display">
            <h2 className="current-score">{currentScore}</h2>
            <h5 className="high-score">{highScore}</h5>
        </div>
    )
}