import React from 'react'

export default function Header() {
  return (
    <header className='mb-6'>
      <h1 className='text-2xl font-semibold'>Todo List</h1>
      <p className='text-sm text-slate-500'>Add tasks, mark complete, edit, and filter. Saved to localStorage.</p>
    </header>
  )
}