"use client";

import { useEffect, useRef, useState } from "react";
import type { Panel } from "@/components/boards";

/**
 * A story told in drawn panels.
 *
 * The one device a page of this kind cannot buy with layout: a picture of the
 * business. A manifest tells you the company has three lots; it does not tell
 * you what the company *does*. Drawn panels do, before a word is read.
 *
 * `loop` closes the row with an arrow returning to the first panel, for a
 * story that ends where it started. `trigger` is "load" for the board above
 * the fold and "view" for the ones down the page -- and the in-view test is a
 * scroll sweep, not an IntersectionObserver, for the same reason the rest of
 * this page sweeps: an observer only reports a *change* in intersection, so a
 * board the reader jumps straight past can go from below the fold to above it
 * without ever firing, and stay blank for the rest of the session.
 */
export default function Storyboard({
  panels,
  loop = false,
  trigger = "load",
  className,
}: {
  panels: Panel[];
  loop?: boolean;
  trigger?: "load" | "view";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [lit, setLit] = useState(-1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLit(panels.length - 1);
      return;
    }

    let timers: number[] = [];
    const run = () => {
      timers = panels.map((_, i) =>
        window.setTimeout(() => setLit(i), 240 + i * 560),
      );
    };

    if (trigger === "load") {
      run();
      return () => timers.forEach(clearTimeout);
    }

    let frame = 0;
    let done = false;
    const look = () => {
      frame = 0;
      if (done) return;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.86) {
        done = true;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        run();
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(look);
    };

    look();
    if (!done) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, [panels, trigger]);

  return (
    <div
      className={`board${loop ? " board--loop" : ""}${className ? ` ${className}` : ""}`}
      ref={ref}
      style={{ "--cols": panels.length } as React.CSSProperties}
      aria-hidden="true"
    >
      {panels.map((p, i) => (
        <div
          className={`board-cell${lit >= i ? " is-lit" : ""}`}
          key={p.key}
          style={{ "--n": i } as React.CSSProperties}
        >
          {i > 0 && (
            <svg className="board-arrow" viewBox="0 0 48 24" fill="none" focusable="false">
              <path d="M3 13.4 Q17 7.6 40 11.6" pathLength={1} />
              <path d="M34 6.6 L41.5 11.8 L33.6 16.6" pathLength={1} />
            </svg>
          )}
          <svg
            className={`board-art${p.ruled ? " board-art--ruled" : ""}`}
            viewBox="0 0 120 165"
            fill="none"
            stroke="currentColor"
            strokeWidth={p.ruled ? 2 : 2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
          >
            {p.art}
          </svg>
          <span className="board-cap">{p.caption}</span>
        </div>
      ))}

      {loop && (
        <svg
          className={`board-return${lit >= panels.length - 1 ? " is-lit" : ""}`}
          viewBox="0 0 400 46"
          fill="none"
          preserveAspectRatio="none"
          focusable="false"
        >
          {/* back to the top of the next drop */}
          <path d="M392 6 Q396 30 360 36 L40 36 Q6 32 8 10" pathLength={1} />
          <path d="M2.5 16 L8 7 L14 15.5" pathLength={1} />
        </svg>
      )}
    </div>
  );
}
