import { Message, Ticket } from "@/lib/types"
import supabase from "../configs/supabase"
import { ReturnPaginatedList } from "../types/return-paginated-list"

export class TicketRepository {

    constructor() { }

    async getTickets(): Promise<Ticket[]> {
        try {
            const { data: tickets } = await supabase.from('tickets')
                .select(
                    "id, identification, status, origin_platform, created_at, is_chatbot_replying"
                )
                .neq('status', 'DONE')
                .order('created_at', { ascending: true })

            // @ts-ignore
            return tickets
        } catch (error) {
            console.error(error)
            return []
        }
    }

    async getTicketsPaginated(page: number, pageSize: number): Promise<ReturnPaginatedList<Ticket>> {
        try {
            const baseQuery = supabase.from('tickets')

            const { count } = await supabase
                .from('tickets')
                .select('*', { count: 'exact', head: true });

            const total = Number(count ?? 0)

            const { data: rows } = await baseQuery
                .select("id, identification, status, origin_platform, created_at, is_chatbot_replying")
                .order('created_at', { ascending: false })
                .range((page - 1) * pageSize, page * pageSize)

            const totalPages = Math.max(1, Math.ceil(total / pageSize))

            return {
                data: rows as Ticket[],
                page,
                pageSize,
                total,
                totalPages,
            }
        } catch (error) {
            console.error(error)
            return {
                data: [],
                page: 1,
                pageSize: 10,
                total: 0,
                totalPages: 1,
            }
        }
    }

    async getMessagesByTicketId(ticketId: string): Promise < Message[] > {
        try {
            const { data: messages } = await supabase.from('messages')
                .select("id, ticket_id, is_chatbot_message, text, created_at")
                .eq('ticket_id', ticketId)
                .order('created_at', { ascending: true })

            return messages as Message[]
        } catch(error) {
            console.error(error)
            return []
        }
    }

    async update(id: string, dataModified: {[key: string]: any}): Promise<void> {
        try {
            await supabase.from('tickets')
                .update(dataModified)
                .eq('id', id)

        } catch(error) {
            console.error(error)
        }
    }
}