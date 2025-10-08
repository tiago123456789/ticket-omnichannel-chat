import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js';
import hasAuthenticated from '@/server/middlewares/hasAuthenticated';
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(_request: Request, context: { params: { id: string } }) {
  return hasAuthenticated(_request)(async () => {
    try {
      const params = await context.params
      const id = params.id

      if (!id) {
        return NextResponse.json({ error: 'Missing ticket id' }, { status: 400 })
      }

      const { data: messages } = await supabase.from('messages')
        .select("id, ticket_id, is_chatbot_message, text, created_at")
        .eq('ticket_id', id)
        .order('created_at', { ascending: true })

      return NextResponse.json(messages, { status: 200 })
    } catch (error) {
      console.error('[GET /api/tickets/:id/messages] Error fetching messages:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
  })

}
