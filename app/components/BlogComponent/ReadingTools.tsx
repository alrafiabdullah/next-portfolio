"use client";
import { useEffect, useRef } from "react";

export default function ReadingTools() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const body = document.getElementById("post-body");
    const line = bar.current;
    if (!body || !line) return;
    const update = () => {
      const rect = body.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      line.hidden = range <= 0;
      if (range <= 0) return;
      line.style.transform = `scaleX(${Math.max(0, Math.min(1, -rect.top / range))})`;
    };
    const resize = new ResizeObserver(update);
    resize.observe(body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    const buttons = Array.from(body.querySelectorAll("pre"), (block) => {
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "copy-code";
      copy.textContent = "Copy code";
      copy.setAttribute("aria-live", "polite");
      copy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(block.textContent || "");
          copy.textContent = "✓ Copied";
        } catch {
          copy.textContent = "Select the code to copy manually";
        }
      };
      block.tabIndex = 0;
      block.setAttribute("aria-label", "Code example");
      block.before(copy);
      return copy;
    });
    return () => {
      resize.disconnect();
      buttons.forEach((b) => b.remove());
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="progress-rule" ref={bar} aria-hidden="true" hidden />;
}
