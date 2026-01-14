import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Solar Social Finance',
  description: 'Fair real estate financing for underserved borrowers',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <nav className="nav">
            <a href="/" className="logo">Solar Social Finance</a>
            <div className="nav-links">
              <a href="/calculator">Calculator</a>
              <a href="/comparison">Comparison</a>
              <a href="/membership">Membership</a>
              <a href="/about">About</a>
              <a href="/login">Login</a>
            </div>
          </nav>
        </header>

        <main className="main">
          {children}
        </main>

        <footer className="footer">
          <p>© 2026 Solar Social Finance. Not a bank. Not financial advice.</p>
        </footer>
      </body>
    </html>
  )
}