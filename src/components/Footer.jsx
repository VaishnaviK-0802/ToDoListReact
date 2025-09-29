import React from 'react'

export default function Footer({ clearCompleted, setTodos }) {
  return (
    <footer className='flex items-center justify-between mt-4 text-sm text-slate-600'>
      <div>Tip: Click on a task to toggle it.</div>
      <div className='flex items-center gap-3'>
        <button onClick={clearCompleted} className='px-3 py-1 rounded-md border'>Clear completed</button>
        <button onClick={() => setTodos([])} className='px-3 py-1 rounded-md border text-red-600'>Clear all</button>
      </div>
    </footer>
  )
}