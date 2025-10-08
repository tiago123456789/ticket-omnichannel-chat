"use client"

import { useEffect, useState } from "react"
import { TicketSidebar } from "@/components/ticket-sidebar"
import { ChatArea } from "@/components/chat-area"
import type { Ticket, TicketStatus } from "@/lib/types"
import { createClient } from "@supabase/supabase-js";
const _supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!, 
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AdminPage() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [activeTicketId, setActiveTicketId] = useState<string>("")
  const [messages, setMessages] = useState<any[]>([])

  const activeTicket = tickets.find((t) => t.id === activeTicketId)

  const handleMarkAsDone = (ticketId: string) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status: "DONE" as const, unread: 0 } : ticket,
      ),
    )
  }

  const handleCloseTicket = async (ticketId: string) => {
    await updateTicketStatus(ticketId, "DONE")
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status: "DONE" as const, unread: 0 } : ticket,
      ),
    )
    window.location.reload()
  }

  const updateTicketStatus = async (ticketId: string, status: TicketStatus) => {
    fetch(`/api/tickets/${ticketId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        is_chatbot_replying: false,
        status 
      }),
    })
  }

  const handleStartTicket = async (ticketId: string) => {
    await updateTicketStatus(ticketId, "INITIALIZED")
    setTickets((prevTickets) =>
      prevTickets.map((ticket) => (ticket.id === ticketId ? { ...ticket, status: "INITIALIZED" as const } : ticket)),
    )
  }

  const fetchTickets = async () => {
    const response = await fetch('/api/tickets')
    const data = await response.json()
    setTickets(data)
  }

  const fetchMessages = async () => {
    console.log("activeTicketId", activeTicketId)
    const response = await fetch(`/api/tickets/${activeTicketId}/messages`)
    const data = await response.json()
    setMessages(data)
  }

  useEffect(() => {

    console.log("activeTicketId", activeTicketId)
    if (activeTicketId) {
      fetchMessages()
    }
  }, [activeTicketId])

  useEffect(() => {
    fetchTickets()

    const channelA = _supabase
      .channel('schema-db-changes')
      .on(
          'postgres_changes',
          {
          event: '*',
          schema: 'public',
          },
          (payload) => {
            if (payload.table === "messages" && payload.eventType === "INSERT") {
              setMessages((prevMessages) => [...prevMessages, payload.new])
            }

            if (payload.table === "tickets" && payload.eventType === "UPDATE") {
              setTickets((prevTickets) =>
                prevTickets.map((ticket) =>
                  ticket.id === payload.new.id ? { ...ticket, ...payload.new } : ticket,
                ),
              )
            }

            if (payload.table === "tickets" && payload.eventType === "INSERT") {
              // @ts-ignore
              setTickets((prevTickets) => [...prevTickets, payload.new])
            }
            console.log('Change received!', payload)
          }
      )
      .subscribe()

    return () => {
      channelA.unsubscribe()
    }
  }, [])

  return (
    <div className="flex h-screen overflow-hidden">
      <TicketSidebar
        tickets={tickets}
        activeTicketId={activeTicketId}
        onTicketSelect={setActiveTicketId}
        onMarkAsDone={handleMarkAsDone}
      />
      {activeTicket && (
        <ChatArea
          ticket={activeTicket}
          messages={messages}
          onCloseTicket={handleCloseTicket}
          onStartTicket={handleStartTicket}
        />
      )}
    </div>
  )
}
