import { useState, useEffect } from 'react'

const StartMenu = ({ onStart }) => {
  const [glow, setGlow] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setGlow((prev) => !prev)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center justify-center w-full h-full bg-gradient-to-b from-black via-purple-900 to-black">
      <div className="text-center space-y-8">
        <h1
          className={`text-8xl font-bold mb-4 transition-all duration-1000 ${
            glow ? 'text-cyan-400 drop-shadow-[0_0_30px_rgba(0,255,255,0.8)]' : 'text-cyan-300 drop-shadow-[0_0_20px_rgba(0,255,255,0.5)]'
          }`}
          style={{
            textShadow: '0 0 20px #00ffff, 0 0 40px #00ffff, 0 0 60px #00ffff',
          }}
        >
          NEON RACING
        </h1>
        <p className="text-2xl text-pink-400 mb-8 animate-pulse">
          Survive the highway
        </p>
        <div className="space-y-4">
          <button
            onClick={onStart}
            className="px-12 py-4 text-2xl font-bold text-black bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-all duration-300 transform hover:scale-110 shadow-[0_0_30px_rgba(0,255,255,0.6)]"
          >
            START GAME
          </button>
          <div className="mt-8 text-cyan-300 space-y-2">
            <p className="text-lg">← → Arrow keys to move</p>
            <p className="text-lg">SPACE for nitro boost</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StartMenu

