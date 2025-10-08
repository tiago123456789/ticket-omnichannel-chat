"use client"

import type { Ticket } from "@/lib/types"
import { TicketListItem } from "./ticket-list-item"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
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
      <div className="p-4 border-b border-border">
        <h1 className="text-xl font-semibold mb-4">Support Tickets</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tickets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>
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
      </div>
    </div>
  )
}
