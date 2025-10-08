import { NextResponse } from 'next/server'
import hasAuthenticated from '@/server/middlewares/hasAuthenticated';
import { TicketRepository } from '@/server/repositories/ticket';
import { ALLOWED_STATUSES } from '@/server/types/ticket';
import { TicketStatus } from '@/lib/types';

const ticketRepository = new TicketRepository()

export async function PUT(request: Request, context: { params: { id: string } }) {
  return hasAuthenticated(request)(async () => {
    try {
      const { id } = context.params
      const body = await request.json().catch(() => null)
      const status = body?.status as TicketStatus | undefined
      const is_chatbot_replying = body?.is_chatbot_replying as boolean | undefined

      if (!id || !status || !ALLOWED_STATUSES.includes(status)) {
        return NextResponse.json(
          { error: 'Invalid id or status. Allowed: QUEUED, INITIALIZED, DONE' },
          { status: 400 },
        )
      }

      await ticketRepository.update(id, { status, is_chatbot_replying })
      return NextResponse.json({}, { status: 204 })
    } catch (error) {
      console.error('[PUT /api/tickets/:id/status] Error updating ticket status:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
  })
}
