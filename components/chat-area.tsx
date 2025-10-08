"use client"

import type { Ticket, Message } from "@/lib/types"
import { ChatMessage } from "./chat-message"
import { PlatformIcon } from "./platform-icon"
import { StatusBadge } from "./status-badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, X, Play } from "lucide-react"
import { useState } from "react"

interface ChatAreaProps {
  ticket: Ticket
  messages: Message[]
  onCloseTicket?: (ticketId: string) => void
  onStartTicket?: (ticketId: string) => void
}

export function ChatArea({ ticket, messages, onCloseTicket, onStartTicket }: ChatAreaProps) {
  const [inputValue, setInputValue] = useState("")

  const handleSend = () => {
    if (inputValue.trim()) {
      // Handle sending message
      console.log("Sending message:", inputValue)
      setInputValue("")
    }
  }

  return (
    <div className="flex-1 flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-lg font-semibold">{ticket.identification}</h2>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <PlatformIcon platform={ticket.platform} className="h-4 w-4" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-mono text-muted-foreground">{ticket.id}</span>
                <StatusBadge status={ticket.status} />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {ticket.status === "queued" && (
              <Button variant="default" size="sm" className="gap-2" onClick={() => onStartTicket?.(ticket.id)}>
                <Play className="h-4 w-4" />
                Start Ticket
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="gap-2"
              onClick={() => onCloseTicket?.(ticket.id)}
              disabled={ticket.status === "done"}
            >
              <X className="h-4 w-4" />
              Close Ticket
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card px-6 py-4">
        <div className="flex items-center gap-2">
          <Input
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSend()
              }
            }}
            className="flex-1"
          />
          <Button onClick={handleSend} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
