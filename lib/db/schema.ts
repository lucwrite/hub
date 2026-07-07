import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Single-row table for the portfolio bio. Always read/write the first row —
 * there's only ever one, edited from the private dashboard.
 */
export const bio = pgTable("bio", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  paragraph: text("paragraph").notNull(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Bio = typeof bio.$inferSelect;
