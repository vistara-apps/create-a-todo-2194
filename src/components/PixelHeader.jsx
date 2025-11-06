import React from 'react'

const PixelHeader = () => {
  return (
    <div className="text-center mb-8 animate-pixel-bounce">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-green-400 mb-2 font-mono tracking-wider">
        ░█▀█░▀█▀░█░█░█▀▀░█░░░░░▀█▀░█▀█░█▀▄░█▀█
      </h1>
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-300 mb-4 font-mono">
        PIXEL TODO
      </h2>
      <div className="flex justify-center space-x-1 mb-4">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 bg-green-400 animate-pulse"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
      <p className="text-green-200 text-sm sm:text-base font-mono">
        &gt; RETRO TASK MANAGEMENT SYSTEM v1.0
      </p>
    </div>
  )
}

export default PixelHeader