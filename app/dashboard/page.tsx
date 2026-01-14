export default function DashboardPage() {
  return (
    <div className="page dashboard">
      <h1>Member Dashboard</h1>
      <p className="page-description">
        Welcome back. Manage your membership and simulations.
      </p>

      <div className="dashboard-grid">
        <section className="dashboard-card">
          <h2>Membership</h2>
          <span className="status-badge active">Active</span>
          <p><strong>Plan:</strong> Annual</p>
          <p><strong>Valid until:</strong> January 12, 2027</p>
          <a href="/membership" className="btn btn-secondary">Manage Plan</a>
        </section>

        <section className="dashboard-card">
          <h2>Quick Actions</h2>
          <p><a href="/calculator">→ New Calculation</a></p>
          <p><a href="/comparison">→ Compare Models</a></p>
        </section>

        <section className="dashboard-card">
          <h2>Recent Simulations</h2>
          <p>No simulations yet.</p>
          <a href="/calculator" className="btn btn-primary">Create First Simulation</a>
        </section>

        <section className="dashboard-card">
          <h2>Profile</h2>
          <p><strong>Email:</strong> member@example.com</p>
          <p><strong>Country:</strong> Germany</p>
        </section>
      </div>
    </div>
  )
}
