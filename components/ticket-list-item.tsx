"use client"

import type { Ticket } from "@/lib/types"
import { PlatformIcon } from "./platform-icon"
import { StatusBadge } from "./status-badge"
import { cn } from "@/lib/utils"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreVertical, Check } from "lucide-react"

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
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono text-muted-foreground">{ticket.id}</span>
              {ticket.unread && (
                <span className="flex items-center justify-center h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                  {ticket.unread}
                </span>
              )}
            </div>
            <h3 className="font-medium text-sm mb-1 truncate">{ticket.identification}</h3>
            <p className="text-xs text-muted-foreground truncate mb-2">{ticket.lastMessage}</p>
            <div className="flex items-center gap-2">
              <StatusBadge status={ticket.status} />
              <div className="flex items-center gap-1 text-muted-foreground">
                <PlatformIcon platform={ticket.platform} className="h-3 w-3" />
              </div>
            </div>
          </div>
          <span className="text-xs text-muted-foreground whitespace-nowrap">{formatTime(ticket.timestamp)}</span>
        </div>
      </button>

      <div className="absolute top-4 right-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="h-6 w-6 flex items-center justify-center rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={(e) => {
                e.stopPropagation()
                onMarkAsDone?.(ticket.id)
              }}
              disabled={ticket.status === "resolved"}
            >
              <Check className="h-4 w-4 mr-2" />
              Mark as Done
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
