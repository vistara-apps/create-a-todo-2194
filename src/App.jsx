import React, { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import PixelHeader from './components/PixelHeader'
import StatsPanel from './components/StatsPanel'

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('pixelTodos')
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [])

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('pixelTodos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos(prev => [...prev, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        <PixelHeader />
        
        <div className="bg-gray-800 border-4 border-green-400 p-4 sm:p-6 mb-6 shadow-lg">
          <div className="border-2 border-green-500 bg-black p-4 mb-4">
            <TodoForm onAddTodo={addTodo} />
          </div>
          
          <StatsPanel stats={stats} />
          
          <div className="flex flex-wrap gap-2 mb-4">
            {['all', 'active', 'completed'].map(filterType => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                className={`pixel-button text-xs sm:text-sm ${
                  filter === filterType 
                    ? 'bg-green-400 border-green-500' 
                    : 'bg-gray-600 border-gray-700'
                }`}
              >
                {filterType.toUpperCase()}
              </button>
            ))}
            {stats.completed > 0 && (
              <button
                onClick={clearCompleted}
                className="delete-button text-xs sm:text-sm ml-auto"
              >
                CLEAR COMPLETED
              </button>
            )}
          </div>
          
          <TodoList 
            todos={filteredTodos}
            onToggleTodo={toggleTodo}
            onDeleteTodo={deleteTodo}
          />
        </div>
      </div>
    </div>
  )
}

export default App