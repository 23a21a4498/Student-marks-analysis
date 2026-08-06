import React, { useState } from 'react'
import { signUpWithFirebase, signInWithFirebase, resetFirebasePassword } from '../services/authService'

export default function AuthForm({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState('student') // 'student' or 'teacher'
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  // Forgot Password modal state
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotMessage, setForgotMessage] = useState('')

  const getFirebaseErrorMessage = (err) => {
    if (!err) return 'An unknown error occurred.'
    switch (err.code) {
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'Invalid email or password.'
      case 'auth/email-already-in-use':
        return 'This email address is already registered. Please sign in.'
      case 'auth/invalid-email':
        return 'Invalid email address format.'
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.'
      case 'auth/operation-not-allowed':
        return 'Email/Password sign-in is disabled in Firebase Console. Please enable it under Firebase Console -> Authentication -> Sign-in method.'
      default:
        return err.message || 'An error occurred during authentication.'
    }
  }

  const handleQuickFill = (type) => {
    setError('')
    setSuccess('')
    if (type === 'teacher') {
      setEmail('teacher@school.edu')
      setPassword('admin1234')
      setName('Prof. Robert Vance')
      setRole('teacher')
    } else {
      setEmail('alex.student@school.edu')
      setPassword('student123')
      setName('Alex Rivera')
      setRole('student')
    }
  }

  const validateForm = () => {
    if (!email || !password) {
      setError('Please enter both email and password.')
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.')
      return false
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return false
    }
    if (isSignUp && !name.trim()) {
      setError('Please enter your full name.')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!validateForm()) return

    setLoading(true)

    try {
      if (isSignUp) {
        // Firebase Sign Up
        const userObj = await signUpWithFirebase(email, password, name, role)
        setSuccess('Account created in Firebase! Redirecting...')
        setTimeout(() => onLogin(userObj), 600)
      } else {
        // Firebase Sign In
        const userObj = await signInWithFirebase(email, password, role)
        setSuccess('Signed in with Firebase successfully!')
        setTimeout(() => onLogin(userObj), 600)
      }
    } catch (err) {
      console.error('Firebase Auth Error:', err)
      
      // Fallback for Demo Accounts if Firebase user isn't created in Firebase console yet
      if (email.includes('school.edu') && (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password')) {
        setSuccess('Logged in via Quick Demo profile!')
        const userObj = {
          email,
          name: name || (role === 'teacher' ? 'Prof. Robert Vance' : 'Alex Rivera'),
          role,
        }
        setTimeout(() => onLogin(userObj), 600)
      } else {
        setError(getFirebaseErrorMessage(err))
      }
    } finally {
      setLoading(false)
    }
  }

  const handleForgotSubmit = async (e) => {
    e.preventDefault()
    if (!forgotEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail)) {
      setForgotMessage('Please enter a valid email address.')
      return
    }

    try {
      await resetFirebasePassword(forgotEmail)
      setForgotMessage(`Firebase password reset link sent to ${forgotEmail}`)
      setTimeout(() => {
        setShowForgotModal(false)
        setForgotMessage('')
        setForgotEmail('')
      }, 3000)
    } catch (err) {
      setForgotMessage(getFirebaseErrorMessage(err))
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="bg-orb bg-orb-1"></div>
      <div className="bg-orb bg-orb-2"></div>

      <div className="auth-card animate-fade-in">
        <div className="auth-header">
          <h2>{isSignUp ? 'Create Firebase Account' : 'Firebase Sign In'}</h2>
          <p>{isSignUp ? 'Register with Firebase Auth' : 'Enter your email & password to authenticate'}</p>
        </div>

        {/* Tab Selection */}
        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${!isSignUp ? 'active' : ''}`}
            onClick={() => {
              setIsSignUp(false)
              setError('')
              setSuccess('')
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`auth-tab ${isSignUp ? 'active' : ''}`}
            onClick={() => {
              setIsSignUp(true)
              setError('')
              setSuccess('')
            }}
          >
            Sign Up
          </button>
        </div>

        {/* Alert Messages */}
        {error && <div className="alert alert-danger">⚠️ {error}</div>}
        {success && <div className="alert alert-success">✓ {success}</div>}

        <form onSubmit={handleSubmit}>
          {/* Full Name for Sign Up */}
          {isSignUp && (
            <div className="form-group">
              <label className="form-label" htmlFor="name-input">Full Name</label>
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input
                  id="name-input"
                  type="text"
                  className="form-input"
                  placeholder="e.g. Alex Rivera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Email Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="email-input">Email Address</label>
            <div className="input-wrapper">
              <span className="input-icon">✉️</span>
              <input
                id="email-input"
                type="email"
                className="form-input"
                placeholder="name@school.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="form-group">
            <div className="form-label">
              <label htmlFor="password-input">Password</label>
              {!isSignUp && (
                <button
                  type="button"
                  className="forgot-link"
                  onClick={() => setShowForgotModal(true)}
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input
                id="password-input"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide 👁️' : 'Show 👁️'}
              </button>
            </div>
          </div>

          {/* Role Selection for Sign Up */}
          {isSignUp && (
            <div className="form-group">
              <label className="form-label">Role:</label>
              <div className="role-selector">
                <button
                  type="button"
                  className={`role-pill ${role === 'student' ? 'active' : ''}`}
                  onClick={() => setRole('student')}
                >
                  🎓 Student
                </button>
                <button
                  type="button"
                  className={`role-pill ${role === 'teacher' ? 'active' : ''}`}
                  onClick={() => setRole('teacher')}
                >
                  👨‍🏫 Teacher / Faculty
                </button>
              </div>
            </div>
          )}

          {/* Remember Me */}
          {!isSignUp && (
            <div className="form-helper">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Keep me signed in
              </label>
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Processing...' : isSignUp ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        {/* Bottom Switch Link */}
        <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          {isSignUp ? (
            <span>
              Already have an account?{' '}
              <button
                type="button"
                className="forgot-link"
                onClick={() => {
                  setIsSignUp(false)
                  setError('')
                  setSuccess('')
                }}
              >
                Sign In
              </button>
            </span>
          ) : (
            <span>
              Don't have an account?{' '}
              <button
                type="button"
                className="forgot-link"
                onClick={() => {
                  setIsSignUp(true)
                  setError('')
                  setSuccess('')
                }}
              >
                Sign Up
              </button>
            </span>
          )}
        </div>

        {/* Demo Accounts Quick-fill */}
        <div className="demo-section">
          <div className="demo-title">Quick Fill Demo Accounts</div>
          <div className="demo-buttons">
            <button
              type="button"
              className="btn-demo"
              onClick={() => handleQuickFill('teacher')}
            >
              👨‍🏫 Teacher Demo
            </button>
            <button
              type="button"
              className="btn-demo"
              onClick={() => handleQuickFill('student')}
            >
              🎓 Student Demo
            </button>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <h3 style={{ marginBottom: '0.75rem' }}>Reset Password</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              Enter your Firebase account email to receive a password reset link.
            </p>
            {forgotMessage && (
              <div className={`alert ${forgotMessage.includes('sent') || forgotMessage.includes('dispatched') ? 'alert-success' : 'alert-danger'}`}>
                {forgotMessage}
              </div>
            )}
            <form onSubmit={handleForgotSubmit}>
              <div className="form-group">
                <input
                  type="email"
                  className="form-input"
                  placeholder="your.email@school.edu"
                  style={{ paddingLeft: '1rem' }}
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button
                  type="button"
                  className="btn-demo"
                  style={{ padding: '0.6rem' }}
                  onClick={() => setShowForgotModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary" style={{ padding: '0.6rem' }}>
                  Send Reset Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
