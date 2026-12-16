import { NextRequest, NextResponse } from "next/server";
import { isAuthed } from "@/lib/gate";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { presentations } from "@/lib/db/schema";

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = req.cookies.get("hub_auth");
  if (!(await isAuthed(auth?.value))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const db = getDb();
  await db.delete(presentations).where(eq(presentations.id, Number(id)));
  return NextResponse.json({ ok: true });
}

/** Lets the dashboard backfill/edit eventDate on an existing row without a delete + re-add round trip. */
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = req.cookies.get("hub_auth");
  if (!(await isAuthed(auth?.value))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const eventDate = typeof body?.eventDate === "string" && body.eventDate.trim() ? body.eventDate.trim() : null;

  const db = getDb();
  const [saved] = await db
    .update(presentations)
    .set({ eventDate })
    .where(eq(presentations.id, Number(id)))
    .returning();
  return NextResponse.json(saved);
}
