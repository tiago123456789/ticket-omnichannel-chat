import { NextResponse } from 'next/server'
import { TicketRepository } from '@/server/repositories/ticket';

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const ticketRepository = new TicketRepository()

export async function POST(request: Request) {
    try {
      const apiKey = request.headers.get('x-api-key')
      if (apiKey !== process.env.API_KEY_MARK_INACTIVE_DONE) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
      await ticketRepository.markDoneForInactive()
      return NextResponse.json({ }, { status: 200 })
    } catch (error) {
      console.error('[GET /api/tickets/mark-inactive-done] Error:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
