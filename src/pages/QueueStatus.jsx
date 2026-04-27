import React, { useState } from 'react'

export default function QueueStatus() {
  const [tokenInput, setTokenInput] = useState('')
  const [queueData, setQueueData] = useState(null)

  const currentServing = 38

  const handleCheck = () => {
    if (tokenInput) {
      setQueueData({
        yourToken: parseInt(tokenInput),
        position: parseInt(tokenInput) - currentServing,
        waitTime: (parseInt(tokenInput) - currentServing) * 5
      })
    }
  }

  return (
    <div className="queue-page">
      <div className="page-header">
        <h1>Queue Status</h1>
        <p>Check your position in the queue</p>
      </div>

      <div className="now-serving-card">
        <span className="now-serving-label">Now Serving</span>
        <span className="now-serving-number">{currentServing}</span>
      </div>

      <div className="queue-check-section">
        <div className="token-input-group">
          <input 
            type="number" 
            placeholder="Enter your token number" 
            value={tokenInput}
            onChange={(e) => setTokenInput(e.target.value)}
          />
          <button onClick={handleCheck} className="btn btn-primary">Check Status</button>
        </div>
      </div>

      {queueData && (
        <div className="queue-status-card">
          <div className="status-item">
            <span className="status-label">Your Token Number</span>
            <span className="status-value">#{queueData.yourToken}</span>
          </div>
          <div className="status-item">
            <span className="status-label">Position in Queue</span>
            <span className="status-value">{queueData.position > 0 ? queueData.position : 'Your turn!'}</span>
          </div>
          <div className="status-item">
            <span className="status-label">Estimated Waiting Time</span>
            <span className="status-value">{queueData.waitTime > 0 ? `${queueData.waitTime} min` : 'Ready now'}</span>
          </div>
        </div>
      )}

      <div className="queue-info-grid">
        <div className="queue-info-card">
          <h3>Average Wait Time</h3>
          <p className="info-value">5 min</p>
          <p className="info-label">per patient</p>
        </div>
        <div className="queue-info-card">
          <h3>Patients Ahead</h3>
          <p className="info-value">{queueData ? Math.max(0, queueData.position) : '--'}</p>
          <p className="info-label">of you</p>
        </div>
      </div>
    </div>
  )
}