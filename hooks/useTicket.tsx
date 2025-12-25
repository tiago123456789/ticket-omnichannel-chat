import { Message, Ticket, TicketStatus } from "@/lib/types";
import { useState } from "react";

export function useTicket() {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [messages, setMessages] = useState<Message[]>([]);

  const getTicketsPaginated = async (
    p: number,
    filters?: { platform?: string; sender?: string; status?: string }
  ) => {
    try {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams({
        page: p.toString(),
        pageSize: pageSize.toString(),
      });
      if (filters?.platform) params.append("platform", filters.platform);
      if (filters?.sender) params.append("sender", filters.sender);
      if (filters?.status) params.append("status", filters.status);
      const res = await fetch(`/api/tickets/paginated?${params}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Failed to load tickets");
      const json = await res.json();
      setTickets(json.data);
      setTotalPages(json.totalPages);
    } catch (e: any) {
      setError(e.message || "Error fetching tickets");
    } finally {
      setLoading(false);
    }
  };

  const getMessagesByTicketId = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`/api/tickets/${id}/messages`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Failed to load ticket");
      const json = await res.json();
      setMessages(json);
    } catch (e: any) {
      setError(e.message || "Error fetching ticket");
    } finally {
      setLoading(false);
    }
  };

  const updateTicketStatus = async (ticketId: string, status: TicketStatus) => {
    return fetch(`/api/tickets/${ticketId}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        is_chatbot_replying: false,
        status,
      }),
    });
  };

  const fetchTickets = async () => {
    const response = await fetch("/api/tickets");
    const data = await response.json();
    setTickets(data);
  };

  const sendAgentMessageOnTicket = async (
    ticketId: string,
    message: string
  ) => {
    return fetch("/api/webhook/new-event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        event: "new_message",
        data: {
          ticketId: ticketId,
          text: message,
        },
      }),
    });
  };

  return {
    getTicketsPaginated,
    tickets,
    totalPages,
    loading,
    error,
    page,
    setPage,
    setTickets,
    setTotalPages,
    setLoading,
    setError,
    getMessagesByTicketId,
    messages,
    updateTicketStatus,
    fetchTickets,
    setMessages,
    sendAgentMessageOnTicket,
  };
}
