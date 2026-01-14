import { NextResponse } from 'next/server'

/**
 * Comparison matrix data
 * Static, matches /comparison UI
 */
const COMPARISON_MATRIX = {
  categories: [
    {
      id: 'collateral',
      name: 'Collateral Structure',
      rows: [
        {
          parameter: 'Mortgage Type',
          bank: 'Standard',
          creditUnion: 'Maximum (Maximalhypothek)',
          ssf: 'Limited',
        },
        {
          parameter: 'Collateral Multiplier',
          bank: '1.0–1.1×',
          creditUnion: '1.3–2.0×',
          ssf: '≤1.2×',
          ssfHighlight: true,
        },
        {
          parameter: 'Hidden Reserve',
          bank: '0–10%',
          creditUnion: '30–100%',
          ssf: '≤20%',
          ssfHighlight: true,
        },
      ],
    },
    {
      id: 'penalties',
      name: 'Penalty Structure',
      rows: [
        {
          parameter: 'Daily Penalty Rate',
          bank: '0.01–0.03%',
          creditUnion: '0.03–0.05%',
          ssf: '≤0.01%',
          ssfHighlight: true,
        },
        {
          parameter: 'Annual Penalty Rate',
          bank: '3.65–10.95%',
          creditUnion: '10.95–18.25%',
          ssf: '≤3.65%',
          ssfHighlight: true,
        },
        {
          parameter: 'Penalty Cap',
          bank: 'Usually exists',
          creditUnion: 'Usually none',
          ssf: '≤5% of loan',
          ssfHighlight: true,
        },
      ],
    },
    {
      id: 'payment',
      name: 'Payment Priority',
      rows: [
        {
          parameter: 'Payment Order',
          bank: 'Interest → Principal',
          creditUnion: 'Penalties → Interest → Principal',
          ssf: 'Principal (50%+) → Interest → Penalties',
          ssfHighlight: true,
        },
      ],
    },
    {
      id: 'restructuring',
      name: 'Restructuring',
      rows: [
        {
          parameter: 'Availability',
          bank: 'At bank discretion',
          creditUnion: 'Rare',
          ssf: 'Guaranteed by contract',
          ssfHighlight: true,
        },
        {
          parameter: 'Payment Holidays',
          bank: 'Possible',
          creditUnion: 'Rare',
          ssf: 'Up to 6 months',
          ssfHighlight: true,
        },
        {
          parameter: 'Term Extension',
          bank: 'Possible',
          creditUnion: 'Rare',
          ssf: 'Up to 5 years',
          ssfHighlight: true,
        },
        {
          parameter: 'Penalties During Restructuring',
          bank: 'Continue',
          creditUnion: 'Continue',
          ssf: 'Frozen',
          ssfHighlight: true,
        },
      ],
    },
    {
      id: 'exit',
      name: 'After Collateral Sale',
      rows: [
        {
          parameter: 'Residual Debt',
          bank: 'Possible',
          creditUnion: 'Likely',
          ssf: 'None — sale closes all debt',
          ssfHighlight: true,
        },
        {
          parameter: 'Surplus',
          bank: 'To borrower',
          creditUnion: 'Often to lender',
          ssf: 'To borrower',
          ssfHighlight: true,
        },
      ],
    },
    {
      id: 'rates',
      name: 'Interest Rates',
      rows: [
        {
          parameter: 'Typical Range',
          bank: '4–7%',
          creditUnion: '6–10%',
          ssf: '6–9%',
        },
      ],
    },
    {
      id: 'requirements',
      name: 'Borrower Requirements',
      rows: [
        {
          parameter: 'Income Documentation',
          bank: 'Strict',
          creditUnion: 'Flexible',
          ssf: 'Flexible',
        },
        {
          parameter: 'Credit History',
          bank: 'Required',
          creditUnion: 'Flexible',
          ssf: 'Flexible',
        },
        {
          parameter: 'Membership Required',
          bank: 'No',
          creditUnion: 'Yes',
          ssf: 'Yes',
        },
      ],
    },
    {
      id: 'transparency',
      name: 'Transparency',
      rows: [
        {
          parameter: 'Contract Length',
          bank: '30–50 pages',
          creditUnion: '40–60 pages',
          ssf: '≤15 pages',
          ssfHighlight: true,
        },
        {
          parameter: 'Language',
          bank: 'Legal jargon',
          creditUnion: 'Legal jargon',
          ssf: 'Simplified',
          ssfHighlight: true,
        },
        {
          parameter: 'Informed Consent Checklist',
          bank: 'No',
          creditUnion: 'No',
          ssf: 'Mandatory',
          ssfHighlight: true,
        },
      ],
    },
  ],
  example: {
    loanAmount: 120000,
    loanTerm: 20,
    interestRate: 7,
    results: {
      bank: {
        maxCollateral: 132000,
        penalties6Months: 4320,
        maxPenalties: 24000,
        maxLiability: 156000,
      },
      creditUnion: {
        maxCollateral: 180000,
        penalties6Months: 10800,
        maxPenalties: 36000,
        maxLiability: 216000,
      },
      ssf: {
        maxCollateral: 144000,
        penalties6Months: 2160,
        maxPenalties: 6000,
        maxLiability: 150000,
      },
    },
  },
  recommendations: {
    bank: 'Stable employment, good credit history, standard income documentation',
    creditUnion: 'Flexible requirements but higher risk exposure',
    ssf: 'Non-standard income, rejected by banks, need protection and restructuring guarantee',
  },
}

/**
 * GET /api/comparison
 * Returns comparison matrix
 */
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    data: COMPARISON_MATRIX,
    timestamp: new Date().toISOString(),
  })
}
