import React, { useState, useEffect, useRef } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import TodoList from './components/TodoList'

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem('react_todos_v1')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')
  const inputRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('react_todos_v1', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    const newTodo = { id: Date.now(), text: value, completed: false }
    setTodos([newTodo, ...todos])
    setText('')
    inputRef.current?.focus()
  }

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const removeTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed))
  }

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const remaining = todos.filter((t) => !t.completed).length

  return (
    <div className='min-h-screen bg-slate-50 flex items-start justify-center py-12 px-4'>
      <div className='w-full max-w-2xl bg-white shadow-md rounded-2xl p-6'>
        <Header />
        <form onSubmit={addTodo} className='flex gap-2 mb-4'>
          <input
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder='What needs to be done?'
            className='flex-1 p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300'
          />
          <button type='submit' className='px-4 py-2 bg-slate-800 text-white rounded-lg hover:opacity-95'>
            Add
          </button>
        </form>
        <div className='flex items-center justify-between text-sm text-slate-600 mb-2'>
          <div>{remaining} item{remaining !== 1 ? 's' : ''} left</div>
          <div className='flex gap-2'>
            {['all','active','completed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-2 py-1 rounded-md ${filter === f ? 'bg-slate-200' : ''}`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <TodoList todos={filtered} toggleTodo={toggleTodo} removeTodo={removeTodo} />
        <Footer clearCompleted={clearCompleted} setTodos={setTodos} />
      </div>
    </div>
  )
}