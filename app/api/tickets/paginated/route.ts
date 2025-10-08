import { NextResponse } from 'next/server'
import hasAuthenticated from '@/server/middlewares/hasAuthenticated';
import { TicketRepository } from '@/server/repositories/ticket';


export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const ticketRepository = new TicketRepository()

export async function GET(request: Request) {
  return hasAuthenticated(request)(async () => {
    try {
      const { searchParams } = new URL(request.url)
      const pageParam = searchParams.get('page')
      const pageSizeParam = searchParams.get('pageSize') || searchParams.get('limit')

      let page = Number(pageParam ?? '1')
      let pageSize = Number(pageSizeParam ?? '10')

      if (!Number.isFinite(page) || page < 1) page = 1
      if (!Number.isFinite(pageSize) || pageSize < 1) pageSize = 10
      if (pageSize > 100) pageSize = 100

      const ticketsPaginated = await ticketRepository.getTicketsPaginated(page, pageSize)
      return NextResponse.json(ticketsPaginated)
    } catch (error) {
      console.error('[GET /api/tickets/paginated] Error:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
  })

}
