import { useState, useEffect } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import Features from './components/Features'
import Architecture from './components/Architecture'
import FutureScope from './components/FutureScope'
import Disclaimer from './components/Disclaimer'
import Footer from './components/Footer'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import './App.css'

function AppContent() {
  const { user, loading } = useAuth()
  const [page, setPage] = useState('landing') // 'landing' | 'login' | 'signup' | 'dashboard'
  const [consentGiven, setConsentGiven] = useState(false)

  // Auto-navigate to dashboard when user logs in / signs up
  useEffect(() => {
    if (user && (page === 'login' || page === 'signup')) {
      setPage('dashboard')
    }
  }, [user])

  if (loading) {
    return (
      <div className="app app--loading">
        <p className="mono">Loading...</p>
      </div>
    )
  }

  // Auth pages
  if (!user && (page === 'login' || page === 'signup')) {
    return page === 'login'
      ? <Login onSwitch={() => setPage('signup')} onBack={() => setPage('landing')} />
      : <Signup onSwitch={() => setPage('login')} onBack={() => setPage('landing')} />
  }

  // Dashboard (logged in)
  if (user && page === 'dashboard') {
    return <Dashboard onHome={() => setPage('landing')} />
  }

  // Landing page (visible to everyone)
  return (
    <div className="app">
      <Navbar
        onLoginClick={() => setPage('login')}
        onDashboardClick={() => setPage('dashboard')}
      />
      <main>
        <Hero onGetStarted={() => user ? setPage('dashboard') : setPage('login')} />
        <Problem />
        <Solution />
        <Features />
        <Architecture />
        <FutureScope />
        <Disclaimer consentGiven={consentGiven} setConsentGiven={setConsentGiven} />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
