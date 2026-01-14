// Solar Social Finance — Constants

// ============================================
// MEMBERSHIP PLANS
// ============================================

export const MEMBERSHIP_PLANS = {
  BASIC: {
    id: 'BASIC',
    name: 'Basic',
    price: 9.90,
    currency: 'EUR',
    period: 'month',
    features: [
      'Access to calculator',
      'Checklists and templates',
      '1 consultation (30 min)',
      'Email support',
    ],
  },
  ANNUAL: {
    id: 'ANNUAL',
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
  },
  PREMIUM: {
    id: 'PREMIUM',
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
  },
} as const

// ============================================
// CALCULATOR MODELS
// ============================================

export const CALCULATOR_MODELS = {
  traditional: {
    id: 'traditional',
    name: 'Traditional (Bank)',
    collateralMultiplier: 1.1,
    penaltyDailyRate: 0.02,
    penaltyCapPercent: 0.20,
    restructuringGuaranteed: false,
    residualDebtAfterSale: false,
  },
  creditUnion: {
    id: 'creditUnion',
    name: 'Credit Union',
    collateralMultiplier: 1.5,
    penaltyDailyRate: 0.05,
    penaltyCapPercent: 0.30,
    restructuringGuaranteed: false,
    residualDebtAfterSale: true,
  },
  ssf: {
    id: 'ssf',
    name: 'SSF',
    collateralMultiplier: 1.2,
    penaltyDailyRate: 0.01,
    penaltyCap: 0.05,
    penaltyCapPercent: 0.05,
    restructuringGuaranteed: true,
    residualDebtAfterSale: false,
  },
} as const

// ============================================
// CALCULATOR LIMITS
// ============================================

export const CALCULATOR_LIMITS = {
  propertyPrice: { min: 50000, max: 1000000 },
  downPayment: { min: 0 },
  loanTerm: { min: 1, max: 30 },
  interestRate: { min: 0, max: 20 },
  loanAmount: { min: 10000, max: 1000000 },
} as const

// ============================================
// COUNTRIES
// ============================================

export const SUPPORTED_COUNTRIES = [
  { code: 'DE', name: 'Germany' },
  { code: 'LT', name: 'Lithuania' },
  { code: 'CH', name: 'Switzerland' },
  { code: 'AT', name: 'Austria' },
] as const

// ============================================
// APP CONFIG
// ============================================

export const APP_CONFIG = {
  name: 'Solar Social Finance',
  shortName: 'SSF',
  version: '1.0.0',
  defaultCurrency: 'EUR',
  defaultLanguage: 'en',
  supportEmail: 'support@solarsocialfinance.eu',
} as const