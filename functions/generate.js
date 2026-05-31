export default async function handler(req, res) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed" });
    }

    const apiKey = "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";
    if (!apiKey) {
      return res.status(500).json({ error: "API key not configured" });
    }

    const { prompt, maxTokens = 8000 } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt" });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: maxTokens,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return res.status(response.status).json({ error: error.error?.message || "Unknown error" });
    }

    const data = await response.json();
    const text = data.content?.map((b) => b.text || "").join("\n") || "";

    return res.status(200).json({ output: text });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({ error: error.message });
  }
}