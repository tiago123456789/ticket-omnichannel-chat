
export const ALLOWED_STATUSES = ['QUEUED', 'INITIALIZED', 'DONE'] as const

export type TicketStatus = typeof ALLOWED_STATUSES[number]
