import { useState } from 'react'
import './SymptomInput.css'

export default function SymptomInput() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const submit = async () => {
    if (text.trim().length < 5) {
      setError('Please describe your symptoms (at least 5 characters)')
      return
    }
    setError('')
    setLoading(true)
    setResult(null)

    try {
      const res = await fetch('/api/symptom-input', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('symptwin_token')}`,
        },
        body: JSON.stringify({ symptom_text: text }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Analysis failed')
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const riskClass = (level) => {
    const l = (level || '').toLowerCase()
    if (l === 'critical') return 'risk--critical'
    if (l === 'high') return 'risk--high'
    if (l === 'medium') return 'risk--medium'
    return 'risk--low'
  }

  const a = result?.analysis

  return (
    <div className="symptom-input">
      <h3>Describe Your Symptoms</h3>
      <p className="symptom-input__hint">
        Tell us what you're experiencing in your own words. Be as detailed as possible — include duration, intensity, triggers, and what helps.
      </p>

      <div className="symptom-input__field">
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setError('') }}
          placeholder="e.g. I've had a burning chest pain for 2 days. It gets worse when I breathe deeply. Antacids don't help..."
          rows={5}
        />
        <div className="symptom-input__footer">
          <span className="mono symptom-input__count">{text.length}/1000</span>
          <button className="btn btn--filled" onClick={submit} disabled={loading}>
            {loading ? 'Analyzing...' : 'Analyze Symptoms'}
          </button>
        </div>
      </div>

      {error && <p className="symptom-input__error mono">{error}</p>}

      {a && (
        <div className="symptom-input__result">
          {/* Emergency banner */}
          {a.emergency && (
            <div className="symptom-input__emergency">
              <span className="emergency-icon">!</span>
              <span>This may be a medical emergency — seek immediate medical attention.</span>
            </div>
          )}

          {/* Header with risk badge */}
          <div className="symptom-input__result-head">
            <span className="tag">AI Analysis</span>
            <span className={`risk-badge ${riskClass(a.risk_level)}`}>{a.risk_level} Risk</span>
          </div>

          {/* Summary */}
          {a.summary && <p className="symptom-input__summary">{a.summary}</p>}

          {/* Base info table */}
          <table className="symptom-input__table mono">
            <tbody>
              <tr>
                <td>Symptom</td>
                <td>{a.symptom_name}</td>
              </tr>
              <tr>
                <td>Intensity</td>
                <td>
                  <div className="symptom-input__bar-wrap">
                    <div className="symptom-input__bar" style={{ width: `${a.intensity * 10}%` }} />
                  </div>
                  <span>{a.intensity}/10</span>
                </td>
              </tr>
              <tr>
                <td>Duration</td>
                <td>{a.duration_hours} hours</td>
              </tr>
              <tr>
                <td>Triggers</td>
                <td>{a.triggers?.length ? a.triggers.join(', ') : '—'}</td>
              </tr>
              <tr>
                <td>Relief</td>
                <td>{a.relief?.length ? a.relief.join(', ') : '—'}</td>
              </tr>
            </tbody>
          </table>

          {/* Possible Conditions */}
          {a.possible_conditions?.length > 0 && (
            <div className="symptom-input__section">
              <h4>Possible Conditions</h4>
              <ul className="condition-list mono">
                {a.possible_conditions.map((c, i) => (
                  <li key={i} className="condition-item">
                    <span className="condition-name">{c.name}</span>
                    <div className="condition-bar-wrap">
                      <div className="condition-bar" style={{ width: `${c.confidence}%` }} />
                    </div>
                    <span className="condition-pct">{c.confidence}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Recommendations */}
          {a.recommendations?.length > 0 && (
            <div className="symptom-input__section">
              <h4>Recommendations</h4>
              <ol className="recommendation-list">
                {a.recommendations.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ol>
            </div>
          )}

          <p className="symptom-input__ts mono">Analyzed at {result.timestamp}</p>
        </div>
      )}
    </div>
  )
}
