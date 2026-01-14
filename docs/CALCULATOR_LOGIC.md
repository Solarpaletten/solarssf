# Calculator Logic

**Solar Social Finance — Business Rules and Formulas**

---

## Overview

The SSF Calculator compares three financing models:
1. **Traditional Bank** — Standard mortgage
2. **Credit Union** — Higher risk, flexible requirements
3. **SSF** — Fair terms with contractual protections

This document defines the formulas, constraints, and business logic that make SSF "fair."

---

## Input Parameters

| Parameter | Symbol | Range | Default |
|-----------|--------|-------|---------|
| Property Price | P | €50,000 – €1,000,000 | €150,000 |
| Down Payment | D | €0 – P | €30,000 |
| Loan Term | T | 1 – 30 years | 20 |
| Interest Rate | r | 0 – 20% | 7% |

**Derived:**
- Loan Amount: `L = P - D`
- Down Payment %: `D% = D / P × 100`

---

## Core Formulas

### Monthly Payment (Annuity)

```
M = L × [i(1+i)^n] / [(1+i)^n - 1]

Where:
  M = Monthly payment
  L = Loan amount
  i = Monthly interest rate (r / 12 / 100)
  n = Number of payments (T × 12)
```

**Example:** L = €120,000, r = 7%, T = 20
```
i = 7 / 12 / 100 = 0.00583
n = 20 × 12 = 240
M = 120,000 × [0.00583 × 1.00583^240] / [1.00583^240 - 1]
M = €930.46
```

### Total Repayment

```
Total = M × n
```

**Example:** €930.46 × 240 = **€223,310.40**

### Total Interest

```
Interest = Total - L
```

**Example:** €223,310.40 - €120,000 = **€103,310.40**

---

## Model Comparison

### Model Parameters

| Parameter | Bank | Credit Union | SSF |
|-----------|------|--------------|-----|
| Collateral Multiplier | 1.1× | 1.5× | **1.2×** |
| Daily Penalty Rate | 0.02% | 0.05% | **0.01%** |
| Penalty Cap | 20% | 30% | **5%** |
| Restructuring | Optional | Rare | **Guaranteed** |
| Residual Debt | Possible | Likely | **None** |

### Maximum Collateral

```
MaxCollateral = L × CollateralMultiplier
```

| Model | Multiplier | €120,000 Loan |
|-------|------------|---------------|
| Bank | 1.1× | €132,000 |
| Credit Union | 1.5× | €180,000 |
| SSF | 1.2× | **€144,000** |

**What this means:** The "hidden reserve" is money the lender can claim beyond your loan amount. SSF limits this to 20% (vs 50% at credit unions).

### Hidden Reserve

```
HiddenReserve = MaxCollateral - L
```

| Model | €120,000 Loan |
|-------|---------------|
| Bank | €12,000 |
| Credit Union | €60,000 |
| SSF | **€24,000** |

### Penalty Calculations

**Daily Penalty:**
```
DailyPenalty = L × DailyRate / 100
```

**6-Month Penalties (180 days):**
```
Penalties6Mo = L × DailyRate / 100 × 180
```

| Model | Daily Rate | 6-Month Penalties |
|-------|------------|-------------------|
| Bank | 0.02% | €4,320 |
| Credit Union | 0.05% | €10,800 |
| SSF | 0.01% | **€2,160** |

### Maximum Penalties (Capped)

```
MaxPenalties = L × PenaltyCap
```

| Model | Cap | €120,000 Loan |
|-------|-----|---------------|
| Bank | 20% | €24,000 |
| Credit Union | 30% | €36,000 |
| SSF | 5% | **€6,000** |

**SSF Difference:** Penalties stop at 5%. Even 5 years of non-payment cannot exceed €6,000.

### Maximum Total Liability

```
MaxLiability = MaxCollateral + MaxPenalties
```

| Model | Calculation | Total |
|-------|-------------|-------|
| Bank | €132,000 + €24,000 | €156,000 |
| Credit Union | €180,000 + €36,000 | **€216,000** |
| SSF | €144,000 + €6,000 | **€150,000** |

---

## What Makes SSF "Fair"

### 1. Limited Collateral (≤1.2×)

**Problem:** Credit unions register "maximum mortgages" (Maximalhypothek) at 1.5–2× the loan amount. If you borrow €100,000, they can claim €150,000–€200,000.

**SSF Solution:** Collateral capped at 120%. Borrow €100,000, max claim is €120,000.

### 2. Capped Penalties (≤5%)

