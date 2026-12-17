import { NextResponse } from "next/server";
import { addToQueue, readQueue } from "@/lib/queue";

export const runtime = "nodejs";

export async function GET() {
  const items = await readQueue();
  const pending = items.filter((item) => item.status === "pending");
  return NextResponse.json({
    pending,
    recent: items.slice(0, 12),
  });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { url?: unknown } | null;
  if (!body || typeof body.url !== "string" || !body.url.trim()) {
    return NextResponse.json({ error: "Paste a link first." }, { status: 400 });
  }

  try {
    const item = await addToQueue(body.url);
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not queue that link." },
      { status: 400 },
    );
  }
}
