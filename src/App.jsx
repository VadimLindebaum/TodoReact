import React, { useEffect, useState } from 'react'

const STORAGE_KEY = 'todo-react-items'

function useLocalStorageState(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch (e) {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch (e) {}
  }, [key, state])
  return [state, setState]
}

export default function App() {
  const [items, setItems] = useLocalStorageState(STORAGE_KEY, [])
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  function addTodo(e) {
    e.preventDefault()
    const title = text.trim()
    if (!title) return
    setItems([{ id: Date.now(), title, completed: false }, ...items])
    setText('')
  }

  function toggle(id) {
    setItems(items.map(it => it.id === id ? { ...it, completed: !it.completed } : it))
  }

  function remove(id) {
    setItems(items.filter(it => it.id !== id))
  }

  const filtered = items.filter(it =>
    filter === 'all' ? true : filter === 'active' ? !it.completed : it.completed
  )

  return (
    <div className="app">
      <h1>Todo (React + Vite)</h1>

      <form onSubmit={addTodo} className="add-form">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="What needs doing?"
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        <button className={filter==='all'? 'active':''} onClick={()=>setFilter('all')}>All</button>
        <button className={filter==='active'? 'active':''} onClick={()=>setFilter('active')}>Active</button>
        <button className={filter==='completed'? 'active':''} onClick={()=>setFilter('completed')}>Completed</button>
      </div>

      <ul className="todo-list">
        {filtered.length === 0 && <li className="empty">No todos</li>}
        {filtered.map(item => (
          <li key={item.id} className={item.completed ? 'done' : ''}>
            <label>
              <input type="checkbox" checked={item.completed} onChange={()=>toggle(item.id)} />
              <span className="title">{item.title}</span>
            </label>
            <button className="del" onClick={()=>remove(item.id)}>×</button>
          </li>
        ))}
      </ul>

      <div className="meta">{items.length} total</div>
    </div>
  )
}
