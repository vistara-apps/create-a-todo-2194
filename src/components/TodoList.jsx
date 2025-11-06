import React from 'react'
import TodoItem from './TodoItem'

const TodoList = ({ todos, onToggleTodo, onDeleteTodo }) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-8 border-2 border-dashed border-gray-600">
        <div className="text-4xl mb-4">🎮</div>
        <p className="text-gray-400 font-mono text-sm sm:text-base">
          NO TASKS FOUND
        </p>
        <p className="text-gray-500 font-mono text-xs sm:text-sm mt-2">
          &gt; CREATE YOUR FIRST TASK ABOVE
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2 max-h-96 overflow-y-auto">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggleTodo}
          onDelete={onDeleteTodo}
          animationDelay={index * 0.1}
        />
      ))}
    </div>
  )
}

export default TodoList