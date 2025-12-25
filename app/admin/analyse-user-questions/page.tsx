"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, Trash2 } from "lucide-react";

type QuestionStatus = "pending" | "analysed";

export default function AnalyseUserQuestionsPage() {
  const [file, setFile] = useState<File | null>(null);
  const [questions, setQuestions] = useState<
    Array<{
      id: number;
      question: string;
      status?: QuestionStatus;
      hasFoundAnswer?: boolean;
      analysis?: string;
    }>
  >([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [analysing, setAnalysing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<any[]>([]);

  const parseCSV = (csvText: string): string[] => {
    const lines = csvText.split("\n").filter((line) => line.trim());
    if (lines.length === 0) return [];

    const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
    const questionIndex = headers.indexOf("question");
    if (questionIndex === -1) {
      throw new Error("CSV must have a 'question' column");
    }

    const questions: string[] = [];
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(",");
      if (values[questionIndex]) {
        questions.push(values[questionIndex].trim());
      }
    }
    return questions;
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setLoading(true);
    setError("");

    try {
      const text = await selectedFile.text();
      const parsedQuestions = parseCSV(text);
      setQuestions(
        parsedQuestions.map((item, index) => {
          return {
            id: index + 1,
            question: item,
            status: "pending",
            hasFoundAnswer: false,
          };
        })
      );
    } catch (err: any) {
      setError(err.message);
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleAnalyse = async () => {
    if (questions.length === 0) return;

    setAnalysing(true);
    setError("");

    try {
      for (let index = 0; index < questions.length; index++) {
        const question = questions[index];
        const response = await fetch("/api/analyse-questions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(question),
        });

        const data = (await response.json()) as {
          id: number;
          hasFoundAnswer: boolean;
        };

        let items = [...questions];
        items = items.map((item) => {
          if (item.id == data.id) {
            item.status = "analysed";
            item.hasFoundAnswer = data.hasFoundAnswer;
            return item;
          }
          return item;
        });
        setQuestions([...items]);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setAnalysing(false);
    }
  };

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Analyse User Questions</h1>

      <Alert variant="destructive">
        <AlertDescription>
          The CSV file needs to have a column named 'question'.
        </AlertDescription>
      </Alert>

      <div className="space-y-2">
        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="hidden"
          id="csv-upload"
        />
        <label htmlFor="csv-upload">
          <Button asChild variant="outline">
            <span>
              <Upload className="h-4 w-4 mr-2" />
              Upload CSV
            </span>
          </Button>
        </label>
        {file && (
          <p className="text-sm text-muted-foreground">Selected: {file.name}</p>
        )}
        {loading && (
          <p className="text-sm text-muted-foreground">Parsing CSV...</p>
        )}
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>

      {questions.length > 0 && (
        <div className="flex justify-end">
          <Button onClick={handleAnalyse} disabled={analysing}>
            {analysing ? "Analysing..." : "Analyse"}
          </Button>
        </div>
      )}

      {questions.length > 0 && (
        <div className="border rounded-md overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/40">
              <tr>
                <th className="text-left px-4 py-2">#</th>
                <th className="text-left px-4 py-2">Question</th>
                <th className="text-left px-4 py-2">Status</th>
                <th className="text-left px-4 py-2">Has found an answer</th>
                <th className="text-left px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((item, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 py-2">{item.id}</td>
                  <td className="px-4 py-2">{item.question}</td>
                  <td className="px-4 py-2">{item.status}</td>
                  <td className="px-4 py-2">
                    {item.status == "analysed" && (
                      <> {item.hasFoundAnswer ? "Sim" : "Não"}</>
                    )}
                  </td>

                  <td className="px-4 py-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeQuestion(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {analysisResults.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Analysis Results</h2>
          <div className="space-y-2">
            {analysisResults.map((result) => (
              <div key={result.id} className="border rounded-md p-4">
                <p className="font-medium">{result.question}</p>
                <p className="text-sm text-muted-foreground">
                  {result.analysis}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
