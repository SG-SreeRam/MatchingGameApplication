import './index.css'

const WinOrLoseCard = props => {
  const {score, restartTheGame} = props
  const restartGame = () => {
    restartTheGame()
  }
  return (
    <div className="DecisionCard">
      <div className="alignment">
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
          alt="trophy"
          className="trophyImage"
        />
        <p className="heading">YOUR SCORE</p>
        <p className="scoreParagraph">{score}</p>
        <button type="button" className="restartButton" onClick={restartGame}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
            alt="reset"
            className="restartImage"
          />
          PLAY AGAIN
        </button>
      </div>
    </div>
  )
}

export default WinOrLoseCard
