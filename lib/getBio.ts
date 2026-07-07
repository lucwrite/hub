import { getDb } from "@/lib/db";
import { bio } from "@/lib/db/schema";
import type { Bio } from "@/lib/db/schema";

const DEFAULT_BIO: Omit<Bio, "id" | "updatedAt"> = {
  name: "Lucas Wright",
  tagline: "Educator moving into corporate training & EdTech",
  paragraph:
    "I'm a trained K-12 educator based in Vancouver, BC, exploring a shift into corporate training and instructional design. Alongside teaching, I build practical web tools to solve real problems I actually have — job-search automation, citation management, habit-building systems — pairing a teaching background with hands-on software development.",
};

/** Falls back to sensible defaults if the bio table is empty (e.g. before first save). */
export async function getBio(): Promise<Omit<Bio, "id" | "updatedAt">> {
  const db = getDb();
  const [row] = await db.select().from(bio).limit(1);
  return row ?? DEFAULT_BIO;
}
