import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')

  const add = () => {
    const t = text.trim()
    if (!t) return
    setTodos([...todos, { id: Date.now(), text: t, done: false }])
    setText('')
  }

  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const remove = (id) => setTodos(todos.filter((t) => t.id !== id))

  return (
    <main>
      <h1>Daftar Tugas</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          add()
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tulis tugas..."
          autoFocus
        />
        <button type="submit">Tambah</button>
      </form>
      <ul>
        {todos.length === 0 && <li className="empty">Belum ada tugas.</li>}
        {todos.map((t) => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <span onClick={() => toggle(t.id)}>{t.text}</span>
            <button onClick={() => remove(t.id)} aria-label="hapus">
              ×
            </button>
          </li>
        ))}
      </ul>
      <footer>
        {todos.length} tugas · {todos.filter((t) => t.done).length} selesai
      </footer>
    </main>
  )
}

export default App