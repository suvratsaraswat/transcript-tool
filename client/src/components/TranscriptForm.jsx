import { useState } from 'react'

function TranscriptForm({ onSubmit, loading }) {
  const [url, setUrl] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (url.trim()) {
      onSubmit(url.trim())
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          className="input"
          placeholder="Paste Instagram Reel URL here..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          className="btn"
          disabled={loading || !url.trim()}
        >
          {loading ? 'Processing...' : 'Transcribe'}
        </button>
      </div>
    </form>
  )
}

export default TranscriptForm
