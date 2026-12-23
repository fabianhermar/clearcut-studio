import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/ai/video/route";

const poll = () =>
  POST(
    new NextRequest("https://ccut.app/api/ai/video", {
      method: "POST",
      headers: { "x-api-key": "test-key" },
      body: JSON.stringify({
        action: "poll",
        provider: "xai",
        model: "grok-imagine-video",
        pollUrl: "https://api.x.ai/v1/videos/abc",
      }),
    })
  );

/** First call: the provider's job status. Second call: the video it points to. */
function stubProvider(video: Response) {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ video: { url: "https://cdn.example.com/v.mp4" } }))
    .mockResolvedValueOnce(video);
  vi.stubGlobal("fetch", fetchMock);
}

afterEach(() => vi.unstubAllGlobals());

describe("finished videos", () => {
  it("are passed on as they download, without being read by the server first", async () => {
    let source!: ReadableStreamDefaultController<Uint8Array>;
    const body = new ReadableStream<Uint8Array>({ start: (controller) => void (source = controller) });
    stubProvider(new Response(body, { headers: { "content-type": "video/webm" } }));

    // The response is ready while the provider has not sent a single byte
    const response = await poll();
    expect(response.headers.get("content-type")).toBe("video/webm");
    expect(response.headers.get("cache-control")).toBe("no-store");

    source.enqueue(new Uint8Array([1, 2, 3]));
    source.close();
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(new Uint8Array([1, 2, 3]));
  });

  it("are never labelled as anything but video", async () => {
    stubProvider(new Response("<script></script>", { headers: { "content-type": "text/html" } }));
    expect((await poll()).headers.get("content-type")).toBe("video/mp4");
  });

  it("report a failed download as a JSON error", async () => {
    stubProvider(new Response(null, { status: 404 }));
    const response = await poll();
    expect(response.status).toBe(500);
    expect((await response.json()).error).toContain("404");
  });
});
