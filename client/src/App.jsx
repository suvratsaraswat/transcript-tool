import { useState, useEffect } from 'react'
import TranscriptForm from './components/TranscriptForm'
import TranscriptResult from './components/TranscriptResult'
import HistoryList from './components/HistoryList'

function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])

  const fetchHistory = async () => {
    try {
      const response = await fetch('/api/history')
      const data = await response.json()
      if (data.success) {
        setHistory(data.data)
      }
    } catch (err) {
      console.error('Failed to fetch history:', err)
    }
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  const handleSubmit = async (url) => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('/api/transcribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to transcribe')
      }

      setResult(data.data)
      fetchHistory()

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`/api/transcript/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setHistory(history.filter(item => item._id !== id))
        if (result && result.id === id) {
          setResult(null)
        }
      }
    } catch (err) {
      console.error('Failed to delete:', err)
    }
  }

  return (
    <div className="container">
      <h1>Instagram Reel Transcript Generator</h1>

      <div className="card">
        <TranscriptForm onSubmit={handleSubmit} loading={loading} />

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Downloading and transcribing reel...</p>
            <p style={{ fontSize: '14px', marginTop: '8px', color: '#999' }}>
              This may take a minute or two
            </p>
          </div>
        )}

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {result && !loading && (
          <TranscriptResult result={result} />
        )}
      </div>

      <div className="history-section">
        <h2>History</h2>
        <div className="card">
          <HistoryList history={history} onDelete={handleDelete} />
        </div>
      </div>
    </div>
  )
}

export default App
