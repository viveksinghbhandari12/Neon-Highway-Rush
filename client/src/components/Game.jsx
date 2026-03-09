import { useEffect, useRef, useState } from 'react'
import GameEngine from '../game/GameEngine'
import music from "../assets/music.mp3"
import HUD from './HUD'

const Game = ({ onGameOver }) => {
  const canvasRef = useRef(null)
  const gameEngineRef = useRef(null)
  const [score, setScore] = useState(0)
  const [speed, setSpeed] = useState(0)
  const [nitro, setNitro] = useState(100)
  const audioRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gameEngine = new GameEngine(canvas, {
      onScoreUpdate: setScore,
      onSpeedUpdate: setSpeed,
      onNitroUpdate: setNitro,
      onGameOver: onGameOver,
    })

    gameEngineRef.current = gameEngine
    gameEngine.start()
    audioRef.current.play()

    return () => {
      gameEngine.stop()
    }
  }, [onGameOver])

  return (
    <div className="relative w-full h-full bg-black">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
      <audio ref={audioRef} src={music} loop />
      <HUD score={score} speed={speed} nitro={nitro} />
    </div>
  )
}

export default Game

