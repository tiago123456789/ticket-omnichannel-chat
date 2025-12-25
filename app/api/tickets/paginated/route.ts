import { NextResponse } from "next/server";
import hasAuthenticated from "@/server/middlewares/hasAuthenticated";
import { TicketRepository } from "@/server/repositories/ticket";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ticketRepository = new TicketRepository();

export async function GET(request: Request) {
  return hasAuthenticated(request)(async () => {
    try {
      const { searchParams } = new URL(request.url);
      const pageParam = searchParams.get("page");
      const pageSizeParam =
        searchParams.get("pageSize") || searchParams.get("limit");
      const platform = searchParams.get("platform");
      const sender = searchParams.get("sender");
      const status = searchParams.get("status");

      let page = Number(pageParam ?? "1");
      let pageSize = Number(pageSizeParam ?? "10");

      if (!Number.isFinite(page) || page < 1) page = 1;
      if (!Number.isFinite(pageSize) || pageSize < 1) pageSize = 10;
      if (pageSize > 100) pageSize = 100;

      const filters: {
        platform?: string;
        isChatbotReplying?: boolean;
        status?: string;
      } = {};
      if (platform) filters.platform = platform;
      if (sender) {
        filters.isChatbotReplying = sender === "chatbot";
      }
      if (status) filters.status = status;

      const ticketsPaginated = await ticketRepository.getTicketsPaginated(
        page,
        pageSize,
        Object.keys(filters).length > 0 ? filters : undefined
      );
      return NextResponse.json(ticketsPaginated);
    } catch (error) {
      console.error("[GET /api/tickets/paginated] Error:", error);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  });
}
