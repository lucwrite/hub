import { NextRequest, NextResponse } from "next/server";
import { isAuthed } from "@/lib/gate";
import { getDb } from "@/lib/db";
import { presentations } from "@/lib/db/schema";
import { getPresentations } from "@/lib/getPresentations";
import { toSlidesEmbedUrl } from "@/lib/googleSlides";

export async function GET() {
  const data = await getPresentations();
  return NextResponse.json(data);
}

/** Write endpoint — proxy.ts only gates /dashboard, so this checks hub_auth itself. */
export async function POST(req: NextRequest) {
  const auth = req.cookies.get("hub_auth");
  if (!(await isAuthed(auth?.value))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const description = typeof body?.description === "string" ? body.description.trim() : "";
  const rawUrl = typeof body?.url === "string" ? body.url.trim() : "";
  const eventDate = typeof body?.eventDate === "string" && body.eventDate.trim() ? body.eventDate.trim() : null;
  if (!title || !description || !rawUrl) {
    return NextResponse.json({ error: "title, description, and url are all required" }, { status: 400 });
  }

  const embedUrl = toSlidesEmbedUrl(rawUrl);
  if (!embedUrl) {
    return NextResponse.json({ error: "That doesn't look like a Google Slides link" }, { status: 400 });
  }

  const db = getDb();
  const [saved] = await db.insert(presentations).values({ title, description, embedUrl, eventDate }).returning();
  return NextResponse.json(saved);
}