**Problem:** Credit union penalties compound daily at 0.05%. On €100,000:
- 1 month late: €1,500
- 6 months late: €9,000
- 1 year late: €18,250
- No cap: Can exceed loan itself

**SSF Solution:** 
- Lower rate (0.01%/day)
- Hard cap at 5% of loan (€5,000 max on €100,000)
- Penalties frozen during restructuring

### 3. Payment Priority

**Credit Union Order:**
1. Penalties first
2. Interest second
3. Principal last
→ Debt grows, principal never shrinks

**SSF Order:**
1. Principal first (≥50%)
2. Interest second
3. Penalties last
→ Your actual debt decreases every payment

### 4. Guaranteed Restructuring

**Credit Union:** Restructuring is "at their discretion." Often denied.

**SSF Contract Guarantees:**
- Up to 6 months payment holiday
- Up to 5 years term extension
- Penalties frozen during restructuring
- Must attempt restructuring before enforcement

### 5. No Residual Debt

**Credit Union:** You sell the property for €90,000, but owe €120,000. You still owe €30,000 after losing your home.

**SSF:** Sale of property closes all debt. Period. Surplus goes to borrower.

---

## Savings Calculation

### SSF vs Credit Union

```
SavingsAbsolute = CU_MaxLiability - SSF_MaxLiability
SavingsPercent = SavingsAbsolute / CU_MaxLiability × 100
```

**Example (€120,000 loan):**
```
SavingsAbsolute = €216,000 - €150,000 = €66,000
SavingsPercent = €66,000 / €216,000 × 100 = 31%
```

**Result:** SSF reduces maximum liability by **€66,000 (31%)**.

---

## Full Example

### Inputs
- Property: €150,000
- Down Payment: €30,000 (20%)
- Loan: €120,000
- Term: 20 years
- Rate: 7%

### Common Results
- Monthly Payment: €930.46
- Total Repayment: €223,310.40
- Total Interest: €103,310.40

### Model Comparison

| Metric | Bank | Credit Union | SSF |
|--------|------|--------------|-----|
| Collateral | €132,000 | €180,000 | **€144,000** |
| Hidden Reserve | €12,000 | €60,000 | **€24,000** |
| 6-Mo Penalties | €4,320 | €10,800 | **€2,160** |
| Max Penalties | €24,000 | €36,000 | **€6,000** |
| Max Liability | €156,000 | €216,000 | **€150,000** |
| Restructuring | Maybe | Unlikely | **Guaranteed** |
| Residual Debt | Possible | Likely | **None** |

### Risk Scenario: 6 Months Late

| Metric | Bank | Credit Union | SSF |
|--------|------|--------------|-----|
| Principal Owed | €120,000 | €120,000 | €120,000 |
| Penalties | €4,320 | €10,800 | **€2,160** |
| Total Due | €124,320 | €130,800 | **€122,160** |
| Can Restructure? | Maybe | Unlikely | **Yes** |

### Worst Case: Property Sold for €100,000

| Metric | Bank | Credit Union | SSF |
|--------|------|--------------|-----|
| Sale Proceeds | €100,000 | €100,000 | €100,000 |
| Amount Claimed | €132,000 | €180,000 | €144,000 |
| Shortfall | €32,000 | €80,000 | €44,000 |
| After Sale Debt | €32,000 | €80,000 | **€0** |
| Surplus to Borrower | €0 | €0 | **Any excess** |

---

## Implementation Notes

### Validation Rules

```typescript
if (propertyPrice < 50000 || propertyPrice > 1000000) {
  error("Property price must be €50,000 – €1,000,000")
}

if (downPayment >= propertyPrice) {
  error("Down payment must be less than property price")
}

if (loanTerm < 1 || loanTerm > 30) {
  error("Loan term must be 1-30 years")
}

if (interestRate < 0 || interestRate > 20) {
  error("Interest rate must be 0-20%")
}
```

### Rounding

All monetary values rounded to 2 decimal places:
```typescript
function round(value: number): number {
  return Math.round(value * 100) / 100
}
```

### Edge Cases

| Case | Handling |
|------|----------|
| 0% interest | Use simple division: `L / n` |
| Down payment = 0 | Valid, loan = property price |
| 30-year term | Valid, more interest paid |

---

## Legal Disclaimer

These calculations are **illustrative only**. Actual loan terms depend on:
- Individual risk assessment
- Property valuation
- Jurisdiction
- Partner institution policies

Solar Social Finance is not a bank and does not provide financial advice.

---

*Version: 1.0.0 | Last updated: January 2026*
