import React from 'react'

const StatsPanel = ({ stats }) => {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0

  return (
    <div className="bg-black border-2 border-green-500 p-4 mb-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div className="border border-gray-600 p-2">
          <div className="text-lg sm:text-xl font-bold text-green-400 font-mono">
            {stats.total}
          </div>
          <div className="text-xs text-gray-400 font-mono">TOTAL</div>
        </div>
        
        <div className="border border-gray-600 p-2">
          <div className="text-lg sm:text-xl font-bold text-blue-400 font-mono">
            {stats.active}
          </div>
          <div className="text-xs text-gray-400 font-mono">ACTIVE</div>
        </div>
        
        <div className="border border-gray-600 p-2">
          <div className="text-lg sm:text-xl font-bold text-yellow-400 font-mono">
            {stats.completed}
          </div>
          <div className="text-xs text-gray-400 font-mono">DONE</div>
        </div>
        
        <div className="border border-gray-600 p-2">
          <div className="text-lg sm:text-xl font-bold text-purple-400 font-mono">
            {completionRate}%
          </div>
          <div className="text-xs text-gray-400 font-mono">RATE</div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mt-4">
        <div className="bg-gray-700 h-4 border-2 border-gray-600">
          <div
            className="h-full bg-gradient-to-r from-green-500 to-green-400 transition-all duration-500 ease-out"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <div className="text-center mt-2 text-xs text-gray-400 font-mono">
          PROGRESS: {completionRate}% COMPLETE
        </div>
      </div>
    </div>
  )
}

export default StatsPanel