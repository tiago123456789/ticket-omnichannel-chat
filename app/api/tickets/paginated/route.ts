import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js';
import hasAuthenticated from '@/server/middlewares/hasAuthenticated';

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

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

      const baseQuery = supabase.from('tickets')

      const { count } = await supabase
        .from('tickets')
        .select('*', { count: 'exact', head: true });

      const total = Number(count ?? 0)

      const { data: rows } = await baseQuery
        .select("id, identification, status, origin_platform, created_at, is_chatbot_replying")
        .order('created_at', { ascending: false })
        .range((page - 1) * pageSize, page * pageSize)

      const totalPages = Math.max(1, Math.ceil(total / pageSize))

      return NextResponse.json({
        data: rows,
        page,
        pageSize,
        total,
        totalPages,
      })
    } catch (error) {
      console.error('[GET /api/tickets/paginated] Error:', error)
      return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
  })

}
