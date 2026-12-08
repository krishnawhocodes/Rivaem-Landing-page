"use client";

import { useEffect, useRef, useState } from "react";
import Flat, { type FlatName } from "@/components/Flats";

/**
 * The consignment, opened.
 *
 * Six garment flats stand in depth around the mark and draw themselves on in
 * sequence, and the count beneath them ticks as each one lands, so the first
 * thing the page does is show what is in the crate rather than describe it.
 *
 * There is deliberately no blackout loader over this: the hero is the entry,
 * so the page is readable from its first paint and nothing is hidden behind an
 * overlay -- from a reader, a crawler or a checker.
 */

type Item = {
  name: FlatName;
  label: string;
  /** placement, depth and drift, all authored rather than random */
  css: React.CSSProperties;
};

const ITEMS: Item[] = [
  {
    name: "jacket",
    label: "Outerwear",
    css: {
      "--x": "78%", "--y": "-4%", "--w": "21rem", "--z": "-140px",
      "--rx": "6deg", "--ry": "-16deg", "--rz": "9deg",
      "--drift": "-0.075", "--tone": "var(--color-tech)", "--o": 1, "--d-flat": "180ms",
    } as React.CSSProperties,
  },
  {
    name: "kurta",
    label: "Ethnic wear",
    css: {
      "--x": "8%", "--y": "3%", "--w": "14.5rem", "--z": "-260px",
      "--rx": "-4deg", "--ry": "14deg", "--rz": "-8deg",
      "--drift": "-0.115", "--tone": "var(--color-make)", "--o": 0.92, "--d-flat": "420ms",
    } as React.CSSProperties,
  },
  {
    name: "tee",
    label: "Jersey",
    css: {
      "--x": "20%", "--y": "-8%", "--w": "15rem", "--z": "-420px",
      "--rx": "8deg", "--ry": "18deg", "--rz": "-13deg",
      "--drift": "-0.045", "--tone": "var(--color-ink)", "--o": 0.3, "--d-flat": "0ms",
    } as React.CSSProperties,
  },
  {
    name: "trouser",
    label: "Bottoms",
    css: {
      "--x": "95%", "--y": "15%", "--w": "16rem", "--z": "-520px",
      "--rx": "-6deg", "--ry": "-12deg", "--rz": "7deg",
      "--drift": "-0.165", "--tone": "var(--color-ink)", "--o": 0.26, "--d-flat": "640ms",
    } as React.CSSProperties,
  },
  {
    name: "hoodie",
    label: "Fleece",
    css: {
      "--x": "63%", "--y": "-13%", "--w": "17rem", "--z": "-640px",
      "--rx": "5deg", "--ry": "-9deg", "--rz": "-5deg",
      "--drift": "-0.21", "--tone": "var(--color-ink)", "--o": 0.22, "--d-flat": "860ms",
    } as React.CSSProperties,
  },
  {
    name: "cap",
    label: "Headwear",
    css: {
      "--x": "40%", "--y": "-10%", "--w": "12rem", "--z": "-720px",
      "--rx": "-10deg", "--ry": "20deg", "--rz": "14deg",
      "--drift": "-0.26", "--tone": "var(--color-ink)", "--o": 0.24, "--d-flat": "1040ms",
    } as React.CSSProperties,
  },
];

/** when each flat has finished drawing, for the count beneath */
const LANDS = [180, 420, 640, 860, 1040, 1260].map((ms) => ms + 1300);

export default function HeroField() {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoaded(ITEMS.length);
      return;
    }
    const timers = LANDS.map((at, i) =>
      window.setTimeout(() => setLoaded(i + 1), at),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  /* the field leans to the pointer: depth you can feel, never a tilting card */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let mx = 0;
    let my = 0;
    const write = () => {
      frame = 0;
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(write);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const n = Math.min(loaded, ITEMS.length);
  const current = ITEMS[Math.max(0, n - 1)];

  return (
    <>
      <div className="hero-field" ref={ref} aria-hidden="true">
        {ITEMS.map((it) => (
          <div className="hero-flat" key={it.name} style={it.css}>
            <Flat name={it.name} />
          </div>
        ))}
      </div>

      <p className="load-line" aria-hidden="true">
        <span className="load-no tnum">
          {String(n).padStart(2, "0")}&thinsp;/&thinsp;
          {String(ITEMS.length).padStart(2, "0")}
        </span>
        <span className="load-bar">
          <span style={{ "--f": n / ITEMS.length } as React.CSSProperties} />
        </span>
        <span className="load-what">{n ? current.label : "Opening"}</span>
      </p>
    </>
  );
}
