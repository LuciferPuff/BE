import "server-only";

import { CLAUDE_MODEL } from "@/lib/analyse/model";

export async function runClaudeAnalyse(prompt: string): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Saknar ANTHROPIC_API_KEY");
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 8192,
      // Utan verktyg blir svaret bara text. "disabled" ger 400 på Sonnet 5.5.
      thinking: { type: "between_tools" },
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const rawText = await res.text();
  if (!res.ok) {
    throw new Error(
      `Anthropic ${res.status}: ${rawText.slice(0, 600)}`,
    );
  }

  const data = JSON.parse(rawText) as {
    content?: Array<{ type: string; text?: string }>;
  };
  const text = (data.content ?? [])
    .filter((block) => block.type === "text" && typeof block.text === "string")
    .map((block) => block.text)
    .join("");
  if (text.trim() === "") {
    throw new Error("Tomt svar från Claude");
  }
  return text;
}
