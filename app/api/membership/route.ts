import { NextResponse } from 'next/server'

/**
 * Membership plans
 */
const PLANS = [
  {
    code: 'basic',
    name: 'Basic',
    price: 9.9,
    currency: 'EUR',
    period: 'month',
    features: [
      'Access to calculator',
      'Checklists and templates',
      '1 consultation (30 min)',
      'Email support',
    ],
    recommended: false,
  },
  {
    code: 'annual',
    name: 'Annual',
    price: 99,
    currency: 'EUR',
    period: 'year',
    features: [
      'Everything in Basic',
      'Priority support',
      '2 consultations (60 min each)',
      'Document review',
    ],
    recommended: true,
    savings: '17%',
  },
  {
    code: 'premium',
    name: 'Premium',
    price: 299,
    currency: 'EUR',
    period: 'year',
    features: [
      'Everything in Annual',
      'Personal manager',
      'Document fast-track',
      'Priority restructuring support',
      'Unlimited consultations',
    ],
    recommended: false,
  },
]

/**
 * GET /api/membership
 * Returns available plans
 */
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    data: {
      plans: PLANS,
      currency: 'EUR',
    },
    timestamp: new Date().toISOString(),
  })
}

/**
 * POST /api/membership
 * Mock purchase plan
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { planCode, userId } = body

    // Validate plan
    const plan = PLANS.find((p) => p.code === planCode)
    if (!plan) {
      return NextResponse.json(
        { status: 'error', message: 'Invalid plan code' },
        { status: 400 }
      )
    }

    // Mock purchase response
    const membership = {
      id: `mem_${Date.now()}`,
      userId: userId || 'anonymous',
      plan: plan.code,
      planName: plan.name,
      price: plan.price,
      currency: plan.currency,
      period: plan.period,
      status: 'pending',
      createdAt: new Date().toISOString(),
      // In real implementation: payment URL, Stripe session, etc.
      paymentUrl: `/checkout?plan=${plan.code}`,
    }

    return NextResponse.json({
      status: 'ok',
      data: {
        membership,
        message: 'Membership created. Redirect to payment.',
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
