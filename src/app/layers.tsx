"use client";

import { useEffect, useState } from "react";

export type Layer = { id: string; label: string; children?: { id: string; label: string }[] };

// The layers panel doubles as the page navigation. It highlights the frame nearest the middle of the viewport.
export function Layers({ items, back }: { items: Layer[]; back?: { href: string; label: string } }) {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const ids = items.flatMap((l) => [l.id, ...(l.children?.map((c) => c.id) ?? [])]);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 1] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  const cls = (id: string) => (active === id ? "layer is-active" : "layer");

  return (
    <nav className="layers" aria-label="Page layers">
      {back && (
        <a className="layers__back" href={back.href}>
          <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2L3.5 6l4 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          {back.label}
        </a>
      )}
      <p className="layers__title">Layers</p>
      <ul>
        {items.map((l) => (
          <li key={l.id}>
            <a className={cls(l.id)} href={`#${l.id}`} aria-current={active === l.id ? "location" : undefined}>
              <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1v10M9 1v10M1 3h10M1 9h10" fill="none" stroke="currentColor" /></svg>
              {l.label}
            </a>
            {l.children && (
              <ul className="layers__kids">
                {l.children.map((c) => (
                  <li key={c.id}>
                    <a className={cls(c.id)} href={`#${c.id}`} aria-current={active === c.id ? "location" : undefined}>
                      <svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="2.5" width="9" height="7" rx="1" fill="none" stroke="currentColor" /></svg>
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
