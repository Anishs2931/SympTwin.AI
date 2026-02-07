import './Disclaimer.css'

export default function Disclaimer({ consentGiven, setConsentGiven }) {
  return (
    <section id="disclaimer">
      <div className="container">
        <p className="section-label">Legal</p>
        <h2>Disclaimer & Ethics</h2>
        <div className="divider" />

        <div className="disclaimer__box">
          <h3>Legal Disclaimer</h3>
          <p>
            <strong>SympTwin AI is NOT a medical diagnosis tool.</strong> This system provides information
            and suggestions only — not medical advice. Always consult a licensed healthcare provider for
            accurate diagnosis and treatment.
          </p>
          <p>
            <strong>Emergency Situations:</strong> If you experience life-threatening symptoms, call
            emergency services immediately (999 / 911). Do not rely solely on this tool.
          </p>
        </div>

        <div className="disclaimer__box">
          <h3>Ethical Principles</h3>
          <ul>
            <li><strong>Privacy First</strong> — Health data encrypted, never sold or shared.</li>
            <li><strong>Transparency</strong> — Confidence levels, never false certainty.</li>
            <li><strong>Safety Over Convenience</strong> — When uncertain, recommend a doctor.</li>
            <li><strong>No Gatekeeping</strong> — Health info shouldn't be limited by cost.</li>
            <li><strong>Bias Awareness</strong> — Acknowledges demographic limitations.</li>
            <li><strong>Human Oversight</strong> — Doctors remain the authority.</li>
          </ul>
        </div>

        <div className="disclaimer__box">
          <h3>User Consent</h3>
          <p>By using SympTwin AI, you acknowledge:</p>
          <ul>
            <li>This tool is for informational purposes only.</li>
            <li>You will consult a doctor for diagnosis and treatment.</li>
            <li>You understand the limitations of AI-based analysis.</li>
          </ul>
          <label className="disclaimer__consent mono">
            <input
              type="checkbox"
              checked={consentGiven}
              onChange={(e) => setConsentGiven(e.target.checked)}
            />
            I understand and accept these terms
          </label>
        </div>
      </div>
    </section>
  )
}
