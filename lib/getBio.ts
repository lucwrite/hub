import { getDb } from "@/lib/db";
import { bio } from "@/lib/db/schema";
import type { Bio } from "@/lib/db/schema";

const DEFAULT_BIO: Omit<Bio, "id" | "updatedAt"> = {
  name: "Lucas Wright",
  tagline: "Education and Capability Building",
  paragraph:
    "Senior Education Consultant at UBC with 14+ years in teaching and learning, an MA in Adult Education, and a focus on learning technology, design, and generative AI. My path ran from the classroom through instructional design into institutional AI strategy — the throughline has always been what actually helps people learn. I build practical tools alongside this work — see below.",
};

/** Falls back to sensible defaults if the bio table is empty (e.g. before first save). */
export async function getBio(): Promise<Omit<Bio, "id" | "updatedAt">> {
  const db = getDb();
  const [row] = await db.select().from(bio).limit(1);
  return row ?? DEFAULT_BIO;
}
