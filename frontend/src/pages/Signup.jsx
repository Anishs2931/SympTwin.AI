import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Signup({ onSwitch, onBack }) {
  const { register } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.password) { setError('All fields are required'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return }
    if (form.password !== form.confirm) { setError('Passwords do not match'); return }
    setBusy(true)
    try {
      await register(form.name, form.email, form.password)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <p className="section-label">Get Started</p>
        <h2 className="auth__title">Create Account</h2>
        <div className="divider" />

        {onBack && (
          <button className="auth__back" onClick={onBack}>← Back to Home</button>
        )}

        {error && <p className="auth__error mono">{error}</p>}

        <form onSubmit={submit} noValidate>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="name" value={form.name} onChange={handle} autoComplete="name" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handle} autoComplete="email" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={form.password} onChange={handle} autoComplete="new-password" />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input type="password" name="confirm" value={form.confirm} onChange={handle} autoComplete="new-password" />
          </div>
          <button type="submit" className="btn btn--filled btn--block" disabled={busy}>
            {busy ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="auth__footer">
          Already have an account?{' '}
          <button className="auth__link" onClick={onSwitch}>Log In</button>
        </p>
      </div>
    </div>
  )
}
