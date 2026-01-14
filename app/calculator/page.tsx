export default function CalculatorPage() {
  return (
    <div className="page calculator">
      <h1>Financing Calculator</h1>
      <p className="page-description">
        Calculate your financing terms and compare models.
      </p>

      <div className="calculator-container">
        <section className="calculator-form">
          <h2>Your Parameters</h2>
          
          <div className="form-group">
            <label htmlFor="propertyPrice">Property Price (€)</label>
            <input 
              type="number" 
              id="propertyPrice" 
              name="propertyPrice"
              defaultValue={150000}
            />
          </div>

          <div className="form-group">
            <label htmlFor="downPayment">Down Payment (€)</label>
            <input 
              type="number" 
              id="downPayment" 
              name="downPayment"
              defaultValue={30000}
            />
          </div>

          <div className="form-group">
            <label htmlFor="loanTerm">Loan Term (years)</label>
            <input 
              type="number" 
              id="loanTerm" 
              name="loanTerm"
              defaultValue={20}
            />
          </div>

          <div className="form-group">
            <label htmlFor="interestRate">Interest Rate (%)</label>
            <input 
              type="number" 
              id="interestRate" 
              name="interestRate"
              defaultValue={7.0}
              step={0.1}
            />
          </div>

          <button type="button" className="btn btn-primary">
            Calculate
          </button>
        </section>

        <section className="calculator-results">
          <h2>Results</h2>
          <p>Enter parameters and click Calculate to see results.</p>
        </section>
      </div>

      <p className="disclaimer">
        Illustrative only. Final terms depend on asset valuation and member profile.
      </p>
    </div>
  )
}
