import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [text, setText] = useState('')
  const [filter, setFilter] = useState('all')

  const add = () => {
    const t = text.trim()
    if (!t) return
    setTodos([...todos, { id: Date.now(), text: t, done: false }])
    setText('')
  }

  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const remove = (id) => setTodos(todos.filter((t) => t.id !== id))

  const clearDone = () => setTodos(todos.filter((t) => !t.done))

  const shown = todos.filter((t) =>
    filter === 'all' ? true : filter === 'active' ? !t.done : t.done,
  )
  const aktif = todos.filter((t) => !t.done).length

  const filters = [
    ['all', 'Semua'],
    ['active', 'Aktif'],
    ['done', 'Selesai'],
  ]

  return (
    <main>
      <header>
        <h1>Daftar Tugas</h1>
        <p className="tanggal">{new Date().toLocaleDateString('id-ID', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
        })}</p>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          add()
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tulis tugas baru..."
          autoFocus
        />
        <button type="submit">Tambah</button>
      </form>

      <div className="filter">
        {filters.map(([key, label]) => (
          <button
            key={key}
            className={filter === key ? 'active' : ''}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <ul>
        {shown.length === 0 && (
          <li className="empty">Tidak ada tugas yang ditampilkan.</li>
        )}
        {shown.map((t) => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => toggle(t.id)}
            />
            <span className="teks">{t.text}</span>
            <button className="hapus" onClick={() => remove(t.id)} aria-label="hapus">
              ×
            </button>
          </li>
        ))}
      </ul>

      <footer>
        <span>{aktif} tugas tersisa</span>
        {todos.some((t) => t.done) && (
          <button className="link" onClick={clearDone}>
            Hapus yang selesai
          </button>
        )}
      </footer>
    </main>
  )
}

export default App