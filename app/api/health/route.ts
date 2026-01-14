import { NextResponse } from 'next/server'

/**
 * GET /api/health
 * Health check endpoint
 */
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    data: {
      service: 'ssf-api',
      version: '1.0.0',
      environment: process.env.NODE_ENV || 'development',
    },
    timestamp: new Date().toISOString(),
  })
}
