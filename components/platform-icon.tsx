import { MessageCircle, Send, Hash, Instagram } from "lucide-react"
import type { Platform } from "@/lib/types"

interface PlatformIconProps {
  platform: Platform
  className?: string
}

export function PlatformIcon({ platform, className = "h-4 w-4" }: PlatformIconProps) {
  const icons = {
    whatsapp: <><MessageCircle className={className} />Whatsapp</>,
    telegram: <><Send className={className} />Telegram</>,
    discord: <><Hash className={className} />Discord</>,
    instagram: <><Instagram className={className} />Instagram</>,
  }

  return icons[platform]
}
