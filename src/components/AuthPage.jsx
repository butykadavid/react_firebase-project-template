import { useEffect, useMemo, useState } from 'react'
import {
  changePassword,
  logInWithEmailAndPassword,
  logout,
  observeAuth,
  registerWithEmailAndPassword,
  resetPassword,
  signInWithGoogle,
} from '../firebase/authService'
import AuthForm from './AuthForm'
import PasswordResetPanel from './PasswordResetPanel'

function AuthPage() {
  const [mode, setMode] = useState('signin')
  const [view, setView] = useState('auth')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [newPassword, setNewPassword] = useState('')

  useEffect(() => {
    const unsubscribe = observeAuth((currentUser) => {
      setUser(currentUser)
    })

    return () => unsubscribe()
  }, [])

  const handleAuthSubmit = async ({ email, password, confirmPassword }) => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      if (mode === 'signup') {
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match.')
        }
        await registerWithEmailAndPassword(email, password)
        setSuccess('Account created. Please verify your email before continuing.')
      } else {
        await logInWithEmailAndPassword(email, password)
        setSuccess('Signed in successfully.')
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      await signInWithGoogle()
      setSuccess('Signed in with Google.')
    } catch (err) {
      setError(err.message || 'Google sign-in failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async (email) => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      await resetPassword(email)
      setSuccess('Password reset email sent. Check your inbox.')
    } catch (err) {
      setError(err.message || 'Unable to send reset email.')
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordChange = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      await changePassword(newPassword)
      setSuccess('Password updated successfully.')
    } catch (err) {
      setError(err.message || 'Unable to change password.')
    } finally {
      setLoading(false)
    }
  }

  const authSummary = useMemo(() => {
    if (!user) return 'No active session'
    return user.email || 'Signed in user'
  }, [user])

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <p className="eyebrow">Firebase auth template</p>
        <h1>One-screen auth starter for future apps</h1>
        <p>Use this project as a launchpad for Firebase authentication with email/password, Google OAuth, password reset, and password changes.</p>
      </section>

      <section className="content-panel">
        {!user ? (
          <>
            {view === 'auth' ? (
              <>
                <div className="toggle-row" role="tablist" aria-label="Auth mode">
                  <button
                    type="button"
                    className={`toggle-btn ${mode === 'signin' ? 'active' : ''}`}
                    onClick={() => setMode('signin')}
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    className={`toggle-btn ${mode === 'signup' ? 'active' : ''}`}
                    onClick={() => setMode('signup')}
                  >
                    Create account
                  </button>
                </div>

                <AuthForm
                  mode={mode}
                  onSubmit={handleAuthSubmit}
                  onGoogleSignIn={handleGoogleSignIn}
                  onForgotPassword={() => setView('reset')}
                  loading={loading}
                  error={error}
                  success={success}
                />
              </>
            ) : (
              <PasswordResetPanel
                onSubmit={handleForgotPassword}
                onCancel={() => setView('auth')}
                loading={loading}
                error={error}
                success={success}
              />
            )}
          </>
        ) : (
          <div className="auth-card">
            <div className="auth-header">
              <p className="eyebrow">Signed in</p>
              <h2>You are authenticated</h2>
              <p>{authSummary}</p>
            </div>

            <form className="password-change-form" onSubmit={handlePasswordChange}>
              <label className="field">
                <span>Change password</span>
                <input
                  type="password"
                  placeholder="Enter a new password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  required
                />
              </label>

              {error && <p className="message error">{error}</p>}
              {success && <p className="message success">{success}</p>}

              <button type="submit" className="primary-btn" disabled={loading}>
                {loading ? 'Updating...' : 'Change password'}
              </button>
            </form>

            <button type="button" className="secondary-btn" onClick={() => logout()}>
              Sign out
            </button>
          </div>
        )}
      </section>

      <section className="helper-panel">
        <h2>What is included?</h2>
        <ul>
          <li>Email/password sign up and sign in</li>
          <li>Google OAuth popup flow</li>
          <li>Password reset via email</li>
          <li>Change password while signed in</li>
        </ul>
      </section>
    </main>
  )
}

export default AuthPage
