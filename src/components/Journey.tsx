"use client";

import { useEffect } from "react";

/**
 * The passage.
 *
 * One rAF-throttled read does two jobs: it marks each block as the scroll
 * reaches it, and publishes page progress (--scroll) and raw offset (--sy) so
 * the nav rule can fill and the garment field can drift.
 *
 * The marking is a sweep rather than an IntersectionObserver on purpose. An
 * observer only fires when intersection changes, so a block the reader jumps
 * straight past -- an anchor jump, a fast wheel, a restored scroll position --
 * can go from below the fold to above it without ever reporting itself, and
 * stays hidden for the rest of the session. A sweep cannot miss: anything at
 * or above the trigger line is in, however it got there.
 *
 * Everything degrades completely: the reveal styles are scoped to html.js, so
 * a page with no script renders fully composed, and prefers-reduced-motion
 * marks everything in on the first frame and never reads again.
 */
export default function Journey() {
  useEffect(() => {
    const root = document.documentElement;
    const marks = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-reveal], [data-strike], [data-stage]",
      ),
    );

    root.classList.add("js");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      marks.forEach((el) => el.classList.add("is-in"));
      return;
    }

    /* the grounds the nav has to read itself against */
    const darks = Array.from(
      document.querySelectorAll<HTMLElement>("[data-dark]"),
    );

    let pending = marks;
    let frame = 0;
    let wasDark = false;

    const read = () => {
      frame = 0;

      if (pending.length) {
        // the trigger line: a block is composed once its head crosses it
        const line = window.innerHeight * 0.88;
        const waiting: HTMLElement[] = [];
        for (const el of pending) {
          if (el.getBoundingClientRect().top < line) el.classList.add("is-in");
          else waiting.push(el);
        }
        pending = waiting;
      }

      const max = document.body.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      root.style.setProperty(
        "--scroll",
        (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0).toFixed(4),
      );
      root.style.setProperty("--sy", String(Math.round(y)));

      /* the nav inverts on whatever it is standing over, read at its own
         midline rather than at the top of the viewport */
      let onDark = false;
      for (const d of darks) {
        const r = d.getBoundingClientRect();
        if (r.top <= 36 && r.bottom >= 36) {
          onDark = true;
          break;
        }
      }
      if (onDark !== wasDark) {
        wasDark = onDark;
        root.classList.toggle("nav-dark", onDark);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /* Controls lean toward the hand before it arrives. Rects are measured once
     and re-measured only on scroll or resize, so a pointer crossing the page
     costs arithmetic and nothing else. */
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const magnets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-magnet]"),
    );
    if (!magnets.length) return;

    let boxes: DOMRect[] = [];
    const measure = () => {
      boxes = magnets.map((m) => m.getBoundingClientRect());
    };

    let frame = 0;
    let px = 0;
    let py = 0;

    const apply = () => {
      frame = 0;
      for (let i = 0; i < magnets.length; i++) {
        const b = boxes[i];
        if (!b) continue;
        const dx = px - (b.left + b.width / 2);
        const dy = py - (b.top + b.height / 2);
        const reach = Math.max(b.width, b.height) * 0.75 + 72;
        const dist = Math.hypot(dx, dy);
        const el = magnets[i];
        if (dist < reach) {
          const k = (1 - dist / reach) * 0.3;
          el.style.setProperty("--pull-x", (dx * k).toFixed(1) + "px");
          el.style.setProperty("--pull-y", (dy * k).toFixed(1) + "px");
        } else if (el.style.getPropertyValue("--pull-x")) {
          el.style.removeProperty("--pull-x");
          el.style.removeProperty("--pull-y");
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    measure();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
