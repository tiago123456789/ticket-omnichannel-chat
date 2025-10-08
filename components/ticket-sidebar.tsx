"use client"

import type { Ticket } from "@/lib/types"
import { TicketListItem } from "./ticket-list-item"
import { useState } from "react"

interface TicketSidebarProps {
  tickets: Ticket[]
  activeTicketId?: string
  onTicketSelect: (ticketId: string) => void
  onMarkAsDone?: (ticketId: string) => void
}

export function TicketSidebar({ tickets, activeTicketId, onTicketSelect, onMarkAsDone }: TicketSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTickets = tickets.filter(
    (ticket) =>
      ticket.identification.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="w-80 border-r border-border bg-card flex flex-col h-screen">
      <div className="flex-1 overflow-y-auto">
        {filteredTickets.map((ticket) => (
          <TicketListItem
            key={ticket.id}
            ticket={ticket}
            isActive={activeTicketId === ticket.id}
            onClick={() => onTicketSelect(ticket.id)}
            onMarkAsDone={onMarkAsDone}
          />
        ))}
        {tickets.length === 0 && (
          <p className="text-center py-4">No tickets found</p>
        )}
      </div>
    </div>
  )
}
