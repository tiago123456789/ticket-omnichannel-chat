import { NextResponse } from 'next/server'
import hasAuthenticated from '@/server/middlewares/hasAuthenticated'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  return hasAuthenticated(req)(async () => {
    try {
      const body = await req.json()

      const webhookUrl = process.env.WEBHOOK_SEND_MESSAGE
      const apiKey = process.env.API_KEY_NEW_EVENT

      if (!webhookUrl || !apiKey) {
        return NextResponse.json({ error: 'Configuration error' }, { status: 500 })
      }

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': apiKey,
        },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        return NextResponse.json({ error: 'Webhook call failed' }, { status: response.status })
      }

      const result = await response.json()
      return NextResponse.json(result, { status: 200 })
    } catch (error) {
      console.error('[POST /api/webhook/new-event] Error:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
  })
}