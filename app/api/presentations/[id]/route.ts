import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { presentations } from "@/lib/db/schema";

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = req.cookies.get("hub_auth");
  if (!auth || auth.value !== "1") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const db = getDb();
  await db.delete(presentations).where(eq(presentations.id, Number(id)));
  return NextResponse.json({ ok: true });
}
