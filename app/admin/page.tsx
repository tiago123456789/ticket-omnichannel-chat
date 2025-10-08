"use client"

import { useState } from "react"
import { TicketSidebar } from "@/components/ticket-sidebar"
import { ChatArea } from "@/components/chat-area"
import { mockTickets, mockMessages } from "@/lib/mock-data"
import type { Ticket } from "@/lib/types"

export default function AdminPage() {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets)
  const [activeTicketId, setActiveTicketId] = useState<string>(mockTickets[0].id)

  const activeTicket = tickets.find((t) => t.id === activeTicketId)
  const messages = activeTicket ? mockMessages[activeTicket.id] || [] : []

  const handleMarkAsDone = (ticketId: string) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status: "resolved" as const, unread: 0 } : ticket,
      ),
    )
  }

  const handleCloseTicket = (ticketId: string) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, status: "done" as const, unread: 0 } : ticket,
      ),
    )
  }

  const handleStartTicket = (ticketId: string) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) => (ticket.id === ticketId ? { ...ticket, status: "initialized" as const } : ticket)),
    )
  }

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
