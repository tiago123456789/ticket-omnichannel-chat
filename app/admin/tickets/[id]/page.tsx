"use client"

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import type { Message } from '@/lib/types'
import { Card } from '@/components/ui/card'
import Markdown from 'react-markdown'
import { useTicket } from '@/hooks/useTicket'

export default function TicketDetailsPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const id = params?.id as string

  const { getMessagesByTicketId, messages, loading } = useTicket()

  useEffect(() => {
    if (!id) return
    const load = async () => {
      await getMessagesByTicketId(id)
    }
    load()
  }, [id])

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Ticket #{id}</h1>
        <Button variant="outline" onClick={() => router.back()}>Back</Button>
      </div>

      <Card className="p-4">
        <div className="space-y-3">
          {messages.length === 0 && (
            <div className="text-muted-foreground text-sm">{loading ? 'Loading...' : 'No messages'}</div>
          )}
          {messages.map((m) => (
            <div key={m.id} className="border rounded p-2">
              <div className="text-xs text-muted-foreground">{new Date(m.created_at as any).toLocaleString()}</div>
              <div className="whitespace-pre-wrap">
                <Markdown>{(m as any).text}</Markdown></div>
              <div className="text-xs mt-1">{(m as any).is_chatbot_message ? 'Bot' : 'User'}</div>
            </div>
          ))}
        </div>
      </Card>

      <div className="opacity-50 pointer-events-none select-none">
        <div className="border rounded-md p-2 text-sm">Message input disabled in this view.</div>
      </div>
    </div>
  )
}
