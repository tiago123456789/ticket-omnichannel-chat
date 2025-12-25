import { NextResponse } from "next/server";
import hasAuthenticated from "@/server/middlewares/hasAuthenticated";
import { TicketRepository } from "@/server/repositories/ticket";
import { generateCSV } from "@/server/utils/generator-csv";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ticketRepository = new TicketRepository();

export async function POST(request: Request) {
  return hasAuthenticated(request)(async () => {
    try {
      const body = await request.json();
      const { startAt, endAt } = body;

      if (!startAt || !endAt) {
        return NextResponse.json(
          { error: "startAt and endAt are required" },
          { status: 400 }
        );
      }

      const messages = await ticketRepository.getUserMessagesByDateRange(
        startAt,
        endAt
      );

      const headers = ["Message", "Created At"];
      const csvContent = generateCSV(headers, messages);

      return new NextResponse(csvContent, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": 'attachment; filename="user-messages.csv"',
        },
      });
    } catch (error) {
      console.error("[POST /api/export-user-messages] Error:", error);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  });
}
