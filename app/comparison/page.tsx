export default function ComparisonPage() {
  return (
    <div className="page comparison">
      <h1>Model Comparison</h1>
      <p className="page-description">
        Compare financing models side by side. Facts only.
      </p>

      <section className="comparison-full">
        <table>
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
              <td>1.0–1.1×</td>
              <td>1.3–2.0×</td>
              <td><strong>≤1.2×</strong></td>
            </tr>
            <tr>
              <td>Daily Penalty Rate</td>
              <td>0.01–0.03%</td>
              <td>0.03–0.05%</td>
              <td><strong>≤0.01%</strong></td>
            </tr>
            <tr>
              <td>Penalty Cap</td>
              <td>Usually exists</td>
              <td>Usually none</td>
              <td><strong>≤5% of loan</strong></td>
            </tr>
            <tr>
              <td>Restructuring</td>
              <td>At bank discretion</td>
              <td>Rare</td>
              <td><strong>Guaranteed</strong></td>
            </tr>
            <tr>
              <td>Residual Debt After Sale</td>
              <td>Possible</td>
              <td>Likely</td>
              <td><strong>None</strong></td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="cta">
        <h2>Want These Terms?</h2>
        <div className="cta-buttons">
          <a href="/calculator" className="btn btn-primary">Calculate Your Terms</a>
          <a href="/membership" className="btn btn-secondary">Join SSF</a>
        </div>
      </section>
    </div>
  )
}
