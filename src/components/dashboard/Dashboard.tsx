import { Card } from '../design-system'
import { Button } from '../design-system'
import './dashboard.css'

export function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to your application dashboard</p>
      </div>

      <div className="dashboard-grid">
        <Card title="Getting Started" description="Learn how to use the application">
          <p>Start by exploring the features and familiarizing yourself with the interface.</p>
          <Button variant="primary">Learn More</Button>
        </Card>

        <Card title="Statistics" description="View your activity">
          <div className="stat-item">
            <span className="stat-label">Total Activities</span>
            <span className="stat-value">24</span>
          </div>
          <Button variant="secondary">View Details</Button>
        </Card>

        <Card title="Recent Updates" description="Latest changes">
          <ul className="update-list">
            <li>System updated to latest version</li>
            <li>New features added</li>
            <li>Performance improvements</li>
          </ul>
          <Button variant="secondary">View All</Button>
        </Card>

        <Card title="Quick Actions" description="Common tasks">
          <div className="action-buttons">
            <Button variant="outline" size="small">Create New</Button>
            <Button variant="outline" size="small">Export Data</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
