import React from 'react'

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="brand-icon">M</div>
        <span>Marks Analytics</span>
      </div>

      {user && (
        <div className="user-pill">
          <div className="user-info">
            <span className="user-name">{user.name || user.email}</span>
            <span className="user-role-badge">{user.role || 'Student'}</span>
          </div>
          <button className="btn-logout" onClick={onLogout} title="Sign Out">
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}
