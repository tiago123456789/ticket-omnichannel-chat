import { Badge } from "@/components/ui/badge"
import type { TicketStatus } from "@/lib/types"

interface StatusBadgeProps {
  status: TicketStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variants: Record<TicketStatus, { label: string; className: string }> = {
    initialized: { label: "Initialized", className: "bg-success/10 text-success border-success/20" },
    queued: { label: "Queued", className: "bg-warning/10 text-warning border-warning/20" },
    resolved: { label: "Resolved", className: "bg-info/10 text-info border-info/20" },
    done: { label: "Done", className: "bg-muted text-muted-foreground border-border" },
  }

  const { label, className } = variants[status]

  return (
    <Badge variant="outline" className={className}>
      {label}
    </Badge>
  )
}
