export type Platform = "whatsapp" | "telegram" | "discord" | "instagram"
export type TicketStatus = "initialized" | "queued" | "resolved" | "done"

export interface Ticket {
  id: string
  identification: string
  status: TicketStatus
  platform: Platform
  lastMessage: string
  timestamp: Date
  unread?: number
}

export interface Message {
  id: string
  content: string
  sender: "user" | "agent"
  timestamp: Date
}
