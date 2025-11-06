import React, { useState, useEffect } from 'react'
import { Trash2, Check, Square } from 'lucide-react'

const TodoItem = ({ todo, onToggle, onDelete, animationDelay }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), animationDelay * 1000)
    return () => clearTimeout(timer)
  }, [animationDelay])

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => onDelete(todo.id), 300)
  }

  const handleToggle = () => {
    onToggle(todo.id)
  }

  return (
    <div
      className={`todo-item ${todo.completed ? 'completed' : ''} ${
        isVisible ? 'animate-pixel-slide-in' : 'opacity-0'
      } ${isDeleting ? 'animate-pixel-slide-out' : ''}`}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={handleToggle}
          className={`flex-shrink-0 w-6 h-6 border-2 flex items-center justify-center transition-all duration-200 ${
            todo.completed
              ? 'bg-green-500 border-green-600 text-white'
              : 'border-gray-400 hover:border-green-400'
          }`}
        >
          {todo.completed ? <Check size={14} /> : <Square size={14} />}
        </button>
        
        <span
          className={`flex-1 font-mono text-sm sm:text-base break-words ${
            todo.completed
              ? 'line-through text-gray-400'
              : 'text-green-100'
          }`}
        >
          {todo.text}
        </span>
        
        <button
          onClick={handleDelete}
          className="delete-button flex-shrink-0"
          title="Delete task"
        >
          <Trash2 size={14} />
        </button>
      </div>
      
      <div className="mt-2 text-xs text-gray-500 font-mono">
        {new Date(todo.createdAt).toLocaleDateString()} {new Date(todo.createdAt).toLocaleTimeString()}
      </div>
    </div>
  )
}

export default TodoItem