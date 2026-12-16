"use client";
import Link from "next/link";
import { useRef } from "react";
import ThemeToggle from "../Theme/ThemeToggle";
import { portfolio, tagLabel, tagPath } from "../../lib/journal";
export function Navbar({ tags }: { tags: string[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <nav
      className="mast"
      aria-label="Main"
      onKeyDown={(e) => {
        if (e.key === "Escape" && menu.current?.open) {
          close();
          menu.current.querySelector("summary")?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <Link href="/" className="brand" onClick={close}>
        <b>AR</b>
        <span>Abdullah’s Blog</span>
        <strong>Rafi’s Blog</strong>
      </Link>
      <details ref={menu}>
        <summary>Topics</summary>
        <div className="menu" onClick={close}>
          {tags.map((t) => (
            <Link key={t} href={tagPath(t)}>
              {tagLabel(t)}
            </Link>
          ))}
          <Link href="/saved">Saved articles</Link>
          <Link href="/about">About</Link>
          <a href={portfolio}>Portfolio ↗</a>
        </div>
      </details>
      <Link className="wide-link" href="/about" onClick={close}>
        About
      </Link>
      <ThemeToggle />
    </nav>
  );
}
