import { MessageCircle, Send, Hash, Instagram } from "lucide-react"
import type { Platform } from "@/lib/types"

interface PlatformIconProps {
  platform: Platform
  className?: string
}

export function PlatformIcon({ platform, className = "h-4 w-4" }: PlatformIconProps) {
  const icons = {
    whatsapp: <MessageCircle className={className} />,
    telegram: <Send className={className} />,
    discord: <Hash className={className} />,
    instagram: <Instagram className={className} />,
  }

  return icons[platform]
}
