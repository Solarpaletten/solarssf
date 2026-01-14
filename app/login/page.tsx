export default function LoginPage() {
  return (
    <div className="page login">
      <h1>Login</h1>
      <p className="page-description">
        Sign in to your Solar Social Finance account.
      </p>

      <form className="auth-form">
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
          <label htmlFor="password">Password</label>
          <input 
            type="password" 
            id="password" 
            name="password"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Sign In
        </button>

        <div className="form-links">
          <a href="/register">Don&apos;t have an account? Register</a>
        </div>
      </form>
    </div>
  )
}
