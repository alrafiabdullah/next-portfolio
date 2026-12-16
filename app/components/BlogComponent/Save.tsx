"use client";
import { useSyncExternalStore } from "react";
import type { HomeBlogResponse } from "../../services/blogService";
import BlogCard from "./BlogCard";
const key = "journal-saved-v1";
const listeners = new Set<() => void>();
let memory: string | undefined;
function snapshot() {
  if (memory !== undefined) return memory;
  try {
    return localStorage.getItem(key) || "[]";
  } catch {
    return "[]";
  }
}
function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
}
function useSaved(): string[] {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  try {
    const ids = JSON.parse(raw);
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}
export function Save({ id }: { id: string }) {
  const ids = useSaved();
  const saved = ids.includes(id);
  function toggle() {
    const next = JSON.stringify(saved ? ids.filter((x) => x !== id) : [...ids, id]);
    try {
      localStorage.setItem(key, next);
      memory = undefined;
    } catch {
      memory = next;
    }
    listeners.forEach((fn) => fn());
  }
  return (
    <span>
      <button className="save" aria-pressed={saved} onClick={toggle}>
        <svg aria-hidden="true" width="14" height="18" viewBox="0 0 14 18">
          <path d="M1 1H13V16L7 12L1 16Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        {saved ? "Saved" : "Save article"}
      </button>
      <span role="status">
        {memory !== undefined ? " Storage unavailable. Saved for this session only." : ""}
      </span>
    </span>
  );
}
export function SavedList({ posts }: { posts: HomeBlogResponse[] }) {
  const ids = useSaved();
  const saved = posts.filter((p) => ids.includes(p.id));
  return saved.length ? (
    saved.map((p) => (
      <div key={p.id}>
        <BlogCard blog={p} />
        <Save id={p.id} />
      </div>
    ))
  ) : (
    <p>No articles saved on this device yet.</p>
  );
}
