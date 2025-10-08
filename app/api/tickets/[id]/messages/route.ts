import { NextResponse } from 'next/server'
import hasAuthenticated from '@/server/middlewares/hasAuthenticated';
import { TicketRepository } from '@/server/repositories/ticket';

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const ticketRepository = new TicketRepository()
export async function GET(_request: Request, context: { params: { id: string } }) {
  return hasAuthenticated(_request)(async () => {
    try {
      const params = await context.params
      const id = params.id

      if (!id) {
        return NextResponse.json({ error: 'Missing ticket id' }, { status: 400 })
      }

      const messages = await ticketRepository.getMessagesByTicketId(id)
      return NextResponse.json(messages, { status: 200 })
    } catch (error) {
      console.error('[GET /api/tickets/:id/messages] Error fetching messages:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
  })

}
