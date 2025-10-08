import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js';
import hasAuthenticated from '@/server/middlewares/hasAuthenticated';
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

const ALLOWED_STATUSES = ['QUEUED', 'INITIALIZED', 'DONE'] as const

type TicketStatus = typeof ALLOWED_STATUSES[number]

async function updateTicketStatus(id: string, status: TicketStatus, is_chatbot_replying: boolean) {
  const { data: updated } = await supabase.from('tickets')
    .update({ status, is_chatbot_replying })
    .eq('id', id)

  return updated
}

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

      const updated = await updateTicketStatus(id, status, is_chatbot_replying)

      if (!updated) {
        return NextResponse.json({ error: 'Ticket not found' }, { status: 404 })
      }

      return NextResponse.json({}, { status: 200 })
    } catch (error) {
      console.error('[PATCH /api/tickets/:id/status] Error updating ticket status:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
  })
}
