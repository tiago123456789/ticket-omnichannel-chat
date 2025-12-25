import { Message, Ticket } from "@/lib/types";
import supabase from "../configs/supabase";
import { ReturnPaginatedList } from "../types/return-paginated-list";

export class TicketRepository {
  constructor() {}

  async getTickets(): Promise<Ticket[]> {
    try {
      const { data: tickets } = await supabase
        .from("tickets")
        .select(
          "id, identification, status, origin_platform, created_at, updated_at, is_chatbot_replying"
        )
        .neq("status", "DONE")
        .order("created_at", { ascending: true });

      // @ts-ignore
      return tickets;
    } catch (error) {
      console.error(error);
      return [];
    }
  }

  async getTicketsPaginated(
    page: number,
    pageSize: number
  ): Promise<ReturnPaginatedList<Ticket>> {
    try {
      const baseQuery = supabase.from("tickets");

      const { count } = await supabase
        .from("tickets")
        .select("*", { count: "exact", head: true });

      const total = Number(count ?? 0);

      const { data: rows } = await baseQuery
        .select(
          "id, identification, status, origin_platform, created_at, updated_at, is_chatbot_replying"
        )
        .order("created_at", { ascending: false })
        .range((page - 1) * pageSize, page * pageSize);

      const totalPages = Math.max(1, Math.ceil(total / pageSize));

      return {
        data: rows as Ticket[],
        page,
        pageSize,
        total,
        totalPages,
      };
    } catch (error) {
      console.error(error);
      return {
        data: [],
        page: 1,
        pageSize: 10,
        total: 0,
        totalPages: 1,
      };
    }
  }

  async getMessagesByTicketId(ticketId: string): Promise<Message[]> {
    try {
      const { data: messages } = await supabase
        .from("messages")
        .select("id, ticket_id, is_chatbot_message, text, created_at")
        .eq("ticket_id", ticketId)
        .order("created_at", { ascending: true });

      return messages as Message[];
    } catch (error) {
      console.error(error);
      return [];
    }
  }

  async getUserMessagesByDateRange(
    startAt: string,
    endAt: string
  ): Promise<Message[]> {
    try {
      const { data: messages } = await supabase
        .from("messages")
        .select("text, created_at")
        .eq("is_chatbot_message", false)
        .gte("created_at", `${startAt}T00:00:00Z`)
        .lte("created_at", `${endAt}T23:59:59Z`)
        .order("created_at", { ascending: true });

      return messages as Message[];
    } catch (error) {
      console.error(error);
      return [];
    }
  }

  async update(
    id: string,
    dataModified: { [key: string]: any }
  ): Promise<void> {
    try {
      await supabase.from("tickets").update(dataModified).eq("id", id);
    } catch (error) {
      console.error(error);
    }
  }

  async markDoneForInactive(): Promise<void> {
    try {
      const { data: candidates, error: selectError } = await supabase
        .from("tickets")
        .select("id, updated_at")
        .neq("status", "DONE")
        .order("updated_at", { ascending: true })
        .limit(100);

      const threshold = new Date(Date.now()).toISOString();
      const candidatesIdToUpdate: string[] =
        candidates
          ?.filter((item) => {
            const diffMilliseconds =
              new Date(threshold).getTime() -
              new Date(item.updated_at).getTime();
            const diffMinutes = diffMilliseconds / (1000 * 60);
            console.log(diffMinutes);
            console.log(item.updated_at);
            console.log(threshold);
            return diffMinutes >= 10;
          })
          .map((item) => item.id) ?? [];

      console.log(candidatesIdToUpdate);
      if (selectError) {
        throw selectError;
      }

      if (!candidatesIdToUpdate.length) {
        return;
      }

      await supabase
        .from("tickets")
        .update({ status: "DONE" })
        .in("id", candidatesIdToUpdate)
        .select("id");

      return;
    } catch (error) {
      console.error(error);
    }
  }

  async checkHasAnswerOnKnowledgeBase(
    answerEmbedded: Array<number>
  ): Promise<boolean> {
    const { data, error } = await supabase.rpc("has_answer", {
      p_input_vector: answerEmbedded,
      p_similarity_threshold: 0.5,
    });

    if (error) {
      console.error("Error checking knowledge base:", error);
      return false;
    }

    return data as boolean;
  }
}
