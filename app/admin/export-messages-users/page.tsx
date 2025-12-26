"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy } from "lucide-react";

export default function ExportMessagesUsersPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [text, setText] = useState(`You will receive a CSV file.

Instructions:
1. Load the CSV file.
2. Extract the column named "Message".
3. Analyze the content and identify which rows are questions.
4. Detect and remove:
   - Exact duplicate questions
   - Questions that ask the same thing using different wording (semantic duplicates)
5. Group semantically similar questions together.
6. For each group, keep one representative question.
7. Categorize each representative question by intent (for example: How-to / Setup, API, Database, Testing, Translation, Career, General).
8. For each group, include:
   - category
   - representative question
   - number of merged questions
9. Return the result in:
   - CSV format
   - JSON format

Output requirements:
- The CSV must contain the columns: category, question, merged_count
- The JSON must be an array of objects with the same fields
- Do NOT include duplicated or semantically equivalent questions in the final output
- Categories should be intent-based, not technology-specific unless clearly needed
`);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Text copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const startAt = formData.get("start-date") as string;
    const endAt = formData.get("end-date") as string;

    if (!startAt || !endAt) {
      setError("Both start and end dates are required");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/export-user-messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ startAt, endAt }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to export messages");
      }

      const csvContent = await response.text();
      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "user-messages.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      alert("CSV file downloaded successfully");
    } catch (err: any) {
      setError(err.message || "Error exporting messages");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Export User Messages</h1>
      <p className="text-muted-foreground">
        This page is for exporting user messages.
      </p>

      {error && <div className="text-red-500 text-sm">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <Label htmlFor="start-date">Start at</Label>
          <Input id="start-date" name="start-date" type="date" required />
        </div>
        <div>
          <Label htmlFor="end-date">End at</Label>
          <Input id="end-date" name="end-date" type="date" required />
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? "Exporting..." : "Export"}
        </Button>
      </form>

      <div className="space-y-2 max-w-md">
        <Label htmlFor="text-area">
          Prompt to categorize and remove duplicated questions:
        </Label>
        <textarea
          id="text-area"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full p-2 border rounded-md"
          rows={4}
        />
        <Button onClick={handleCopy} variant="outline">
          <Copy className="h-4 w-4 mr-2" />
          Copy the Prompt
        </Button>
      </div>
    </div>
  );
}
