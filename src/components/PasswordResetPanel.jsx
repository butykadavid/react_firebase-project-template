import { useState } from 'react'

function PasswordResetPanel({ onSubmit, onCancel, loading, error, success }) {
  const [email, setEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(email)
  }

  return (
    <form className="auth-card" onSubmit={handleSubmit}>
      <div className="auth-header">
        <p className="eyebrow">Password recovery</p>
        <h2>Reset your password</h2>
        <p>We will send a reset email to the address you provide.</p>
      </div>

      {error && <p className="message error">{error}</p>}
      {success && <p className="message success">{success}</p>}

      <label className="field">
        <span>Email</span>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </label>

      <button type="submit" className="primary-btn" disabled={loading}>
        {loading ? 'Sending...' : 'Send reset link'}
      </button>
      <button type="button" className="secondary-btn" onClick={onCancel}>
        Back to sign in
      </button>
    </form>
  )
}

export default PasswordResetPanel
