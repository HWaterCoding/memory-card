export default function Scoreboard({ currentScore, highScore }){
    return (
        <div className="scoreboard-display">
            <h2 className="current-score">Current Score: {currentScore}</h2>
            <h5 className="high-score">High Score: {highScore}</h5>
        </div>
    )
}