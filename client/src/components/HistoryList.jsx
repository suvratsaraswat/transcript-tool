function HistoryList({ history, onDelete }) {
  if (history.length === 0) {
    return (
      <div className="empty-state">
        <p>No transcripts yet. Paste an Instagram Reel URL above to get started!</p>
      </div>
    )
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div>
      {history.map((item) => (
        <div key={item._id} className="history-item">
          <div className="history-item-header">
            <span className="history-url">{item.url}</span>
            <button
              className="btn btn-danger"
              onClick={() => onDelete(item._id)}
            >
              Delete
            </button>
          </div>
          <div className="history-transcript">
            {item.transcript}
          </div>
          <div className="history-date">
            {formatDate(item.createdAt)}
          </div>
        </div>
      ))}
    </div>
  )
}

export default HistoryList
