import { NextResponse } from 'next/server'
import hasAuthenticated from '@/server/middlewares/hasAuthenticated';
import {TicketRepository} from '@/server/repositories/ticket';


export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const ticketRepository = new TicketRepository()

export async function GET(req: Request) {
  return hasAuthenticated(req)(async () => {
    try {
      const tickets = await ticketRepository.getTickets()
      return NextResponse.json(tickets, { status: 200 })
    } catch (error) {
      console.error('[GET /api/tickets] Error fetching tickets:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
  })
}
