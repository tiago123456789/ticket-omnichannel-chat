"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Ticket } from '@/lib/types'

interface PaginatedResponse {
  data: Ticket[]
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export default function AdminTicketsPage() {
  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [totalPages, setTotalPages] = useState(1)

  const fetchPage = async (p: number) => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch(`/api/tickets/paginated?page=${p}&pageSize=${pageSize}`, { cache: 'no-store' })
      if (!res.ok) throw new Error('Failed to load tickets')
      const json: PaginatedResponse = await res.json()
      console.log(json)
      setTickets(json.data)
      setTotalPages(json.totalPages)
    } catch (e: any) {
      setError(e.message || 'Error fetching tickets')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPage(page)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Tickets</h1>
      </div>

      {error && <div className="text-red-500 text-sm">{error}</div>}

      <div className="border rounded-md overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/40">
            <tr>
              <th className="text-left px-4 py-2">ID</th>
              <th className="text-left px-4 py-2">Status</th>
              <th className="text-left px-4 py-2">Platform</th>
              <th className="text-left px-4 py-2">Created at</th>
              <th className="text-left px-4 py-2">Chatbot</th>
              <th className="text-left px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center text-muted-foreground px-4 py-6">
                  {loading ? 'Loading...' : 'No tickets'}
                </td>
              </tr>
            )}
            {tickets.map((t) => (
              <tr key={t.id} className="border-t">
                <td className="px-4 py-2 font-mono">#{t.id}</td>
                <td className="px-4 py-2">
                  <Badge variant="outline">{t.status}</Badge>
                </td>
                <td className="px-4 py-2">{t.origin_platform}</td>
                <td className="px-4 py-2">{new Date(t.created_at).toLocaleString()}</td>
                <td className="px-4 py-2">{t.is_chatbot_replying ? 'Yes' : 'No'}</td>
                <td className="px-4 py-2">
                  <Link href={`/admin/tickets/${t.id}`}>
                    <Button size="sm" variant="secondary">View messages</Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1 || loading}>
          Previous
        </Button>
        <span className="text-sm">Page {page} of {totalPages}</span>
        <Button size="sm" variant="outline" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page >= totalPages || loading}>
          Next
        </Button>
      </div>
    </div>
  )
}
