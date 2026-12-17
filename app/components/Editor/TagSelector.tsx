"use client";

import { editorAccessError, verifyEditorToken } from "@/app/constants";
import { useCallback, useEffect, useState } from "react";
import { getEditorTags, type Tag } from "@/app/services/tagService";

interface TagSelectorProps {
  selected: number[];
  accessError: string;
  setAccessError(message: string): void;
  reportAccessError(message: string): void;
  onChange: (tagIds: number[]) => void;
}

export default function TagSelector({
  selected,
  onChange,
  accessError,
  setAccessError,
  reportAccessError,
}: TagSelectorProps) {
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);

  const [loadError, setLoadError] = useState("");

  const load = useCallback(
    (replacement?: string, signal?: AbortSignal) => {
      return verifyEditorToken(getEditorTags, replacement, signal)
        .then((topics) => {
          if (signal?.aborted) return;
          if (!topics) {
            setAccessError("Enter a blog writer token to load topics and save posts.");
            return;
          }
          setTags(topics);
          setAccessError("");
        })
        .catch((error: unknown) => {
          if (signal?.aborted) return;
          const message = editorAccessError(error);
          if (message) reportAccessError(message);
          else setLoadError("Could not load topics. Check your connection and browser storage.");
        })
        .finally(() => {
          if (!signal?.aborted) setLoading(false);
        });
    },
    [setAccessError, reportAccessError],
  );

  useEffect(() => {
    const controller = new AbortController();
    void load(undefined, controller.signal);
    return () => controller.abort();
  }, [load]);

  const retry = (replacement?: string) => {
    setLoading(true);
    setLoadError("");
    setAccessError("");
    void load(replacement);
  };

  const toggle = (id: number) => {
    onChange(selected.includes(id) ? selected.filter((t) => t !== id) : [...selected, id]);
  };

  if (loading) {
    return (
      <div className="mb-4 flex gap-2">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className="h-7 w-20 animate-pulse rounded-full"
            style={{ backgroundColor: "var(--color-bg-secondary)" }}
          />
        ))}
      </div>
    );
  }

  if (accessError || loadError || tags.length === 0)
    return (
      <div className="mb-4 space-y-2">
        <p role="status">
          {accessError || loadError || "No topics yet. Add a blog tag in Django admin."}
        </p>
        {accessError && (
          <form
            className="space-y-2"
            onSubmit={(event) => {
              event.preventDefault();
              const token = String(new FormData(event.currentTarget).get("token") || "").trim();
              if (token) retry(token);
            }}
          >
            <label className="block">
              Blog token
              <input
                className="block w-full rounded-md border p-2"
                name="token"
                type="password"
                autoComplete="off"
                required
              />
            </label>
            <p className="text-sm">A verified token will be saved in this browser.</p>
            <button type="submit" className="btn-secondary">
              Verify and save token
            </button>
          </form>
        )}
        <button type="button" className="underline" onClick={() => retry()}>
          Reload topics
        </button>
      </div>
    );

  return (
    <div className="mb-4">
      <p
        className="mb-2 text-xs font-semibold uppercase tracking-widest"
        style={{
          color: "var(--color-ui-muted)",
          fontFamily: "var(--font-sans)",
        }}
      >
        Tags
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => {
          const isSelected = selected.includes(tag.id);
          return (
            <button
              key={tag.id}
              type="button"
              onClick={() => toggle(tag.id)}
              className="rounded-full px-3 py-1 text-sm font-medium transition-all duration-200 cursor-pointer"
              style={{
                fontFamily: "var(--font-sans)",
                backgroundColor: isSelected
                  ? "var(--color-accent-primary)"
                  : "var(--color-bg-secondary)",
                color: isSelected ? "var(--color-on-accent)" : "var(--color-text-secondary)",
                border: `1px solid ${
                  isSelected ? "var(--color-accent-primary)" : "var(--color-border-muted)"
                }`,
              }}
            >
              {tag.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
