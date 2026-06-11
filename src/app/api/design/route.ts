import { NextRequest } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";

export async function POST(request: NextRequest) {
  const body = await request.json();

  const backendResponse = await fetch(`${BACKEND_URL}/api/design`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!backendResponse.ok) {
    return new Response(
      JSON.stringify({ error: `Backend error: ${backendResponse.status}` }),
      { status: backendResponse.status, headers: { "Content-Type": "application/json" } }
    );
  }

  const stream = backendResponse.body;
  if (!stream) {
    return new Response("No response body from backend", { status: 502 });
  }

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
