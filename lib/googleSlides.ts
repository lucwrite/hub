/**
 * Turns whatever share link someone pastes from Google Slides (the normal
 * "Share" button link, ending in /edit, /view, or /pub, with or without a
 * "/e/" publish-id segment) into the /embed URL Slides actually serves in
 * an iframe. Returns null if the pasted text doesn't look like a Slides
 * link at all.
 *
 * Embedding only works if the deck's sharing is set to "Anyone with the
 * link can view" — that's on the user, not something this can detect or
 * fix, so the dashboard form should say so.
 */
export function toSlidesEmbedUrl(rawUrl: string): string | null {
  const match = rawUrl.match(/\/presentation\/d\/(e\/)?([a-zA-Z0-9_-]+)/);
  if (!match) return null;
  const [, ePrefix, id] = match;
  return `https://docs.google.com/presentation/d/${ePrefix ?? ""}${id}/embed?start=false&loop=false&delayms=3000`;
}
