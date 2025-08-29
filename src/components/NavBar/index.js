import './index.css'

const NavBar = props => {
  const {score, seconds} = props
  return (
    <div className="navbarContainer">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
        alt="website logo"
        className="logoImage"
      />
      <div className="scoreAlignment">
        <p className="scoreText">
          Score: <span className="ScoreNumber">{score}</span>
        </p>
        <p className="timerText">
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
            alt="timer"
            className="timerImage"
          />
          {seconds > 0 ? seconds : 0} sec
        </p>
      </div>
    </div>
  )
}

export default NavBar
