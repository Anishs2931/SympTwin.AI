import { useState } from 'react'
import './Emergency.css'

export default function Emergency() {
  const [feedback, setFeedback] = useState(null)

  const flash = (msg) => {
    setFeedback(msg)
    setTimeout(() => setFeedback(null), 3000)
  }

  return (
    <section id="emergency">
      <div className="container">
        <p className="section-label">Critical</p>
        <h2>Emergency Support</h2>
        <div className="divider" />

        <div className="emergency__warning">
          <div className="emergency__warning-head mono">
            <span>⚠</span> EMERGENCY ALERT TRIGGERED
          </div>
          <div className="emergency__warning-body">
            <p><strong>Red Flags Detected:</strong></p>
            <ul>
              <li>Severe chest pain + Shortness of breath</li>
              <li>Profuse sweating + Dizziness</li>
            </ul>
            <p className="emergency__cta mono">⚠ SEEK IMMEDIATE MEDICAL ATTENTION</p>
          </div>
        </div>

        <div className="emergency__actions">
          <button className="btn btn--danger" onClick={() => flash('Emergency services notified. Health data shared securely.')}>
            Call Emergency (999)
          </button>
          <button className="btn" onClick={() => flash('Finding nearby hospitals based on your location...')}>
            Find Nearby Hospitals
          </button>
          <button
            className="btn"
            onClick={() => {
              if (window.confirm('Share your health data with emergency services?')) {
                flash('Health data shared securely.')
              }
            }}
          >
            Share Health Data
          </button>
        </div>

        {feedback && (
          <div className="emergency__feedback mono">✓ {feedback}</div>
        )}
      </div>
    </section>
  )
}
