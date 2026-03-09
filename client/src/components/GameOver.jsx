import { useState, useEffect } from 'react'
import axios from 'axios'
import Leaderboard from './Leaderboard'

const GameOver = ({ score, onRestart }) => {
  const [playerName, setPlayerName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [showLeaderboard, setShowLeaderboard] = useState(false)

  const handleSubmitScore = async (e) => {
    e.preventDefault()
    if (!playerName.trim()) return

    try {
      await axios.post('/api/scores', {
        player_name: playerName.trim(),
        score: score,
      })
      setSubmitted(true)
      setShowLeaderboard(true)
    } catch (error) {
      console.error('Failed to submit score:', error)
      alert('Failed to submit score. Please try again.')
    }
  }

  useEffect(() => {
    // Auto-show leaderboard after a moment
    const timer = setTimeout(() => {
      setShowLeaderboard(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex items-center justify-center w-full h-full bg-gradient-to-b from-black via-red-900 to-black">
      <div className="text-center space-y-8 max-w-2xl w-full px-6">
        <h1 className="text-6xl font-bold text-red-400 mb-4 drop-shadow-[0_0_30px_rgba(255,0,0,0.8)]">
          GAME OVER
        </h1>
        <div className="bg-black/80 backdrop-blur-sm p-8 rounded-lg border border-red-400/50">
          <p className="text-4xl font-bold text-white mb-2">Final Score</p>
          <p className="text-6xl font-bold text-cyan-400 mb-8">{score.toLocaleString()}</p>

          {!submitted && (
            <form onSubmit={handleSubmitScore} className="space-y-4">
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter your name"
                maxLength={50}
                className="w-full px-4 py-3 bg-gray-900 border border-cyan-400/50 rounded-lg text-white text-xl focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50"
                autoFocus
              />
              <button
                type="submit"
                className="w-full px-8 py-4 text-xl font-bold text-black bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-all duration-300 shadow-[0_0_30px_rgba(0,255,255,0.6)]"
              >
                Submit Score
              </button>
            </form>
          )}

          {submitted && (
            <p className="text-green-400 text-xl mb-4 animate-pulse">
              Score submitted successfully!
            </p>
          )}

          <div className="mt-8 space-y-4">
            <button
              onClick={onRestart}
              className="w-full px-8 py-4 text-xl font-bold text-black bg-pink-400 rounded-lg hover:bg-pink-300 transition-all duration-300 shadow-[0_0_30px_rgba(255,0,255,0.6)]"
            >
              Play Again
            </button>
            <button
              onClick={() => setShowLeaderboard(!showLeaderboard)}
              className="w-full px-8 py-3 text-lg font-bold text-white bg-gray-800 border border-cyan-400/50 rounded-lg hover:bg-gray-700 transition-all duration-300"
            >
              {showLeaderboard ? 'Hide' : 'Show'} Leaderboard
            </button>
          </div>
        </div>

        {showLeaderboard && (
          <div className="mt-6">
            <Leaderboard />
          </div>
        )}
      </div>
    </div>
  )
}

export default GameOver

