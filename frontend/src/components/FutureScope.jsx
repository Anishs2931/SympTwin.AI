import './FutureScope.css'

const ITEMS = [
  { title: 'Advanced AI & ML', text: 'ML models for improved symptom classification and pattern recognition.' },
  { title: 'Mobile App', text: 'Native iOS & Android apps with push notifications for symptom reminders.' },
  { title: 'Doctor Network', text: 'Direct integration with hospitals for seamless appointment scheduling.' },
  { title: 'Wearable Integration', text: 'Sync with smartwatches and fitness trackers for real-time monitoring.' },
  { title: 'Multi-Language', text: 'Support for multiple languages to reach global users.' },
  { title: 'Real-Time Chat', text: '24/7 AI chatbot for immediate health questions and emergencies.' },
]

export default function FutureScope() {
  return (
    <section id="future">
      <div className="container">
        <p className="section-label">Roadmap</p>
        <h2>Future Enhancements</h2>
        <div className="divider" />

        <div className="grid-3">
          {ITEMS.map((item) => (
            <div className="card future__card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
