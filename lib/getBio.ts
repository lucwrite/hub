import { getDb } from "@/lib/db";
import { bio } from "@/lib/db/schema";
import type { Bio } from "@/lib/db/schema";

const DEFAULT_BIO: Omit<Bio, "id" | "updatedAt"> = {
  name: "Lucas Wright",
  tagline: "Educator moving into corporate training & EdTech",
  paragraph:
    "K-12 educator based in Vancouver, BC, moving into corporate training and EdTech. I build practical tools to solve problems I actually have — see below.",
};

/** Falls back to sensible defaults if the bio table is empty (e.g. before first save). */
export async function getBio(): Promise<Omit<Bio, "id" | "updatedAt">> {
  const db = getDb();
  const [row] = await db.select().from(bio).limit(1);
  return row ?? DEFAULT_BIO;
}
