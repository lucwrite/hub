"use client";

import { useRef, useState } from "react";
import type { Presentation } from "@/lib/db/schema";

export default function PresentationsEditor({ initial }: { initial: Presentation[] }) {
  const [items, setItems] = useState(initial);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [saving, setSaving] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [dateDrafts, setDateDrafts] = useState<Record<number, string>>({});
  const [savingDateId, setSavingDateId] = useState<number | null>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (saving || !title || !description || !url) return;

    setSaving(true);
    setError(null);
    setAdded(false);
    try {
      const res = await fetch("/api/presentations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, url, eventDate }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Save failed");
      setItems([data, ...items]);
      setTitle("");
      setDescription("");
      setUrl("");
      setEventDate("");
      setAdded(true);
      titleRef.current?.focus();
      setTimeout(() => setAdded(false), 2000);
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

  async function handleSaveDate(id: number) {
    const draft = (dateDrafts[id] ?? "").trim();
    setSavingDateId(id);
    try {
      const res = await fetch(`/api/presentations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventDate: draft }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error("Save failed");
      setItems(items.map((i) => (i.id === id ? data : i)));
    } catch {
      setError("Couldn't save that date");
    } finally {
      setSavingDateId(null);
    }
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
      <h2 className="mb-1 font-semibold text-stone-900 dark:text-stone-50">
        Presentations {items.length > 0 && <span className="font-normal text-stone-400 dark:text-stone-500">({items.length})</span>}
      </h2>
      <p className="mb-4 text-xs text-stone-500 dark:text-stone-400">
        Paste the normal Google Slides share link, one at a time — add as many as you want.
        Make sure sharing is set to &ldquo;Anyone with the link can view&rdquo; or the embed will
        show an access error.
      </p>

      {items.length > 0 && (
        <ul className="mb-4 flex flex-col gap-2">
          {items.map((p) => (
            <li
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-stone-50 px-3 py-2 text-sm dark:bg-stone-800"
            >
              <span className="min-w-0 flex-1 truncate font-medium text-stone-800 dark:text-stone-200">{p.title}</span>
              <input
                value={dateDrafts[p.id] ?? p.eventDate ?? ""}
                onChange={(e) => setDateDrafts({ ...dateDrafts, [p.id]: e.target.value })}
                placeholder="e.g. Nov 2024"
                className="w-28 shrink-0 rounded-md border border-stone-200 bg-white px-2 py-1 text-xs outline-none focus:border-emerald-400 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
              />
              <button
                type="button"
                onClick={() => handleSaveDate(p.id)}
                disabled={savingDateId === p.id}
                className="shrink-0 text-xs font-medium text-emerald-600 hover:text-emerald-700 disabled:opacity-50 dark:text-emerald-400"
              >
                {savingDateId === p.id ? "Saving…" : "Save date"}
              </button>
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

      <form onSubmit={handleAdd} className="flex flex-col gap-3">
        <input
          ref={titleRef}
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
        <input
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
          placeholder="Date (optional) — e.g. Nov 2024"
          className="w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm outline-none focus:border-emerald-400 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
        />
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving || !title || !description || !url}
            className="self-start rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-stone-700 disabled:opacity-50 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            {saving ? "Adding…" : "Add presentation"}
          </button>
          {added && <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Added — add another below</span>}
          {error && <span className="text-sm text-red-600 dark:text-red-400">{error}</span>}
        </div>
      </form>
    </div>
  );
}
