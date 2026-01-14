import { NextResponse } from 'next/server'

/**
 * Supported languages
 */
const SUPPORTED_LANGUAGES = ['en', 'de', 'ru']

/**
 * Mock TTS responses
 */
const MOCK_AUDIO_URL = '/mock/tts/sample.mp3'

/**
 * GET /api/tts
 * Get TTS configuration
 */
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    data: {
      service: 'tts',
      available: false,
      message: 'TTS service is in development',
      supportedLanguages: SUPPORTED_LANGUAGES,
      maxTextLength: 5000,
    },
    timestamp: new Date().toISOString(),
  })
}

/**
 * POST /api/tts
 * Generate speech from text (mock)
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { text, lang } = body

    // Validate text
    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { status: 'error', message: 'Text is required' },
        { status: 400 }
      )
    }

    if (text.length > 5000) {
      return NextResponse.json(
        { status: 'error', message: 'Text exceeds maximum length of 5000 characters' },
        { status: 400 }
      )
    }

    // Validate language
    const language = lang || 'en'
    if (!SUPPORTED_LANGUAGES.includes(language)) {
      return NextResponse.json(
        { status: 'error', message: `Unsupported language. Use: ${SUPPORTED_LANGUAGES.join(', ')}` },
        { status: 400 }
      )
    }

    // Mock response
    // In real implementation: call TTS API (OpenAI, Google Cloud, Azure, etc.)
    const mockResponse = {
      id: `tts_${Date.now()}`,
      text: text.substring(0, 100) + (text.length > 100 ? '...' : ''),
      textLength: text.length,
      language,
      audioUrl: MOCK_AUDIO_URL,
      audioDuration: Math.ceil(text.length / 15), // Rough estimate: 15 chars/second
      format: 'mp3',
      generated: false, // Mock flag
      message: 'TTS service is in development. This is a mock response.',
    }

    return NextResponse.json({
      status: 'ok',
      data: mockResponse,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid request body' },
      { status: 400 }
    )
  }
}
