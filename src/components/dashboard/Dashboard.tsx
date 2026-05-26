import { useState } from 'react'
import { Card, Button } from '../design-system'
import './dashboard.css'

interface DashboardStats {
  label: string
  value: string | number
  icon: string
}

export default function Dashboard() {
  const [user] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    joinDate: 'January 2024',
  })

  const stats: DashboardStats[] = [
    { label: 'Total Projects', value: 12, icon: '📁' },
    { label: 'Active Tasks', value: 8, icon: '✓' },
    { label: 'Completed', value: 45, icon: '✅' },
    { label: 'Team Members', value: 5, icon: '👥' },
  ]

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {user.name}!</p>
      </div>

      <div className="dashboard-content">
        <section className="dashboard-section">
          <h2>Quick Stats</h2>
          <div className="stats-grid">
            {stats.map((stat) => (
              <Card key={stat.label} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-content">
                  <p className="stat-label">{stat.label}</p>
                  <p className="stat-value">{stat.value}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="dashboard-section">
          <h2>Recent Activity</h2>
          <Card>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <p className="activity-title">Project Alpha Started</p>
                  <p className="activity-time">2 hours ago</p>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <p className="activity-title">Task Completed</p>
                  <p className="activity-time">5 hours ago</p>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot"></div>
                <div className="activity-content">
                  <p className="activity-title">Team Member Joined</p>
                  <p className="activity-time">1 day ago</p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="dashboard-section">
          <h2>Profile Information</h2>
          <Card>
            <div className="profile-info">
              <div className="profile-field">
                <label>Name</label>
                <p>{user.name}</p>
              </div>
              <div className="profile-field">
                <label>Email</label>
                <p>{user.email}</p>
              </div>
              <div className="profile-field">
                <label>Member Since</label>
                <p>{user.joinDate}</p>
              </div>
              <Button variant="secondary">Edit Profile</Button>
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}
