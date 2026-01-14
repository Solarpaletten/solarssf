import { NextResponse } from 'next/server'

/**
 * Calculator model constants
 */
const MODELS = {
  bank: {
    name: 'Traditional Bank',
    collateralMultiplier: 1.1,
    penaltyDailyRate: 0.02,
    penaltyCapPercent: 0.20,
    restructuringGuaranteed: false,
    residualDebtAfterSale: false,
  },
  creditUnion: {
    name: 'Credit Union',
    collateralMultiplier: 1.5,
    penaltyDailyRate: 0.05,
    penaltyCapPercent: 0.30,
    restructuringGuaranteed: false,
    residualDebtAfterSale: true,
  },
  ssf: {
    name: 'Solar Social Finance',
    collateralMultiplier: 1.2,
    penaltyDailyRate: 0.01,
    penaltyCapPercent: 0.05,
    restructuringGuaranteed: true,
    residualDebtAfterSale: false,
  },
}

/**
 * Calculate monthly payment (annuity formula)
 */
function calculateMonthlyPayment(
  loanAmount: number,
  annualRate: number,
  termYears: number
): number {
  const monthlyRate = annualRate / 100 / 12
  const numPayments = termYears * 12

  if (monthlyRate === 0) {
    return loanAmount / numPayments
  }

  const payment =
    loanAmount *
    ((monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1))

  return Math.round(payment * 100) / 100
}

/**
 * Round to 2 decimal places
 */
function round(value: number): number {
  return Math.round(value * 100) / 100
}

/**
 * GET /api/calculator
 * Returns calculator configuration
 */
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    data: {
      models: Object.keys(MODELS),
      limits: {
        propertyPrice: { min: 50000, max: 1000000 },
        downPayment: { min: 0 },
        loanTerm: { min: 1, max: 30 },
        interestRate: { min: 0, max: 20 },
      },
      defaults: {
        propertyPrice: 150000,
        downPayment: 30000,
        loanTerm: 20,
        interestRate: 7.0,
      },
    },
    timestamp: new Date().toISOString(),
  })
}

/**
 * POST /api/calculator
 * Calculate financing terms
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { propertyPrice, downPayment, loanTerm, interestRate } = body

    // Validation
    if (!propertyPrice || propertyPrice < 50000 || propertyPrice > 1000000) {
      return NextResponse.json(
        { status: 'error', message: 'Property price must be between €50,000 and €1,000,000' },
        { status: 400 }
      )
    }

    if (downPayment < 0 || downPayment >= propertyPrice) {
      return NextResponse.json(
        { status: 'error', message: 'Down payment must be less than property price' },
        { status: 400 }
      )
    }

    if (loanTerm < 1 || loanTerm > 30) {
      return NextResponse.json(
        { status: 'error', message: 'Loan term must be 1-30 years' },
        { status: 400 }
      )
    }

    if (interestRate < 0 || interestRate > 20) {
      return NextResponse.json(
        { status: 'error', message: 'Interest rate must be 0-20%' },
        { status: 400 }
      )
    }

    // Calculate
    const loanAmount = propertyPrice - downPayment
    const monthlyPayment = calculateMonthlyPayment(loanAmount, interestRate, loanTerm)
    const totalRepayment = round(monthlyPayment * loanTerm * 12)
    const totalInterest = round(totalRepayment - loanAmount)

    // Calculate for each model
    const models: Record<string, object> = {}

    for (const [key, model] of Object.entries(MODELS)) {
      const maxCollateral = round(loanAmount * model.collateralMultiplier)
      const hiddenReserve = round(maxCollateral - loanAmount)
      const maxPenalties = round(loanAmount * model.penaltyCapPercent)
      const penalties6Months = round(loanAmount * (model.penaltyDailyRate / 100) * 180)
      const cappedPenalties6Months = key === 'ssf' 
        ? Math.min(penalties6Months, maxPenalties) 
        : penalties6Months

      models[key] = {
        name: model.name,
        collateralMultiplier: model.collateralMultiplier,
        maxCollateral,
        hiddenReserve,
        penaltyDailyRate: model.penaltyDailyRate,
        penaltyAnnualRate: round(model.penaltyDailyRate * 365),
        maxPenalties,
        penalties6Months: cappedPenalties6Months,
        maxLiability: round(maxCollateral + maxPenalties),
        restructuringGuaranteed: model.restructuringGuaranteed,
        residualDebtAfterSale: model.residualDebtAfterSale,
      }
    }

    // Calculate savings (SSF vs Credit Union)
    const ssfLiability = (models.ssf as { maxLiability: number }).maxLiability
    const cuLiability = (models.creditUnion as { maxLiability: number }).maxLiability

    const result = {
      inputs: {
        propertyPrice,
        downPayment,
        downPaymentPercent: Math.round((downPayment / propertyPrice) * 100),
        loanAmount,
        loanTerm,
        interestRate,
      },
      common: {
        monthlyPayment,
        totalRepayment,
        totalInterest,
      },
      models,
      savings: {
        vsCreditUnion: {
          absolute: round(cuLiability - ssfLiability),
          percent: Math.round(((cuLiability - ssfLiability) / cuLiability) * 100),
        },
      },
    }

    return NextResponse.json({
      status: 'ok',
      data: result,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid request body' },
      { status: 400 }
    )
  }
}
