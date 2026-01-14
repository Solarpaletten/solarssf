// Solar Social Finance — Calculator Logic
// Implementation of docs/finance/SSF_CALCULATOR_LOGIC.md

import { CALCULATOR_MODELS, CALCULATOR_LIMITS } from './constants'

// ============================================
// TYPES
// ============================================

export interface CalculatorInput {
  propertyPrice: number
  downPayment: number
  loanTerm: number
  interestRate: number
}

export interface CalculatorResult {
  inputs: {
    propertyPrice: number
    downPayment: number
    downPaymentPercent: number
    loanAmount: number
    loanTerm: number
    interestRate: number
  }
  common: {
    monthlyPayment: number
    totalRepayment: number
    totalInterest: number
  }
  models: Record<string, ModelResult>
  savings: {
    absolute: number
    percent: number
  }
}

export interface ModelResult {
  name: string
  maxCollateral: number
  collateralMultiplier: number
  hiddenReserve: number
  maxPenalties: number
  penalties6Months: number
  penaltyDailyRate: number
  penaltyAnnualRate: number
  maxLiability: number
  restructuringGuaranteed: boolean
  residualDebtAfterSale: boolean
}

// ============================================
// VALIDATION
// ============================================

export function validateInput(input: CalculatorInput): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  const { propertyPrice, downPayment, loanTerm, interestRate } = input

  if (propertyPrice <= 0) {
    errors.push('Property price must be positive')
  }

  if (propertyPrice < CALCULATOR_LIMITS.propertyPrice.min) {
    errors.push(`Property price must be at least €${CALCULATOR_LIMITS.propertyPrice.min}`)
  }

  if (propertyPrice > CALCULATOR_LIMITS.propertyPrice.max) {
    errors.push(`Property price must not exceed €${CALCULATOR_LIMITS.propertyPrice.max}`)
  }

  if (downPayment < 0) {
    errors.push('Down payment cannot be negative')
  }

  if (downPayment >= propertyPrice) {
    errors.push('Down payment must be less than property price')
  }

  const loanAmount = propertyPrice - downPayment
  if (loanAmount < CALCULATOR_LIMITS.loanAmount.min) {
    errors.push(`Loan amount must be at least €${CALCULATOR_LIMITS.loanAmount.min}`)
  }

  if (loanTerm < CALCULATOR_LIMITS.loanTerm.min || loanTerm > CALCULATOR_LIMITS.loanTerm.max) {
    errors.push(`Loan term must be ${CALCULATOR_LIMITS.loanTerm.min}-${CALCULATOR_LIMITS.loanTerm.max} years`)
  }

  if (interestRate < CALCULATOR_LIMITS.interestRate.min || interestRate > CALCULATOR_LIMITS.interestRate.max) {
    errors.push(`Interest rate must be ${CALCULATOR_LIMITS.interestRate.min}-${CALCULATOR_LIMITS.interestRate.max}%`)
  }

  return { valid: errors.length === 0, errors }
}

// ============================================
// CALCULATIONS
// ============================================

/**
 * Calculate monthly payment using annuity formula
 */
export function calculateMonthlyPayment(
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

  return round(payment)
}

/**
 * Calculate total repayment
 */
export function calculateTotalRepayment(monthlyPayment: number, termYears: number): number {
  return round(monthlyPayment * termYears * 12)
}

/**
 * Calculate total interest
 */
export function calculateTotalInterest(totalRepayment: number, loanAmount: number): number {
  return round(totalRepayment - loanAmount)
}

/**
 * Calculate maximum collateral for a model
 */
export function calculateMaxCollateral(loanAmount: number, modelId: string): number {
  const model = CALCULATOR_MODELS[modelId as keyof typeof CALCULATOR_MODELS]
  return round(loanAmount * model.collateralMultiplier)
}

/**
 * Calculate maximum penalties for a model
 */
export function calculateMaxPenalties(loanAmount: number, modelId: string): number {
  const model = CALCULATOR_MODELS[modelId as keyof typeof CALCULATOR_MODELS]
  return round(loanAmount * model.penaltyCapPercent)
}

/**
 * Calculate penalties for 6 months of arrears
 */
export function calculatePenalties6Months(loanAmount: number, modelId: string): number {
  const model = CALCULATOR_MODELS[modelId as keyof typeof CALCULATOR_MODELS]
  const days = 180
  const uncapped = loanAmount * (model.penaltyDailyRate / 100) * days

  if ('penaltyCap' in model && model.penaltyCap) {
    const maxPenalty = loanAmount * model.penaltyCap
    return round(Math.min(uncapped, maxPenalty))
  }

  return round(uncapped)
}

/**
 * Round to 2 decimal places
 */
function round(value: number): number {
  return Math.round(value * 100) / 100
}

// ============================================
// MAIN CALCULATION
// ============================================

export function calculate(input: CalculatorInput): CalculatorResult {
  const { propertyPrice, downPayment, loanTerm, interestRate } = input
  const loanAmount = propertyPrice - downPayment

  // Common calculations
  const monthlyPayment = calculateMonthlyPayment(loanAmount, interestRate, loanTerm)
  const totalRepayment = calculateTotalRepayment(monthlyPayment, loanTerm)
  const totalInterest = calculateTotalInterest(totalRepayment, loanAmount)

  // Calculate for each model
  const models: Record<string, ModelResult> = {}

  for (const [key, model] of Object.entries(CALCULATOR_MODELS)) {
    const maxCollateral = calculateMaxCollateral(loanAmount, key)
    const maxPenalties = calculateMaxPenalties(loanAmount, key)

    models[key] = {
      name: model.name,
      maxCollateral,
      collateralMultiplier: model.collateralMultiplier,
      hiddenReserve: round(maxCollateral - loanAmount),
      maxPenalties,
      penalties6Months: calculatePenalties6Months(loanAmount, key),
      penaltyDailyRate: model.penaltyDailyRate,
      penaltyAnnualRate: round(model.penaltyDailyRate * 365),
      maxLiability: round(maxCollateral + maxPenalties),
      restructuringGuaranteed: model.restructuringGuaranteed,
      residualDebtAfterSale: model.residualDebtAfterSale,
    }
  }

  // Calculate savings (SSF vs Credit Union)
  const ssfLiability = models.ssf.maxLiability
  const cuLiability = models.creditUnion.maxLiability

  return {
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
      absolute: round(cuLiability - ssfLiability),
      percent: Math.round(((cuLiability - ssfLiability) / cuLiability) * 100),
    },
  }
}
