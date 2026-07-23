import { useState } from 'react'

const initialState = {
  email: '',
  password: '',
  confirmPassword: '',
}

function AuthForm({ mode, onSubmit, onGoogleSignIn, onForgotPassword, loading, error, success }) {
  const [formData, setFormData] = useState(initialState)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(formData)
  }

  return (
    <form className="auth-card" onSubmit={handleSubmit}>
      <div className="auth-header">
        <p className="eyebrow">Firebase auth starter</p>
        <h1>{mode === 'signup' ? 'Create account' : 'Sign in'}</h1>
        <p>Use email/password or Google sign-in in a single screen.</p>
      </div>

      <label className="field">
        <span>Email</span>
        <input
          name="email"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </label>

      <label className="field">
        <span>Password</span>
        <input
          name="password"
          type="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </label>

      {mode === 'signup' && (
        <label className="field">
          <span>Confirm password</span>
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />
        </label>
      )}

      {error && <p className="message error">{error}</p>}
      {success && <p className="message success">{success}</p>}

      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? 'Please wait...' : mode === 'signup' ? 'Create account' : 'Sign in'}
      </button>

      <button type="button" className="secondary-btn" onClick={onGoogleSignIn} disabled={loading}>
        Continue with Google
      </button>

      <div className="actions-row">
        <button type="button" className="link-btn" onClick={onForgotPassword}>
          Forgot password?
        </button>
      </div>
    </form>
  )
}

export default AuthForm
