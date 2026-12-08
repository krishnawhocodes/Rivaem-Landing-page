"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import StageArt from "@/components/StageArt";

type Stage = {
  no: string;
  name: string;
  kind: "pattern" | "sample" | "cut" | "pack";
  tone: string;
};

/**
 * The production line, with the reader holding the handle.
 *
 * A line that only plays at you is a video; the reader watches it once and
 * scrolls. A line they can step through is a thing they operate, and the
 * operating is what keeps them on the section long enough to read it.
 *
 * It advances by itself until the reader touches it -- a page nobody has
 * interacted with still has to demonstrate what it does -- and then hands the
 * handle over for good. Taking control back after someone has used a control
 * is the behaviour everybody hates in a carousel.
 */
export default function Line({ stages }: { stages: Stage[] }) {
  const [at, setAt] = useState(0);
  const [taken, setTaken] = useState(false);
  const box = useRef<HTMLDivElement | null>(null);
  const start = useRef<number | null>(null);

  const pick = useCallback((i: number) => {
    setTaken(true);
    setAt((i + stages.length) % stages.length);
  }, [stages.length]);

  /* it runs on its own only until the reader takes over */
  useEffect(() => {
    if (taken) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(
      () => setAt((i) => (i + 1) % stages.length),
      2800,
    );
    return () => clearInterval(t);
  }, [taken, stages.length]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); pick(at + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); pick(at - 1); }
    else if (e.key === "Home") { e.preventDefault(); pick(0); }
    else if (e.key === "End") { e.preventDefault(); pick(stages.length - 1); }
  };

  /* swipe, because on a phone the arrow keys are not there */
  const onDown = (e: React.PointerEvent) => { start.current = e.clientX; };
  const onUp = (e: React.PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (s === null) return;
    const dx = e.clientX - s;
    if (Math.abs(dx) > 44) pick(at + (dx < 0 ? 1 : -1));
  };

  return (
    <div className="line-wrap">
      <div className="flow">
        <span className="flow-label">Flow &rarr;</span>
        <span className="flow-rail" aria-hidden="true">
          <span
            className="flow-car flow-car--at"
            style={{ "--at": at / Math.max(1, stages.length - 1) } as React.CSSProperties}
          />
        </span>
      </div>

      <div
        className="line is-live"
        ref={box}
        role="group"
        aria-label="Production line: four stages"
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={onDown}
        onPointerUp={onUp}
      >
        {stages.map((st, i) => (
          <button
            type="button"
            className={`stage${i === at ? " is-on" : ""}`}
            key={st.no}
            style={{ "--tone": st.tone } as React.CSSProperties}
            aria-pressed={i === at}
            onClick={() => pick(i)}
          >
            <span className="stage-art">
              <StageArt kind={st.kind} />
            </span>
            <span className="stage-say">
              <span className="t-mark stage-no">Stage {st.no}</span>
              <span className="stage-name">{st.name}</span>
            </span>
          </button>
        ))}
      </div>

      <p className="line-foot">
        <span className="line-count tnum">
          {String(at + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
        </span>
        <span className="line-hint">Pick a stage, swipe, or use &larr; &rarr;</span>
      </p>
    </div>
  );
}
