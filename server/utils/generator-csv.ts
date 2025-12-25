import { Message } from "@/lib/types";

function generateCSV(headers: Array<string>, messages: Message[]): string {
  const rows = messages.map((msg) => [
    `"${msg.text.replace(/"/g, '""')}"`,
    msg.created_at,
  ]);

  const csvContent = [headers, ...rows].map((row) => row.join(",")).join("\n");
  return csvContent;
}

export { generateCSV };
