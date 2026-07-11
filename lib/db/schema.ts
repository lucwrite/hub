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

export const presentations = pgTable("presentations", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  /** Normalized to a docs.google.com/presentation/.../embed URL on save. */
  embedUrl: text("embed_url").notNull(),
  /**
   * Free-text event date (e.g. "2024" or "Nov 2024"), entered by hand from
   * the dashboard — deliberately separate from createdAt, which is just
   * when the row was inserted (all 19 original rows were bulk-imported
   * within the same 15 minutes and say nothing about when the talk
   * actually happened). Null until backfilled.
   */
  eventDate: text("event_date"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Presentation = typeof presentations.$inferSelect;
