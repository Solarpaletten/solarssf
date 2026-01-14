export default function HomePage() {
  return (
    <div className="page home">
      <section className="hero">
        <h1>Fair Real Estate Financing</h1>
        <p className="subtitle">
          Mortgages without hidden terms. Transparent rules. Your right to exit.
        </p>
        <div className="cta-buttons">
          <a href="/calculator" className="btn btn-primary">Calculate Your Terms</a>
          <a href="/membership" className="btn btn-secondary">Join the Fund</a>
        </div>
      </section>

      <section className="principles">
        <h2>Three Principles</h2>
        <div className="principles-grid">
          <div className="principle-card">
            <span className="icon">🔒</span>
            <h3>Limited Collateral</h3>
            <p>Maximum 120% of loan amount. No hidden multipliers.</p>
          </div>
          <div className="principle-card">
            <span className="icon">📊</span>
            <h3>Transparent Terms</h3>
            <p>All formulas with examples. All risks before signing.</p>
          </div>
          <div className="principle-card">
            <span className="icon">🤝</span>
            <h3>Right to Exit</h3>
            <p>Restructuring guaranteed. Sale clears the debt.</p>
          </div>
        </div>
      </section>

      <section className="comparison-preview">
        <h2>Compare for Yourself</h2>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Bank</th>
              <th>Credit Union</th>
              <th>SSF</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Collateral Multiplier</td>
              <td>1.0–1.2×</td>
              <td>1.5–2.0×</td>
              <td><strong>≤1.2×</strong></td>
            </tr>
            <tr>
              <td>Penalty Cap</td>
              <td>Limited</td>
              <td>Uncapped</td>
              <td><strong>≤5%</strong></td>
            </tr>
            <tr>
              <td>Restructuring</td>
              <td>Optional</td>
              <td>Rare</td>
              <td><strong>Guaranteed</strong></td>
            </tr>
            <tr>
              <td>Debt After Sale</td>
              <td>Possible</td>
              <td>Likely</td>
              <td><strong>None</strong></td>
            </tr>
          </tbody>
        </table>
        <a href="/comparison" className="btn">See Full Comparison</a>
      </section>

      <section className="cta-final">
        <h2>Ready for Fair Terms?</h2>
        <p>Start with membership. No obligations. Cancel anytime.</p>
        <a href="/membership" className="btn btn-primary">Join for €99/year</a>
      </section>
    </div>
  )
}