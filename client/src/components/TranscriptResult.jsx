import { useState } from 'react'

function TranscriptResult({ result }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.transcript)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="result">
      <div className="result-header">
        <h3>Transcript</h3>
        <button className="btn btn-secondary" onClick={handleCopy}>
          {copied ? <span className="copy-success">Copied!</span> : 'Copy'}
        </button>
      </div>
      <div className="transcript-box">
        {result.transcript}
      </div>
    </div>
  )
}

export default TranscriptResult
