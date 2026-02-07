import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Login({ onSwitch, onBack }) {
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) { setError('All fields are required'); return }
    setBusy(true)
    try {
      await login(form.email, form.password)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <p className="section-label">Welcome Back</p>
        <h2 className="auth__title">Log In</h2>
        <div className="divider" />

        {onBack && (
          <button className="auth__back" onClick={onBack}>← Back to Home</button>
        )}

        {error && <p className="auth__error mono">{error}</p>}

        <form onSubmit={submit} noValidate>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handle} autoComplete="email" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handle} autoComplete="current-password" />
          </div>
          <button type="submit" className="btn btn--filled btn--block" disabled={busy}>
            {busy ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="auth__footer">
          Don't have an account?{' '}
          <button className="auth__link" onClick={onSwitch}>Sign Up</button>
        </p>
      </div>
    </div>
  )
}
