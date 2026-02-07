import './Problem.css'

const PROBLEMS = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#111" strokeWidth="1.5">
        <circle cx="16" cy="16" r="12" />
        <path d="M16 10v7" />
        <circle cx="16" cy="22" r="1" fill="#111" />
      </svg>
    ),
    title: 'Information Overload',
    text: 'Self-diagnosis tools provide conflicting information, causing health anxiety rather than clarity.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#111" strokeWidth="1.5">
        <circle cx="16" cy="16" r="12" />
        <path d="M16 8v8l5 3" />
      </svg>
    ),
    title: 'Time-Wasting Visits',
    text: 'Many doctor visits are unnecessary or could be handled via simple home-care advice.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#111" strokeWidth="1.5">
        <path d="M16 4l3 8h8l-6.5 5 2.5 8L16 20l-7 5 2.5-8L5 12h8z" />
      </svg>
    ),
    title: 'Missed Red Flags',
    text: 'Without guidance, patients may overlook genuine emergencies or dangerous symptom combinations.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#111" strokeWidth="1.5">
        <rect x="6" y="8" width="20" height="16" rx="1" />
        <path d="M10 18l4-4 3 3 5-5" />
      </svg>
    ),
    title: 'No Symptom Tracking',
    text: 'Patients can\'t easily track how symptoms evolve over time for better consultations.',
  },
]

export default function Problem() {
  return (
    <section id="problem">
      <div className="container">
        <p className="section-label">The Challenge</p>
        <h2>Why this matters</h2>
        <div className="divider" />

        <div className="grid-4 problem__grid">
          {PROBLEMS.map((p) => (
            <div className="card problem__card" key={p.title}>
              <div className="problem__icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
