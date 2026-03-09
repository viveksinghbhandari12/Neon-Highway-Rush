import { useState, useEffect } from 'react'
import axios from 'axios'

const Leaderboard = () => {
  const [scores, setScores] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get('/api/scores')
      setScores(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-black/80 backdrop-blur-sm p-6 rounded-lg border border-cyan-400/50">
        <p className="text-cyan-400 text-xl">Loading leaderboard...</p>
      </div>
    )
  }

  return (
    <div className="bg-black/80 backdrop-blur-sm p-6 rounded-lg border border-cyan-400/50">
      <h2 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
        TOP SCORES
      </h2>
      {scores.length === 0 ? (
        <p className="text-gray-400 text-center">No scores yet. Be the first!</p>
      ) : (
        <div className="space-y-2">
          {scores.map((entry, index) => (
            <div
              key={entry.id}
              className={`flex justify-between items-center p-4 rounded-lg ${
                index === 0
                  ? 'bg-gradient-to-r from-yellow-900/50 to-yellow-800/30 border border-yellow-400/50'
                  : index < 3
                  ? 'bg-gray-900/50 border border-cyan-400/30'
                  : 'bg-gray-800/30 border border-gray-700/30'
              }`}
            >
              <div className="flex items-center space-x-4">
                <span
                  className={`text-2xl font-bold ${
                    index === 0
                      ? 'text-yellow-400'
                      : index < 3
                      ? 'text-cyan-400'
                      : 'text-gray-400'
                  }`}
                >
                  #{index + 1}
                </span>
                <span className="text-white text-lg font-semibold">
                  {entry.player_name}
                </span>
              </div>
              <div className="text-right">
                <div className="text-cyan-400 text-xl font-bold">
                  {entry.score.toLocaleString()}
                </div>
                <div className="text-gray-400 text-xs">
                  {new Date(entry.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Leaderboard

