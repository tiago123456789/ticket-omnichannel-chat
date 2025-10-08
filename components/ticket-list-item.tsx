"use client"

import type { Ticket } from "@/lib/types"
import { PlatformIcon } from "./platform-icon"
import { StatusBadge } from "./status-badge"
import { cn } from "@/lib/utils"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreVertical, Check, Bot } from "lucide-react"

interface TicketListItemProps {
  ticket: Ticket
  isActive?: boolean
  onClick: () => void
  onMarkAsDone?: (ticketId: string) => void
}

export function TicketListItem({ ticket, isActive, onClick, onMarkAsDone }: TicketListItemProps) {
  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  return (
    <div
      className={cn(
        "w-full p-4 border-b border-border hover:bg-accent/50 transition-colors relative group",
        isActive && "bg-accent",
      )}
    >
      <button onClick={onClick} className="w-full text-left">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm mb-1 truncate">#{ticket.id}</h3>
            <div className="flex items-center gap-2">
              <StatusBadge status={ticket.status} />
              <div className="flex items-center gap-1 text-muted-foreground">
                <PlatformIcon platform={ticket.origin_platform} className="h-3 w-3" />
                {ticket.is_chatbot_replying && <Bot className="h-5 w-5" />}
              </div>
            </div>
          </div>
          <span className="text-xs text-muted-foreground whitespace-nowrap">{formatTime(new Date(ticket.created_at))}</span>
        </div>
      </button>
    </div>
  )
}
