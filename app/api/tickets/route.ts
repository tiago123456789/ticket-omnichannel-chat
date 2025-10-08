import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js';
import hasAuthenticated from '@/server/middlewares/hasAuthenticated';

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  return hasAuthenticated(req)(async () => {
    try {
      const { data: tickets } = await supabase.from('tickets')
        .select(
          "id, identification, status, origin_platform, created_at, is_chatbot_replying"
        )
        .neq('status', 'DONE')
        .order('created_at', { ascending: true })

      return NextResponse.json(tickets, { status: 200 })
    } catch (error) {
      console.error('[GET /api/tickets] Error fetching tickets:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
  })
}
