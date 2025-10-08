import type { Message } from "@/lib/types"
import { cn } from "@/lib/utils"
import Markdown from 'react-markdown'

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isAgent = message.is_chatbot_message

  const formatTime = (date: Date) => {
    return date.toLocaleString()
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
          <Markdown>{message.text}</Markdown>
        </div>
        <span className="text-xs text-muted-foreground mt-1">{formatTime(message.created_at)}</span>
      </div>
    </div>
  )
}
