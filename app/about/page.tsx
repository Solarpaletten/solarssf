export default function AboutPage() {
  return (
    <div className="page about">
      <h1>About Solar Social Finance</h1>
      <p className="page-description">
        Fair financing for those the bank rejected.
      </p>

      <section className="mission">
        <h2>Our Mission</h2>
        <p>
          Solar Social Finance provides transparent mortgage financing for borrowers 
          underserved by traditional banks. We believe that fair terms and borrower 
          protection should be the standard, not the exception.
        </p>
      </section>

      <section className="what-we-are">
        <h2>What We Are</h2>
        <ul>
          <li>A membership-based financing fund</li>
          <li>A platform for transparent mortgage comparison</li>
          <li>An advocate for borrower rights</li>
          <li>A community of members seeking fair terms</li>
        </ul>
      </section>

      <section className="what-we-are-not">
        <h2>What We Are Not</h2>
        <ul>
          <li>Not a licensed bank</li>
          <li>Not a financial advisor</li>
          <li>Not a quick-loan provider</li>
          <li>Not competing on interest rates</li>
        </ul>
      </section>

      <section className="cta">
        <h2>Ready to Learn More?</h2>
        <div className="cta-buttons">
          <a href="/comparison" className="btn btn-primary">Compare Models</a>
          <a href="/calculator" className="btn btn-secondary">Try Calculator</a>
        </div>
      </section>
    </div>
  )
}
