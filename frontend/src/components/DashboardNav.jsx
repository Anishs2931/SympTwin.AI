import { useAuth } from '../context/AuthContext'
import './DashboardNav.css'

export default function DashboardNav({ onHome, activeTab, setActiveTab, tabs }) {
  const { user, logout } = useAuth()

  return (
    <nav className="dashnav">
      <div className="container dashnav__inner">
        <button className="dashnav__brand mono" onClick={onHome}>
          SympTwin AI
        </button>

        <ul className="dashnav__tabs">
          {tabs.map((t) => (
            <li key={t.id}>
              <button
                className={`dashnav__tab ${activeTab === t.id ? 'dashnav__tab--active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="dashnav__user">
          <span className="dashnav__name mono">{user?.name}</span>
          <button className="dashnav__logout" onClick={logout}>Log out</button>
        </div>
      </div>
    </nav>
  )
}
