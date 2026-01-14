import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

/**
 * Mock simulations for when DB is not available
 */
const MOCK_SIMULATIONS = [
  {
    id: 'sim_001',
    propertyPrice: 150000,
    downPayment: 30000,
    loanTerm: 20,
    interestRate: 7.0,
    loanAmount: 120000,
    monthlyPayment: 930.46,
    createdAt: '2026-01-10T14:30:00Z',
  },
  {
    id: 'sim_002',
    propertyPrice: 200000,
    downPayment: 40000,
    loanTerm: 25,
    interestRate: 6.5,
    loanAmount: 160000,
    monthlyPayment: 1082.15,
    createdAt: '2026-01-08T09:15:00Z',
  },
]

/**
 * GET /api/simulation
 * Get user's simulations
 */
export async function GET(request: Request) {
  try {
    // Try to get from database
    const simulations = await prisma.simulation.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20,
    })

    return NextResponse.json({
      status: 'ok',
      data: {
        simulations: simulations.length > 0 ? simulations : MOCK_SIMULATIONS,
        count: simulations.length || MOCK_SIMULATIONS.length,
        source: simulations.length > 0 ? 'database' : 'mock',
      },
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    // Database not available, return mock data
    return NextResponse.json({
      status: 'ok',
      data: {
        simulations: MOCK_SIMULATIONS,
        count: MOCK_SIMULATIONS.length,
        source: 'mock',
      },
      timestamp: new Date().toISOString(),
    })
  }
}

/**
 * POST /api/simulation
 * Save a new simulation
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { propertyPrice, downPayment, loanTerm, interestRate, results, userId } = body

    // Validation
    if (!propertyPrice || !loanTerm || interestRate === undefined) {
      return NextResponse.json(
        { status: 'error', message: 'Missing required fields' },
        { status: 400 }
      )
    }

    try {
      // Try to save to database
      const simulation = await prisma.simulation.create({
        data: {
          propertyPrice,
          downPayment: downPayment || 0,
          loanTerm,
          interestRate,
          results: results || null,
          userId: userId || null,
        },
      })

      return NextResponse.json({
        status: 'ok',
        data: {
          simulation,
          saved: true,
          source: 'database',
        },
        timestamp: new Date().toISOString(),
      })
    } catch (dbError) {
      // Database not available, return mock response
      const mockSimulation = {
        id: `sim_${Date.now()}`,
        propertyPrice,
        downPayment: downPayment || 0,
        loanTerm,
        interestRate,
        results,
        createdAt: new Date().toISOString(),
      }

      return NextResponse.json({
        status: 'ok',
        data: {
          simulation: mockSimulation,
          saved: false,
          source: 'mock',
          message: 'Database unavailable, simulation not persisted',
        },
        timestamp: new Date().toISOString(),
      })
    }
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid request body' },
      { status: 400 }
    )
  }
}
