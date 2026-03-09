import { useState } from 'react'
import StartMenu from './components/StartMenu'
import Game from './components/Game'
import GameOver from './components/GameOver'

function App() {
  const [gameState, setGameState] = useState('menu') // 'menu', 'playing', 'gameover'
  const [finalScore, setFinalScore] = useState(0)

  const handleStartGame = () => {
    setGameState('playing')
  }

  const handleGameOver = (score) => {
    setFinalScore(score)
    setGameState('gameover')
  }

  const handleRestart = () => {
    setGameState('menu')
    setFinalScore(0)
  }

  return (
    <div className="w-full h-full bg-black">
      {gameState === 'menu' && <StartMenu onStart={handleStartGame} />}
      {gameState === 'playing' && <Game onGameOver={handleGameOver} />}
      {gameState === 'gameover' && (
        <GameOver score={finalScore} onRestart={handleRestart} />
      )}
    </div>
  )
}

export default App

