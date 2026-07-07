export interface Presentation {
  id: string;
  title: string;
  description: string;
  url?: string;
  date?: string;
}

/**
 * Talks, workshops, and slide decks. Empty for now — add entries here as
 * they exist; the portfolio renders an empty-state message until then.
 */
export const PRESENTATIONS: Presentation[] = [];
