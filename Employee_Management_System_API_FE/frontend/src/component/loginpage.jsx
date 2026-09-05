import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/login.css'

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')

function getErrorMessage(payload) {
  if (typeof payload?.detail === 'string') return payload.detail
  if (Array.isArray(payload?.detail)) return payload.detail.map((item) => item.msg).join(', ')
  if (typeof payload?.message === 'string') return payload.message
  return 'Unable to sign in. Please check your details and try again.'
}

function LoginPage() {
  const navigate = useNavigate()
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const updateField = (event) => {
    const { name, value } = event.target
    setCredentials((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus({ type: '', message: '' })
    setIsSubmitting(true)

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      })
      const payload = await response.json().catch(() => null)

      if (!response.ok) throw new Error(getErrorMessage(payload))

      const token = payload?.access_token || payload?.token
      if (token) localStorage.setItem('access_token', token)
      navigate('/', { replace: true })
    } catch (error) {
      const message = error instanceof TypeError
        ? 'Cannot reach the server. Make sure the FastAPI application is running.'
        : error.message
      setStatus({ type: 'error', message })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="brand-mark" aria-hidden="true">EM</div>
        <p className="eyebrow">Employee management system</p>
        <h1 id="login-title">Welcome back</h1>
        <p className="intro">Sign in to manage your team and workspace.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" value={credentials.email} onChange={updateField} placeholder="you@company.com" autoComplete="email" required />

          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={credentials.password} onChange={updateField} placeholder="Enter your password" autoComplete="current-password" required />

          {status.message && <p className={`form-status ${status.type}`} role="alert" aria-live="polite">{status.message}</p>}
          <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Signing in…' : 'Sign in'}</button>
          <p className="signup-prompt">
            Don&apos;t have an account? <Link to="/register">Sign up</Link>
          </p>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
