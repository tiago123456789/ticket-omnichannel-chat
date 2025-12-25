"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTicket } from "@/hooks/useTicket";

export default function AdminTicketsPage() {
  const {
    getTicketsPaginated,
    tickets,
    totalPages,
    loading,
    error,
    page,
    setPage,
  } = useTicket();

  const [filters, setFilters] = useState({
    platform: "",
    sender: "",
    status: "",
  });

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1); // Reset to first page when filters change
  };

  useEffect(() => {
    (async () => {
      await getTicketsPaginated(page, filters);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, filters]);

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Tickets</h1>
      </div>

      {error && <div className="text-red-500 text-sm">{error}</div>}

      <div className="flex gap-4 mb-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Platform</label>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-40 justify-between">
                {filters.platform || "All Platforms"}
                <span className="ml-2">▼</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                onClick={() => handleFilterChange("platform", "")}
              >
                All Platforms
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("platform", "telegram")}
              >
                Telegram
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("platform", "discord")}
              >
                Discord
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("platform", "instagram")}
              >
                Instagram
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("platform", "whatsapp")}
              >
                Whatsapp
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Sender</label>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-40 justify-between">
                {filters.sender === "chatbot"
                  ? "Chatbot did the support"
                  : filters.sender === "human"
                  ? "The human did the support"
                  : "All Senders"}
                <span className="ml-2">▼</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                onClick={() => handleFilterChange("sender", "")}
              >
                All Senders
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("sender", "chatbot")}
              >
                Chatbot did the support
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("sender", "human")}
              >
                The human did the support
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Status</label>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-40 justify-between">
                {filters.status || "All Statuses"}
                <span className="ml-2">▼</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                onClick={() => handleFilterChange("status", "")}
              >
                All Statuses
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("status", "QUEUED")}
              >
                QUEUED
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("status", "INITIALIZED")}
              >
                INITIALIZED
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => handleFilterChange("status", "DONE")}
              >
                DONE
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="border rounded-md overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/40">
            <tr>
              <th className="text-left px-4 py-2">ID</th>
              <th className="text-left px-4 py-2">Status</th>
              <th className="text-left px-4 py-2">Platform</th>
              <th className="text-left px-4 py-2">Created at</th>
              <th className="text-left px-4 py-2">Chatbot</th>
              <th className="text-left px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="text-center text-muted-foreground px-4 py-6"
                >
                  {loading ? "Loading..." : "No tickets"}
                </td>
              </tr>
            )}
            {tickets.map((t) => (
              <tr key={t.id} className="border-t">
                <td className="px-4 py-2 font-mono">#{t.id}</td>
                <td className="px-4 py-2">
                  <Badge variant="outline">{t.status}</Badge>
                </td>
                <td className="px-4 py-2">{t.origin_platform}</td>
                <td className="px-4 py-2">
                  {new Date(t.created_at).toLocaleString()}
                </td>
                <td className="px-4 py-2">
                  {t.is_chatbot_replying ? "Yes" : "No"}
                </td>
                <td className="px-4 py-2">
                  <Link href={`/admin/tickets/${t.id}`}>
                    <Button size="sm" variant="secondary">
                      View messages
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1 || loading}
        >
          Previous
        </Button>
        <span className="text-sm">
          Page {page} of {totalPages}
        </span>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page >= totalPages || loading}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
