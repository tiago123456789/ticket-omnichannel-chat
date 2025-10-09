"use client"

import { useEffect, useState } from "react"
import { TicketSidebar } from "@/components/ticket-sidebar"
import { ChatArea } from "@/components/chat-area"
import { useTicket } from "@/hooks/useTicket"
import { listenDBChanges, stopListening } from "@/lib/realtime";

export default function AdminPage() {
  const [activeTicketId, setActiveTicketId] = useState<string>("")

  const {
    updateTicketStatus,
    fetchTickets,
    getMessagesByTicketId,
    tickets,
    messages,
    setMessages,
    setTickets,
  } = useTicket()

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

  const handleStartTicket = async (ticketId: string) => {
    await updateTicketStatus(ticketId, "INITIALIZED")
    setTickets((prevTickets) =>
      prevTickets.map((ticket) => (ticket.id === ticketId ? { ...ticket, status: "INITIALIZED" as const } : ticket)),
    )
  }

  const fetchMessages = async () => {
    await getMessagesByTicketId(activeTicketId)
  }

  useEffect(() => {
    if (activeTicketId) {
      fetchMessages()
    }
  }, [activeTicketId])

  useEffect(() => {
    fetchTickets()

    listenDBChanges((payload) => {
      if (payload.table === "messages" && payload.eventType === "INSERT") {
        // @ts-ignore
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
    })
    
    return () => {
      stopListening()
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
