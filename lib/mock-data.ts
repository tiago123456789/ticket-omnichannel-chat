import type { Ticket, Message } from "./types"

export const mockTickets: Ticket[] = [
  {
    id: "TKT-001",
    identification: "John Smith",
    status: "initialized",
    platform: "whatsapp",
    lastMessage: "I need help with my order",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    unread: 2,
  },
  {
    id: "TKT-002",
    identification: "Sarah Johnson",
    status: "queued",
    platform: "telegram",
    lastMessage: "Thank you for the update",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: "TKT-003",
    identification: "Mike Wilson",
    status: "initialized",
    platform: "discord",
    lastMessage: "When will this be fixed?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    unread: 1,
  },
  {
    id: "TKT-004",
    identification: "Emma Davis",
    status: "resolved",
    platform: "instagram",
    lastMessage: "Perfect, issue resolved!",
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
  },
  {
    id: "TKT-005",
    identification: "Alex Brown",
    status: "initialized",
    platform: "whatsapp",
    lastMessage: "Can you help me with billing?",
    timestamp: new Date(Date.now() - 1000 * 60 * 180),
    unread: 3,
  },
  {
    id: "TKT-006",
    identification: "Lisa Anderson",
    status: "done",
    platform: "telegram",
    lastMessage: "Thanks for your help",
    timestamp: new Date(Date.now() - 1000 * 60 * 240),
  },
]

export const mockMessages: Record<string, Message[]> = {
  "TKT-001": [
    {
      id: "msg-1",
      content: "Hello, I need help with my order #12345",
      sender: "user",
      timestamp: new Date(Date.now() - 1000 * 60 * 10),
    },
    {
      id: "msg-2",
      content: "Hi John! I'd be happy to help you with your order. Let me look that up for you.",
      sender: "agent",
      timestamp: new Date(Date.now() - 1000 * 60 * 8),
    },
    {
      id: "msg-3",
      content: "I need help with my order",
      sender: "user",
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
  ],
  "TKT-002": [
    {
      id: "msg-4",
      content: "Hi, I have a question about my subscription",
      sender: "user",
      timestamp: new Date(Date.now() - 1000 * 60 * 45),
    },
    {
      id: "msg-5",
      content: "Hello Sarah! I can help you with that. What would you like to know?",
      sender: "agent",
      timestamp: new Date(Date.now() - 1000 * 60 * 40),
    },
    {
      id: "msg-6",
      content: "Thank you for the update",
      sender: "user",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
    },
  ],
}
