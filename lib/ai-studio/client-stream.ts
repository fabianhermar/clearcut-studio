/**
 * Shared client-side Server-Sent Events (SSE) stream parser for `/api/ai/stream`.
 *
 * Replaces duplicated `ReadableStream` + `TextDecoder` + `\n\n` frame splitting
 * previously repeated across `CreateImagePanel` (batch & retry) and `EditImagePanel`.
 */

export interface StreamBatchCallbacks {
  onEvent: (eventName: string, payload: Record<string, unknown>) => void;
}

export async function streamAiImageBatch(
  options: {
    apiKey: string;
    billingMode?: "byok" | "credits";
    body: Record<string, unknown>;
    signal?: AbortSignal;
  },
  callbacks: StreamBatchCallbacks
): Promise<void> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "x-billing-mode": options.billingMode || "byok",
  };
  if (options.billingMode !== "credits" && options.apiKey) {
    headers["x-api-key"] = options.apiKey;
  }

  const res = await fetch("/api/ai/stream", {
    method: "POST",
    headers,
    body: JSON.stringify(options.body),
    signal: options.signal,
  });

  if (!res.ok || !res.body) {
    const errJson = await res.json().catch(() => ({}));
    throw new Error(
      (errJson as { error?: string }).error || `Stream error (${res.status})`
    );
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const frames = buffer.split("\n\n");
    buffer = frames.pop() || "";

    for (const frame of frames) {
      let eventName = "message";
      let dataLine = "";
      for (const line of frame.split("\n")) {
        if (line.startsWith("event:")) eventName = line.slice(6).trim();
        else if (line.startsWith("data:")) dataLine += line.slice(5).trim();
      }
      if (!dataLine) continue;
      try {
        const parsed = JSON.parse(dataLine) as Record<string, unknown>;
        callbacks.onEvent(eventName, parsed);
      } catch {
        // Ignore malformed SSE frame
      }
    }
  }
}
