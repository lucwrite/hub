"use client";

import { useState } from "react";
import type { Presentation } from "@/lib/db/schema";

export default function PresentationsEditor({ initial }: { initial: Presentation[] }) {
  const [items, setItems] = useState(initial);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function handleAdd() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/presentations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Save failed");
      setItems([data, ...items]);
      setTitle("");
      setDescription("");
      setUrl("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/presentations/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setItems(items.filter((i) => i.id !== id));
    } catch {
      setError("Couldn't delete that presentation");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <h2 className="mb-1 font-semibold text-stone-900 dark:text-stone-50">Presentations</h2>
      <p className="mb-4 text-xs text-stone-500 dark:text-stone-400">
        Paste the normal Google Slides share link. Make sure sharing is set to &ldquo;Anyone with
        the link can view&rdquo; or the embed will show an access error.
      </p>

      {items.length > 0 && (
        <ul className="mb-4 flex flex-col gap-2">
          {items.map((p) => (
            <li
              key={p.id}
              className="flex items-center justify-between gap-3 rounded-lg bg-stone-50 px-3 py-2 text-sm dark:bg-stone-800"
            >
              <span className="truncate font-medium text-stone-800 dark:text-stone-200">{p.title}</span>
              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                disabled={deletingId === p.id}
                className="shrink-0 text-xs font-medium text-red-500 hover:text-red-600 disabled:opacity-50"
              >
                {deletingId === p.id ? "Removing…" : "Remove"}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm outline-none focus:border-emerald-400 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short description"
          className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm outline-none focus:border-emerald-400 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
        />
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Google Slides share link"
          className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm outline-none focus:border-emerald-400 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
        />
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleAdd}
            disabled={saving || !title || !description || !url}
            className="self-start rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-700 disabled:opacity-50 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            {saving ? "Adding…" : "Add presentation"}
          </button>
          {error && <span className="text-sm text-red-600 dark:text-red-400">{error}</span>}
        </div>
      </div>
    </div>
  );
}
