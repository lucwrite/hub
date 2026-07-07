import { desc } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { presentations } from "@/lib/db/schema";
import type { Presentation } from "@/lib/db/schema";

export async function getPresentations(): Promise<Presentation[]> {
  const db = getDb();
  return db.select().from(presentations).orderBy(desc(presentations.createdAt));
}
