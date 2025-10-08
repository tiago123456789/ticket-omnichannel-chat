import type { Message } from "@/lib/types"
import { cn } from "@/lib/utils"

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isAgent = message.sender === "agent"

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
  }

  return (
    <div className={cn("flex mb-4", isAgent ? "justify-start" : "justify-end")}>
      <div className={cn("max-w-[70%] flex flex-col", isAgent ? "items-start" : "items-end")}>
        <div
          className={cn(
            "rounded-lg px-4 py-2",
            isAgent ? "bg-muted text-foreground" : "bg-primary text-primary-foreground",
          )}
        >
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>
        <span className="text-xs text-muted-foreground mt-1">{formatTime(message.timestamp)}</span>
      </div>
    </div>
  )
}
