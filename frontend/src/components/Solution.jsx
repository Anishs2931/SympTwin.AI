import './Solution.css'

const STEPS = [
  'Understanding your symptoms through conversational AI',
  'Building a symptom fingerprint — intensity, duration, triggers',
  'Tracking symptom evolution over time to detect patterns',
  'Assessing risk levels (Low / Medium / High)',
  'Suggesting possible conditions with confidence levels',
  'Detecting emergencies and recommending immediate care',
  'Providing personalized home-care advice and next steps',
]

export default function Solution() {
  return (
    <section id="solution">
      <div className="container">
        <p className="section-label">Our Approach</p>
        <h2>Digital Symptom Twin</h2>
        <div className="divider" />

        <p className="solution__intro">
          SympTwin AI creates a personalised <strong>digital mirror of your health status</strong> by:
        </p>

        <ol className="solution__steps">
          {STEPS.map((step, i) => (
            <li key={i} className="solution__step">
              <span className="solution__num mono">{String(i + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
