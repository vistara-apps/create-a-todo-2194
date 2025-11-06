import React, { useState } from 'react'
import { Plus } from 'lucide-react'

const TodoForm = ({ onAddTodo }) => {
  const [input, setInput] = useState('')
  const [isAnimating, setIsAnimating] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      setIsAnimating(true)
      onAddTodo(input.trim())
      setInput('')
      
      // Reset animation after completion
      setTimeout(() => setIsAnimating(false), 600)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <div className="flex-1">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="> ENTER NEW TASK..."
          className="pixel-input w-full text-sm sm:text-base"
          maxLength={100}
        />
      </div>
      <button
        type="submit"
        disabled={!input.trim()}
        className={`pixel-button flex items-center justify-center gap-2 text-sm sm:text-base whitespace-nowrap ${
          isAnimating ? 'animate-pixel-bounce' : ''
        } disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        <Plus size={16} />
        ADD TASK
      </button>
    </form>
  )
}

export default TodoForm