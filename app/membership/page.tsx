export default function MembershipPage() {
  return (
    <div className="page membership">
      <h1>Fund Membership</h1>
      <p className="page-description">
        Join Solar Social Finance to access fair financing.
      </p>

      <section className="plans">
        <div className="plan-card">
          <h2>Basic</h2>
          <div className="price">
            <span className="amount">€9.90</span>
            <span className="period">/month</span>
          </div>
          <ul className="features">
            <li>✓ Access to calculator</li>
            <li>✓ Checklists and templates</li>
            <li>✓ 1 consultation (30 min)</li>
            <li>✓ Email support</li>
          </ul>
          <a href="/register?plan=basic" className="btn btn-secondary">
            Choose Basic
          </a>
        </div>

        <div className="plan-card featured">
          <div className="badge">Recommended</div>
          <h2>Annual</h2>
          <div className="price">
            <span className="amount">€99</span>
            <span className="period">/year</span>
          </div>
          <ul className="features">
            <li>✓ Everything in Basic</li>
            <li>✓ Priority support</li>
            <li>✓ 2 consultations (60 min each)</li>
            <li>✓ Document review</li>
          </ul>
          <a href="/register?plan=annual" className="btn btn-primary">
            Choose Annual
          </a>
        </div>

        <div className="plan-card">
          <h2>Premium</h2>
          <div className="price">
            <span className="amount">€299</span>
            <span className="period">/year</span>
          </div>
          <ul className="features">
            <li>✓ Everything in Annual</li>
            <li>✓ Personal manager</li>
            <li>✓ Document fast-track</li>
            <li>✓ Priority restructuring</li>
          </ul>
          <a href="/register?plan=premium" className="btn btn-secondary">
            Choose Premium
          </a>
        </div>
      </section>
    </div>
  )
}
