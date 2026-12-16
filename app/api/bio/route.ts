import { NextRequest, NextResponse } from "next/server";
import { isAuthed } from "@/lib/gate";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { bio } from "@/lib/db/schema";
import { getBio } from "@/lib/getBio";

export async function GET() {
  const data = await getBio();
  return NextResponse.json(data);
}

/**
 * Editing the bio is a write, unlike every other /api/* route in this app —
 * proxy.ts only gates /dashboard, so this checks the same hub_auth cookie
 * directly rather than leaving a public unauthenticated write endpoint.
 */
export async function PATCH(req: NextRequest) {
  const auth = req.cookies.get("hub_auth");
  if (!(await isAuthed(auth?.value))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const tagline = typeof body?.tagline === "string" ? body.tagline.trim() : "";
  const paragraph = typeof body?.paragraph === "string" ? body.paragraph.trim() : "";
  if (!name || !tagline || !paragraph) {
    return NextResponse.json({ error: "name, tagline, and paragraph are all required" }, { status: 400 });
  }

  const db = getDb();
  const [existing] = await db.select({ id: bio.id }).from(bio).limit(1);

  const [saved] = existing
    ? await db
        .update(bio)
        .set({ name, tagline, paragraph, updatedAt: new Date() })
        .where(eq(bio.id, existing.id))
        .returning()
    : await db.insert(bio).values({ name, tagline, paragraph }).returning();

  return NextResponse.json(saved);
}
