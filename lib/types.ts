export type Platform = "whatsapp" | "telegram" | "discord" | "instagram"
export type TicketStatus = "INITIALIZED" | "QUEUED" | "DONE"

export interface Ticket {
  id: string
  identification: string
  status: TicketStatus
  origin_platform: Platform
  lastMessage: string
  created_at: Date
  updated_at: Date,
  is_chatbot_replying: boolean
}

export interface Message {
  id: string
  ticket_id: number
  is_chatbot_message: boolean
  text: string
  created_at: Date
}
