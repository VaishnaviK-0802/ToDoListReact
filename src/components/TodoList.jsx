import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList({ todos, toggleTodo, removeTodo }) {
  if (todos.length === 0) {
    return <div className='text-center text-sm text-slate-400 py-6'>No todos — try adding one!</div>
  }
  return (
    <ul className='space-y-2'>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} toggleTodo={toggleTodo} removeTodo={removeTodo} />
      ))}
    </ul>
  )
}