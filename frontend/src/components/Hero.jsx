import './Hero.css'

export default function Hero({ onGetStarted }) {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="container hero__inner">
        {/* decorative line-art grid */}
        <div className="hero__grid" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="hero__grid-cell" />
          ))}
        </div>

        <p className="section-label">Digital Health Intelligence</p>

        <h1 className="hero__title">
          Symp<span className="hero__title--outline">Twin</span> AI
        </h1>

        <p className="hero__subtitle">
          Your living symptom digital twin with AI-powered medical insights.
          <br />
          Describe symptoms. Get analysis. Know when to see a doctor.
        </p>

        <div className="hero__actions">
          <button className="btn btn--filled" onClick={onGetStarted || (() => scrollTo('#features'))}>
            Get Started →
          </button>
          <button className="btn" onClick={() => scrollTo('#solution')}>
            How It Works
          </button>
        </div>

        {/* line art decoration */}
        <svg className="hero__line" viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30 Q100 0 200 30 T400 30" stroke="#bbb" strokeWidth="1" fill="none" />
          <path d="M0 40 Q100 10 200 40 T400 40" stroke="#ddd" strokeWidth="0.5" fill="none" />
        </svg>
      </div>
    </section>
  )
}
