import React, { useState } from 'react'

const INITIAL_MARKS = [
  { id: 1, name: 'Alex Rivera', roll: 'ST-101', subject: 'Mathematics', score: 94, maxScore: 100 },
  { id: 2, name: 'Sophia Chen', roll: 'ST-102', subject: 'Physics', score: 88, maxScore: 100 },
  { id: 3, name: 'Marcus Johnson', roll: 'ST-103', subject: 'Computer Science', score: 96, maxScore: 100 },
  { id: 4, name: 'Emma Watson', roll: 'ST-104', subject: 'Mathematics', score: 78, maxScore: 100 },
  { id: 5, name: 'Liam Patel', roll: 'ST-105', subject: 'Chemistry', score: 62, maxScore: 100 },
  { id: 6, name: 'Olivia Garcia', roll: 'ST-106', subject: 'Computer Science', score: 85, maxScore: 100 },
  { id: 7, name: 'Ethan Miller', roll: 'ST-107', subject: 'Physics', score: 45, maxScore: 100 },
  { id: 8, name: 'Ava Brown', roll: 'ST-108', subject: 'Chemistry', score: 91, maxScore: 100 },
]

export default function Dashboard({ user }) {
  const [marksData, setMarksData] = useState(INITIAL_MARKS)
  const [search, setSearch] = useState('')
  const [subjectFilter, setSubjectFilter] = useState('All')

  // Form for adding new student record
  const [showAddModal, setShowAddModal] = useState(false)
  const [newStudent, setNewStudent] = useState({ name: '', roll: '', subject: 'Mathematics', score: '' })

  const calculateGrade = (score) => {
    if (score >= 90) return { grade: 'A+', class: 'grade-A' }
    if (score >= 80) return { grade: 'A', class: 'grade-A' }
    if (score >= 70) return { grade: 'B', class: 'grade-B' }
    if (score >= 50) return { grade: 'C', class: 'grade-C' }
    return { grade: 'F', class: 'grade-F' }
  }

  // Filtered dataset
  const filteredMarks = marksData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.roll.toLowerCase().includes(search.toLowerCase())
    const matchesSubject = subjectFilter === 'All' || item.subject === subjectFilter
    return matchesSearch && matchesSubject
  })

  // Metrics
  const totalStudents = marksData.length
  const avgScore = totalStudents > 0 ? (marksData.reduce((acc, curr) => acc + curr.score, 0) / totalStudents).toFixed(1) : 0
  const highestScore = totalStudents > 0 ? Math.max(...marksData.map((d) => d.score)) : 0
  const passRate = totalStudents > 0 ? ((marksData.filter((d) => d.score >= 50).length / totalStudents) * 100).toFixed(0) : 0

  const handleAddStudent = (e) => {
    e.preventDefault()
    if (!newStudent.name || !newStudent.roll || !newStudent.score) return

    const record = {
      id: Date.now(),
      name: newStudent.name,
      roll: newStudent.roll,
      subject: newStudent.subject,
      score: Number(newStudent.score),
      maxScore: 100,
    }
    setMarksData([record, ...marksData])
    setNewStudent({ name: '', roll: '', subject: 'Mathematics', score: '' })
    setShowAddModal(false)
  }

  return (
    <div className="dashboard-container animate-fade-in">
      <div className="dashboard-header">
        <div className="dashboard-title">
          <h1>Welcome, {user.name}!</h1>
          <p>Student Performance Analysis & Grade Tracking Dashboard</p>
        </div>
        {user.role === 'teacher' && (
          <button className="btn-primary" onClick={() => setShowAddModal(true)} style={{ width: 'auto', padding: '0.6rem 1.25rem' }}>
            + Add Marks Record
          </button>
        )}
      </div>

      {/* Metrics Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">Class Average</div>
          <div className="metric-value" style={{ color: 'var(--primary)' }}>{avgScore}%</div>
          <div className="metric-sub">Across all subjects</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Highest Score</div>
          <div className="metric-value" style={{ color: 'var(--accent)' }}>{highestScore}/100</div>
          <div className="metric-sub">Top academic performance</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Pass Rate</div>
          <div className="metric-value" style={{ color: 'var(--success)' }}>{passRate}%</div>
          <div className="metric-sub">Score ≥ 50% threshold</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Total Records</div>
          <div className="metric-value" style={{ color: 'var(--text-main)' }}>{totalStudents}</div>
          <div className="metric-sub">Enrolled student marks</div>
        </div>
      </div>

      {/* Marks Analytics Table */}
      <div className="table-card">
        <div className="table-controls">
          <h3 style={{ fontSize: '1.1rem' }}>Student Marks Overview</h3>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <input
              type="text"
              className="search-input"
              placeholder="Search by student name or roll..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="filter-select"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
            >
              <option value="All">All Subjects</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Computer Science">Computer Science</option>
            </select>
          </div>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Student Name</th>
              <th>Subject</th>
              <th>Score</th>
              <th>Grade</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredMarks.length > 0 ? (
              filteredMarks.map((item) => {
                const { grade, class: gradeClass } = calculateGrade(item.score)
                const isPassed = item.score >= 50
                return (
                  <tr key={item.id}>
                    <td style={{ fontFamily: 'monospace', fontWeight: '600' }}>{item.roll}</td>
                    <td style={{ fontWeight: '600' }}>{item.name}</td>
                    <td>{item.subject}</td>
                    <td>
                      <strong>{item.score}</strong> / {item.maxScore}
                    </td>
                    <td>
                      <span className={`grade-badge ${gradeClass}`}>{grade}</span>
                    </td>
                    <td>
                      <span style={{ color: isPassed ? 'var(--success)' : 'var(--danger)', fontWeight: '600', fontSize: '0.85rem' }}>
                        {isPassed ? '✓ Pass' : '✕ Fail'}
                      </span>
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                  No student marks records match your search criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Record Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content animate-fade-in">
            <h3 style={{ marginBottom: '1rem' }}>Add Student Record</h3>
            <form onSubmit={handleAddStudent}>
              <div className="form-group">
                <label className="form-label">Student Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Jordan Lee"
                  style={{ paddingLeft: '1rem' }}
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Roll Number</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. ST-109"
                  style={{ paddingLeft: '1rem' }}
                  value={newStudent.roll}
                  onChange={(e) => setNewStudent({ ...newStudent, roll: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <select
                  className="form-input"
                  style={{ paddingLeft: '1rem' }}
                  value={newStudent.subject}
                  onChange={(e) => setNewStudent({ ...newStudent, subject: e.target.value })}
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Computer Science">Computer Science</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Score (out of 100)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  className="form-input"
                  placeholder="e.g. 88"
                  style={{ paddingLeft: '1rem' }}
                  value={newStudent.score}
                  onChange={(e) => setNewStudent({ ...newStudent, score: e.target.value })}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.25rem' }}>
                <button
                  type="button"
                  className="btn-demo"
                  style={{ padding: '0.6rem' }}
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary" style={{ padding: '0.6rem' }}>
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
