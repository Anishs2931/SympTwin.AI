import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import DashboardNav from '../components/DashboardNav'
import SymptomInput from '../components/SymptomInput'
import Booking from '../components/Booking'
import Emergency from '../components/Emergency'
import Footer from '../components/Footer'
import './Dashboard.css'

const TABS = [
  { id: 'symptoms', label: 'Symptom Analysis' },
  { id: 'booking', label: 'Book Appointment' },
  { id: 'emergency', label: 'Emergency' },
]

export default function Dashboard({ onHome }) {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('symptoms')

  return (
    <div className="app">
      <DashboardNav onHome={onHome} activeTab={activeTab} setActiveTab={setActiveTab} tabs={TABS} />
      <main className="dash">
        <div className="container">
          <div className="dash__welcome">
            <p className="section-label">Dashboard</p>
            <h2>Welcome, {user?.name}</h2>
            <div className="divider" />
          </div>

          <div className="dash__content">
            {activeTab === 'symptoms' && <SymptomInput />}
            {activeTab === 'booking' && <Booking />}
            {activeTab === 'emergency' && <Emergency />}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
