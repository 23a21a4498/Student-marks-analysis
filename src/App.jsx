import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import AuthForm from './components/AuthForm'
import Dashboard from './components/Dashboard'
import { signOutFirebase } from './services/authService'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [loadingSession, setLoadingSession] = useState(true)

  useEffect(() => {
    // Check for saved user session in localStorage or Firebase state
    const savedUser = localStorage.getItem('marks_analytics_user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (e) {
        localStorage.removeItem('marks_analytics_user')
        setUser(null)
      }
    }
    setLoadingSession(false)
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('marks_analytics_user', JSON.stringify(userData))
  }

  const handleLogout = async () => {
    await signOutFirebase()
    setUser(null)
    localStorage.removeItem('marks_analytics_user')
  }

  if (loadingSession) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', color: 'var(--text-muted)' }}>
        Connecting to Firebase Authentication...
      </div>
    )
  }

  return (
    <div className="app-container">
      <Navbar user={user} onLogout={handleLogout} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {user ? (
          <Dashboard user={user} />
        ) : (
          <AuthForm onLogin={handleLogin} />
        )}
      </main>
    </div>
  )
}

export default App
