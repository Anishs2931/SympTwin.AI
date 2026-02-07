import './Architecture.css'

const LAYERS = [
  { num: '01', title: 'Input Layer', desc: 'Conversational symptom input — user describes symptoms naturally' },
  { num: '02', title: 'NLP & Processing', desc: 'Extracts symptom name, duration, severity, triggers, relief methods' },
  { num: '03', title: 'Fingerprinting', desc: 'Creates structured symptom profile with metadata' },
  { num: '04', title: 'Twin & History', desc: 'Maintains time-series history of fingerprints' },
  { num: '05', title: 'Analysis', desc: 'Risk level (Improving / Stable / Worsening) + confidence scoring' },
  { num: '06', title: 'Safety', desc: 'Emergency detection — checks for red-flag combinations' },
  { num: '07', title: 'Output', desc: 'Generates recommendations: Monitor / Consult Doctor / Emergency' },
]

export default function Architecture() {
  return (
    <section id="architecture">
      <div className="container">
        <p className="section-label">Under the Hood</p>
        <h2>System Architecture</h2>
        <div className="divider" />

        <div className="arch__flow">
          {LAYERS.map((layer, i) => (
            <div key={layer.num}>
              <div className="arch__layer">
                <span className="arch__num mono">{layer.num}</span>
                <div>
                  <h3 className="arch__title">{layer.title}</h3>
                  <p className="arch__desc">{layer.desc}</p>
                </div>
              </div>
              {i < LAYERS.length - 1 && (
                <div className="arch__connector" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="1.5">
                    <path d="M12 4v16M6 14l6 6 6-6" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="arch__notes">
          <h3>Data Flow Notes</h3>
          <ul>
            <li><strong>Session Storage:</strong> Fingerprints stored per user session</li>
            <li><strong>Medical Knowledge:</strong> Rule-based JSON with symptom patterns</li>
            <li><strong>Safety First:</strong> Emergency checks override all other logic</li>
            <li><strong>No Diagnosis:</strong> Suggestions with confidence levels only</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
