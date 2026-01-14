import { NextResponse } from 'next/server'

/**
 * Mock user profile
 */
const MOCK_PROFILE = {
  id: 'user_mock_001',
  email: 'member@example.com',
  name: 'John Doe',
  phone: '+49 123 456789',
  country: 'DE',
  language: 'en',
  createdAt: '2026-01-12T10:00:00Z',
  membership: {
    plan: 'annual',
    planName: 'Annual',
    status: 'active',
    startDate: '2026-01-12',
    validUntil: '2027-01-12',
  },
  stats: {
    simulationsCount: 5,
    lastSimulation: '2026-01-13T08:30:00Z',
    consultationsUsed: 1,
    consultationsRemaining: 1,
  },
}

/**
 * GET /api/user
 * Get current user profile
 */
export async function GET() {
  // Mock: return demo profile
  // In real implementation: get user from session, fetch from DB
  return NextResponse.json({
    status: 'ok',
    data: {
      user: MOCK_PROFILE,
    },
    timestamp: new Date().toISOString(),
  })
}

/**
 * PUT /api/user
 * Update user profile
 */
export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { name, phone, country, language } = body

    // Validate at least one field
    if (!name && !phone && !country && !language) {
      return NextResponse.json(
        { status: 'error', message: 'At least one field required to update' },
        { status: 400 }
      )
    }

    // Mock update: merge with existing profile
    const updatedProfile = {
      ...MOCK_PROFILE,
      ...(name && { name }),
      ...(phone && { phone }),
      ...(country && { country }),
      ...(language && { language }),
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json({
      status: 'ok',
      data: {
        user: updatedProfile,
        message: 'Profile updated successfully',
      },
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid request body' },
      { status: 400 }
    )
  }
}
