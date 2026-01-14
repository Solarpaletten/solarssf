# API Reference

**Solar Social Finance — REST API Documentation**

---

## Base URL

```
Production: https://your-domain.com/api
Development: http://localhost:3000/api
```

---

## Response Format

### Success Response
```json
{
  "status": "ok",
  "data": { ... },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Error description"
}
```

### HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad Request (invalid input) |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## Endpoints

### 1. Health Check

Check if the API is running.

```
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "data": {
    "service": "ssf-api",
    "version": "1.0.0",
    "environment": "development"
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

**Example:**
```bash
curl http://localhost:3000/api/health
```

---

### 2. Calculator

#### GET /api/calculator

Get calculator configuration and defaults.

**Response:**
```json
{
  "status": "ok",
  "data": {
    "models": ["traditional", "creditUnion", "ssf"],
    "limits": {
      "propertyPrice": { "min": 50000, "max": 1000000 },
      "downPayment": { "min": 0 },
      "loanTerm": { "min": 1, "max": 30 },
      "interestRate": { "min": 0, "max": 20 }
    },
    "defaults": {
      "propertyPrice": 150000,
      "downPayment": 30000,
      "loanTerm": 20,
      "interestRate": 7.0
    }
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

#### POST /api/calculator

Calculate financing terms for all models.

**Request:**
```json
{
  "propertyPrice": 150000,
  "downPayment": 30000,
  "loanTerm": 20,
  "interestRate": 7.0
}
```

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| propertyPrice | number | Yes | 50,000 – 1,000,000 |
| downPayment | number | Yes | 0 – propertyPrice |
| loanTerm | number | Yes | 1 – 30 years |
| interestRate | number | Yes | 0 – 20% |

**Response:**
```json
{
  "status": "ok",
  "data": {
    "inputs": {
      "propertyPrice": 150000,
      "downPayment": 30000,
      "downPaymentPercent": 20,
      "loanAmount": 120000,
      "loanTerm": 20,
      "interestRate": 7.0
    },
    "common": {
      "monthlyPayment": 930.46,
      "totalRepayment": 223310.4,
      "totalInterest": 103310.4
    },
    "models": {
      "bank": {
        "name": "Traditional Bank",
        "collateralMultiplier": 1.1,
        "maxCollateral": 132000,
        "hiddenReserve": 12000,
        "penaltyDailyRate": 0.02,
        "penaltyAnnualRate": 7.3,
        "maxPenalties": 24000,
        "penalties6Months": 4320,
        "maxLiability": 156000,
        "restructuringGuaranteed": false,
        "residualDebtAfterSale": false
      },
      "creditUnion": {
        "name": "Credit Union",
        "collateralMultiplier": 1.5,
        "maxCollateral": 180000,
        "hiddenReserve": 60000,
        "penaltyDailyRate": 0.05,
        "penaltyAnnualRate": 18.25,
        "maxPenalties": 36000,
        "penalties6Months": 10800,
        "maxLiability": 216000,
        "restructuringGuaranteed": false,
        "residualDebtAfterSale": true
      },
      "ssf": {
        "name": "Solar Social Finance",
        "collateralMultiplier": 1.2,
        "maxCollateral": 144000,
        "hiddenReserve": 24000,
        "penaltyDailyRate": 0.01,
        "penaltyAnnualRate": 3.65,
        "maxPenalties": 6000,
        "penalties6Months": 2160,
        "maxLiability": 150000,
        "restructuringGuaranteed": true,
        "residualDebtAfterSale": false
      }
    },
    "savings": {
      "vsCreditUnion": {
        "absolute": 66000,
        "percent": 31
      }
    }
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/calculator \
  -H "Content-Type: application/json" \
  -d '{"propertyPrice":150000,"downPayment":30000,"loanTerm":20,"interestRate":7}'
```

---

### 3. Comparison

#### GET /api/comparison

Get the full comparison matrix for all financing models.

**Response:**
```json
{
  "status": "ok",
  "data": {
    "categories": [
      {
        "id": "collateral",
        "name": "Collateral Structure",
        "rows": [
          {
            "parameter": "Collateral Multiplier",
            "bank": "1.0–1.1×",
            "creditUnion": "1.3–2.0×",
            "ssf": "≤1.2×",
            "ssfHighlight": true
          }
        ]
      }
    ],
    "example": {
      "loanAmount": 120000,
      "results": {
        "bank": { "maxLiability": 156000 },
        "creditUnion": { "maxLiability": 216000 },
        "ssf": { "maxLiability": 150000 }
      }
    },
    "recommendations": {
      "bank": "Stable employment, good credit history",
      "creditUnion": "Flexible requirements but higher risk",
      "ssf": "Non-standard income, need protection"
    }
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

**Example:**
```bash
curl http://localhost:3000/api/comparison
```

---

### 4. Membership

#### GET /api/membership

Get available membership plans.

**Response:**
```json
{
  "status": "ok",
  "data": {
    "plans": [
      {
        "code": "basic",
        "name": "Basic",
        "price": 9.9,
        "currency": "EUR",
        "period": "month",
        "features": [
          "Access to calculator",
          "Checklists and templates",
          "1 consultation (30 min)",
          "Email support"
        ],
        "recommended": false
      },
      {
        "code": "annual",
        "name": "Annual",
        "price": 99,
        "currency": "EUR",
        "period": "year",
        "features": [
          "Everything in Basic",
          "Priority support",
          "2 consultations (60 min each)",
          "Document review"
        ],
        "recommended": true,
        "savings": "17%"
      },
      {
        "code": "premium",
        "name": "Premium",
        "price": 299,
        "currency": "EUR",
        "period": "year",
        "features": [
          "Everything in Annual",
          "Personal manager",
          "Document fast-track",
          "Priority restructuring support",
          "Unlimited consultations"
        ],
        "recommended": false
      }
    ],
    "currency": "EUR"
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

#### POST /api/membership

Create a new membership (initiate purchase).

**Request:**
```json
{
  "planCode": "annual",
  "userId": "user_001"
}
```

**Response:**
```json
{
  "status": "ok",
  "data": {
    "membership": {
      "id": "mem_1705132800000",
      "userId": "user_001",
      "plan": "annual",
      "planName": "Annual",
      "price": 99,
      "currency": "EUR",
      "period": "year",
      "status": "pending",
      "createdAt": "2026-01-13T12:00:00.000Z",
      "paymentUrl": "/checkout?plan=annual"
    },
    "message": "Membership created. Redirect to payment."
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

---

### 5. Authentication

#### GET /api/auth

Check current session status.

**Response:**
```json
{
  "status": "ok",
  "data": {
    "authenticated": false,
    "user": null
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

#### POST /api/auth

Login or register a user.

**Login Request:**
```json
{
  "action": "login",
  "email": "user@example.com",
  "password": "password123"
}
```

**Register Request:**
```json
{
  "action": "register",
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "country": "DE"
}
```

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| action | string | Yes | "login" or "register" |
| email | string | Yes | Valid email format |
| password | string | Yes | Min 6 characters |
| name | string | Register only | Full name |
| country | string | No | ISO country code |

**Response (Login):**
```json
{
  "status": "ok",
  "data": {
    "action": "login",
    "user": {
      "id": "user_mock_001",
      "email": "user@example.com",
      "name": "John Doe",
      "country": "DE",
      "membership": {
        "plan": "annual",
        "status": "active",
        "validUntil": "2027-01-12"
      }
    },
    "token": "token_1705132800000",
    "message": "Login successful"
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

---

### 6. User Profile

#### GET /api/user

Get current user profile.

**Response:**
```json
{
  "status": "ok",
  "data": {
    "user": {
      "id": "user_mock_001",
      "email": "member@example.com",
      "name": "John Doe",
      "phone": "+49 123 456789",
      "country": "DE",
      "language": "en",
      "createdAt": "2026-01-12T10:00:00Z",
      "membership": {
        "plan": "annual",
        "planName": "Annual",
        "status": "active",
        "startDate": "2026-01-12",
        "validUntil": "2027-01-12"
      },
      "stats": {
        "simulationsCount": 5,
        "lastSimulation": "2026-01-13T08:30:00Z",
        "consultationsUsed": 1,
        "consultationsRemaining": 1
      }
    }
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

#### PUT /api/user

Update user profile.

**Request:**
```json
{
  "name": "John Updated",
  "phone": "+49 999 888777",
  "country": "AT",
  "language": "de"
}
```

**Response:**
```json
{
  "status": "ok",
  "data": {
    "user": { ... },
    "message": "Profile updated successfully"
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

---

### 7. Simulations

#### GET /api/simulation

Get user's saved simulations.

**Response:**
```json
{
  "status": "ok",
  "data": {
    "simulations": [
      {
        "id": "sim_001",
        "propertyPrice": 150000,
        "downPayment": 30000,
        "loanTerm": 20,
        "interestRate": 7.0,
        "loanAmount": 120000,
        "monthlyPayment": 930.46,
        "createdAt": "2026-01-10T14:30:00Z"
      }
    ],
    "count": 1,
    "source": "database"
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

#### POST /api/simulation

Save a new simulation.

**Request:**
```json
{
  "propertyPrice": 150000,
  "downPayment": 30000,
  "loanTerm": 20,
  "interestRate": 7.0,
  "results": { ... }
}
```

**Response:**
```json
{
  "status": "ok",
  "data": {
    "simulation": {
      "id": "sim_1705132800000",
      "propertyPrice": 150000,
      "downPayment": 30000,
      "loanTerm": 20,
      "interestRate": 7.0,
      "createdAt": "2026-01-13T12:00:00.000Z"
    },
    "saved": true,
    "source": "database"
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

---

### 8. Text-to-Speech

#### GET /api/tts

Get TTS service configuration.

**Response:**
```json
{
  "status": "ok",
  "data": {
    "service": "tts",
    "available": false,
    "message": "TTS service is in development",
    "supportedLanguages": ["en", "de", "ru"],
    "maxTextLength": 5000
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

#### POST /api/tts

Generate speech from text.

**Request:**
```json
{
  "text": "Your loan terms are favorable.",
  "lang": "en"
}
```

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| text | string | Yes | Max 5000 characters |
| lang | string | No | "en", "de", "ru" (default: "en") |

**Response:**
```json
{
  "status": "ok",
  "data": {
    "id": "tts_1705132800000",
    "text": "Your loan terms are favorable.",
    "textLength": 31,
    "language": "en",
    "audioUrl": "/mock/tts/sample.mp3",
    "audioDuration": 3,
    "format": "mp3",
    "generated": false,
    "message": "TTS service is in development. This is a mock response."
  },
  "timestamp": "2026-01-13T12:00:00.000Z"
}
```

---

## Testing All Endpoints

```bash
# 1. Health
curl http://localhost:3000/api/health

# 2. Calculator - Config
curl http://localhost:3000/api/calculator

# 3. Calculator - Calculate
curl -X POST http://localhost:3000/api/calculator \
  -H "Content-Type: application/json" \
  -d '{"propertyPrice":150000,"downPayment":30000,"loanTerm":20,"interestRate":7}'

# 4. Comparison
curl http://localhost:3000/api/comparison

# 5. Membership - Plans
curl http://localhost:3000/api/membership

# 6. Membership - Purchase
curl -X POST http://localhost:3000/api/membership \
  -H "Content-Type: application/json" \
  -d '{"planCode":"annual","userId":"test_user"}'

# 7. Auth - Check
curl http://localhost:3000/api/auth

# 8. Auth - Login
curl -X POST http://localhost:3000/api/auth \
  -H "Content-Type: application/json" \
  -d '{"action":"login","email":"test@test.com","password":"123456"}'

# 9. User - Profile
curl http://localhost:3000/api/user

# 10. User - Update
curl -X PUT http://localhost:3000/api/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name"}'

# 11. Simulation - List
curl http://localhost:3000/api/simulation

# 12. Simulation - Save
curl -X POST http://localhost:3000/api/simulation \
  -H "Content-Type: application/json" \
  -d '{"propertyPrice":150000,"downPayment":30000,"loanTerm":20,"interestRate":7}'

# 13. TTS - Config
curl http://localhost:3000/api/tts

# 14. TTS - Generate
curl -X POST http://localhost:3000/api/tts \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello world","lang":"en"}'
```

---

*API Version: 1.0.0 | Last updated: January 2026*
