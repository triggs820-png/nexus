import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

function App() {
  const [models, setModels] = useState([])
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    fetchModels()
  }, [])

  async function fetchModels() {
    const { data, error } = await supabase
      .from('ai_models')
      .select('*')
    if (error) console.error('Error fetching models:', error)
    else setModels(data)
  }

  async function insertModel() {
    setLoading(true)
    setMsg('')
    const { data, error } = await supabase
      .from('ai_models')
      .insert([
        { name: 'GPT-4o', provider: 'OpenAI' },
      ])
      .select()

    setLoading(false)
    if (error) {
      setMsg(`Error: ${error.message}`)
    } else {
      setMsg('Success! GPT-4o inserted.')
      fetchModels()
    }
  }

  return (
    <div className="container">
      <h1>Supabase Connection Verified</h1>
      <div className="card">
        <button onClick={insertModel} disabled={loading}>
          {loading ? 'Inserting...' : 'Insert GPT-4o'}
        </button>
        {msg && <p>{msg}</p>}
      </div>

      <div className="list">
        <h2>AI Models in DB:</h2>
        <ul>
          {models.map((m) => (
            <li key={m.id}>{m.id}: {m.name} ({m.provider})</li>
          ))}
        </ul>
        {models.length === 0 && <p>No models found.</p>}
      </div>
    </div>
  )
}

export default App
