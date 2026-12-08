"use client";

import { useEffect, useState } from "react";
import Mark from "@/components/Mark";

const LINKS = [
  { href: "#vision", label: "Vision" },
  { href: "#technology", label: "Technology" },
  { href: "#manufacturing", label: "Manufacturing" },
  { href: "#brands", label: "Brands" },
  { href: "#journal", label: "Journal" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState<string>("");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* The document scrolls instantly, so a Tab lands where a keyboard user can
     see it at once. Only an anchor the visitor actually clicks glides, and
     focus follows the scroll so the two never part company. */
  /* The nav says which lot you are standing in. */
  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) seen.set(en.target.id, en.intersectionRatio);
        let best = "";
        let top = 0;
        for (const id of ids) {
          const r = seen.get(id) ?? 0;
          if (r > top) { top = r; best = id; }
        }
        setHere(top > 0.02 ? best : "");
      },
      { threshold: [0, 0.02, 0.15, 0.4, 0.75, 1] },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const t = e.target as HTMLElement | null;
      const a = t?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a || a.classList.contains("skip")) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id && document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
      history.replaceState(null, "", "#" + id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <header className="nav">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className="wrap nav-inner">
        <a href="#main" className="nav-mark" aria-label="Rivaem, home">
          <Mark
            name="rivaem-wordmark"
            ext="png"
            widths={[136, 272]}
            ratio={[272, 38]}
            alt="Rivaem"
            sizes="121px"
            priority
          />
        </a>

        <nav className="nav-links" aria-label="Sections">
          {LINKS.map((l) => (
            <a
              key={l.href}
              className="nav-link"
              href={l.href}
              aria-current={here === l.href.slice(1) ? "true" : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div id="nav-menu" className="nav-menu" data-open={open || undefined} hidden={!open}>
        <div className="wrap nav-menu-inner">
          {LINKS.map((l) => (
            <a
              key={l.href}
              className="nav-menu-link"
              href={l.href}
              aria-current={here === l.href.slice(1) ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
