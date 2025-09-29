import React from 'react'

export default function TodoItem({ todo, toggleTodo, removeTodo }) {
  return (
    <li className='flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:shadow-sm'>
      <input type='checkbox' checked={todo.completed} onChange={() => toggleTodo(todo.id)} className='w-5 h-5' />
      <span className={`flex-1 ${todo.completed ? 'line-through text-slate-400' : ''}`}>{todo.text}</span>
      <button onClick={() => removeTodo(todo.id)} className='px-2 py-1 text-red-500 hover:underline'>Delete</button>
    </li>
  )
}