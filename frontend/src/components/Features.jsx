import './Features.css'

const FEATURES = [
  {
    tag: 'Input',
    title: 'Conversational Symptom Input',
    body: 'Describe symptoms naturally instead of filling forms. Our AI understands nuances that forms miss.',
    example:
      '"I\'ve had a burning chest pain for 2 days. It gets worse when I breathe deeply. Antacids don\'t help."',
  },
  {
    tag: 'Fingerprint',
    title: 'Symptom Fingerprinting',
    body: 'Converts raw text into a structured fingerprint — symptom name, intensity (1-10), duration, frequency, triggers, and relief methods.',
    detail: [
      ['Symptom', 'Chest pain'],
      ['Intensity', '7/10'],
      ['Duration', '48 hours'],
      ['Triggers', 'Deep breathing, physical activity'],
      ['Relief', 'Rest, lying flat'],
    ],
  },
  {
    tag: 'Twin',
    title: 'Digital Symptom Twin (Time-Aware)',
    body: 'Maintains a historical record of all fingerprints over time — compares current vs. past, detects trends, and tracks medication effectiveness.',
    timeline: [
      { day: 'Day 1', note: 'Chest pain 8/10, breathing worse' },
      { day: 'Day 2', note: 'Chest pain 7/10, slight improvement' },
      { day: 'Day 3', note: 'Chest pain 5/10, steady improvement', current: true },
    ],
  },
  {
    tag: 'Risk',
    title: 'Risk & Confidence Insights',
    body: 'Assesses risk level and suggests possible conditions with confidence percentages — never false certainty.',
    conditions: [
      { name: 'GERD / Acid Reflux', pct: 68 },
      { name: 'Muscle Strain', pct: 45 },
      { name: 'Anxiety', pct: 32 },
    ],
  },
  {
    tag: 'Safety',
    title: 'Emergency Detection',
    body: 'Scans for red-flag combinations (chest pain + shortness of breath + sweating) and overrides normal flow to recommend immediate care.',
  },
  {
    tag: 'Advice',
    title: 'Preventive Care & Home Advice',
    body: 'Generates personalised recommendations based on condition and risk — monitor, consult doctor, or seek emergency care.',
    tips: [
      'Avoid spicy, fatty, and acidic foods',
      'Eat smaller meals more frequently',
      'Sleep with head elevated',
      'Monitor symptoms daily',
    ],
  },
]

export default function Features() {
  return (
    <section id="features">
      <div className="container">
        <p className="section-label">Capabilities</p>
        <h2>Core Features</h2>
        <div className="divider" />

        <div className="features__list">
          {FEATURES.map((f, i) => (
            <div className="features__block" key={i}>
              <div className="features__head">
                <span className="tag">{f.tag}</span>
                <h3>{f.title}</h3>
              </div>

              <p>{f.body}</p>

              {/* example quote */}
              {f.example && (
                <blockquote className="features__quote mono">{f.example}</blockquote>
              )}

              {/* detail table */}
              {f.detail && (
                <table className="features__table mono">
                  <tbody>
                    {f.detail.map(([k, v]) => (
                      <tr key={k}>
                        <td>{k}</td>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {/* timeline */}
              {f.timeline && (
                <div className="features__timeline">
                  {f.timeline.map((t) => (
                    <div
                      className={`features__tl-entry ${t.current ? 'features__tl-entry--current' : ''}`}
                      key={t.day}
                    >
                      <span className="mono features__tl-day">{t.day}</span>
                      <span>{t.note}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* conditions bar */}
              {f.conditions && (
                <div className="features__conditions">
                  {f.conditions.map((c) => (
                    <div className="features__cond" key={c.name}>
                      <div className="features__cond-head">
                        <span>{c.name}</span>
                        <span className="mono">{c.pct}%</span>
                      </div>
                      <div className="features__bar">
                        <div className="features__bar-fill" style={{ width: `${c.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* tips */}
              {f.tips && (
                <ul className="features__tips">
                  {f.tips.map((t) => (
                    <li key={t}>
                      <span className="features__check">✓</span> {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
