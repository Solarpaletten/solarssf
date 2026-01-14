export default function RegisterPage() {
  return (
    <div className="page register">
      <h1>Join Solar Social Finance</h1>
      <p className="page-description">
        Create your account and become a fund member.
      </p>

      <form className="auth-form">
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input 
            type="text" 
            id="name" 
            name="name"
            placeholder="John Doe"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input 
            type="email" 
            id="email" 
            name="email"
            placeholder="your@email.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="country">Country</label>
          <select id="country" name="country">
            <option value="">Select country</option>
            <option value="DE">Germany</option>
            <option value="LT">Lithuania</option>
            <option value="CH">Switzerland</option>
            <option value="AT">Austria</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input 
            type="password" 
            id="password" 
            name="password"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Create Account
        </button>

        <div className="form-links">
          <a href="/login">Already have an account? Sign in</a>
        </div>
      </form>
    </div>
  )
}
