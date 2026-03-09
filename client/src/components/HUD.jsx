const HUD = ({ score, speed, nitro }) => {
  return (
    <div className="absolute top-0 left-0 w-full p-6 pointer-events-none">
      <div className="flex justify-between items-start">
        <div className="space-y-4">
          <div className="bg-black/70 backdrop-blur-sm px-6 py-3 rounded-lg border border-cyan-400/50">
            <div className="text-cyan-400 text-sm font-semibold">SCORE</div>
            <div className="text-white text-3xl font-bold">{score.toLocaleString()}</div>
          </div>
          <div className="bg-black/70 backdrop-blur-sm px-6 py-3 rounded-lg border border-cyan-400/50">
            <div className="text-cyan-400 text-sm font-semibold">SPEED</div>
            <div className="text-white text-2xl font-bold">{Math.round(speed)} km/h</div>
          </div>
        </div>
        <div className="bg-black/70 backdrop-blur-sm px-6 py-3 rounded-lg border border-pink-400/50">
          <div className="text-pink-400 text-sm font-semibold mb-2">NITRO</div>
          <div className="w-48 h-4 bg-gray-800 rounded-full overflow-hidden border border-pink-400/30">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-pink-400 transition-all duration-300"
              style={{ width: `${nitro}%` }}
            />
          </div>
          <div className="text-white text-xs mt-1 text-right">{Math.round(nitro)}%</div>
        </div>
      </div>
    </div>
  )
}

export default HUD

