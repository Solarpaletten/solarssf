import { NextResponse } from 'next/server'

/**
 * Mock user for development
 */
const MOCK_USER = {
  id: 'user_mock_001',
  email: 'member@example.com',
  name: 'John Doe',
  country: 'DE',
  membership: {
    plan: 'annual',
    status: 'active',
    validUntil: '2027-01-12',
  },
}

/**
 * GET /api/auth
 * Check current session
 */
export async function GET() {
  // Mock: always return unauthenticated
  // In real implementation: check session cookie/token
  return NextResponse.json({
    status: 'ok',
    data: {
      authenticated: false,
      user: null,
    },
    timestamp: new Date().toISOString(),
  })
}

/**
 * POST /api/auth
 * Login or Register based on action
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { action, email, password, name, country } = body

    // Validate action
    if (!action || !['login', 'register'].includes(action)) {
      return NextResponse.json(
        { status: 'error', message: 'Action must be "login" or "register"' },
        { status: 400 }
      )
    }

    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { status: 'error', message: 'Valid email required' },
        { status: 400 }
      )
    }

    // Validate password
    if (!password || password.length < 6) {
      return NextResponse.json(
        { status: 'error', message: 'Password must be at least 6 characters' },
        { status: 400 }
      )
    }

    if (action === 'login') {
      // Mock login: always succeed
      return NextResponse.json({
        status: 'ok',
        data: {
          action: 'login',
          user: {
            ...MOCK_USER,
            email,
          },
          token: `token_${Date.now()}`,
          message: 'Login successful',
        },
        timestamp: new Date().toISOString(),
      })
    }

    if (action === 'register') {
      // Validate name for registration
      if (!name) {
        return NextResponse.json(
          { status: 'error', message: 'Name required for registration' },
          { status: 400 }
        )
      }

      // Mock registration: always succeed
      return NextResponse.json({
        status: 'ok',
        data: {
          action: 'register',
          user: {
            id: `user_${Date.now()}`,
            email,
            name,
            country: country || 'DE',
            membership: null,
          },
          token: `token_${Date.now()}`,
          message: 'Registration successful',
        },
        timestamp: new Date().toISOString(),
      })
    }

    return NextResponse.json(
      { status: 'error', message: 'Unknown action' },
      { status: 400 }
    )
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid request body' },
      { status: 400 }
    )
  }
}
