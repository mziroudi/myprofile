"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type ToolId = "move" | "frame" | "pen" | "text";
type Pt = [number, number];
type Note = { id: number; x: number; y: number; text: string };

const TOOLS: { id: ToolId; label: string; hint: string; key: string; d: string }[] = [
  { id: "move", label: "Move", hint: "Browse the page", key: "v", d: "M3 2l9 4.5-4 1.2-1.3 4z" },
  { id: "frame", label: "Frame", hint: "Outline every frame and show its size", key: "f", d: "M3 5.5h10M3 10.5h10M5.5 3v10M10.5 3v10" },
  { id: "pen", label: "Pen", hint: "Draw anywhere on the page", key: "p", d: "M3 13l3.5-1L13 5.5 10.5 3 4 9.5z" },
  { id: "text", label: "Text", hint: "Click to leave a note", key: "t", d: "M3 4h10M8 4v9" },
];

// The toolbar is real: each tool changes what the canvas does. Drawings and notes live on the page until cleared.
export function Tools() {
  const [tool, setTool] = useState<ToolId>("move");
  const [strokes, setStrokes] = useState<Pt[][]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [focusId, setFocusId] = useState<number | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const drawing = useRef(false);
  const nextId = useRef(1);

  useEffect(() => setHost(document.getElementById("main")), []);

  // Figma's shortcuts: V, F, P, T. Escape goes back to Move.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, [contenteditable='true']") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") return setTool("move");
      const hit = TOOLS.find((t) => t.key === e.key.toLowerCase());
      if (hit) setTool(hit.id);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // Frame tool: outline each frame and label it with its rendered size.
  useEffect(() => {
    if (!host) return;
    host.classList.toggle("show-frames", tool === "frame");
    if (tool !== "frame") return;
    const mark = () =>
      host.querySelectorAll<HTMLElement>(".frame").forEach((f) => {
        const r = f.getBoundingClientRect();
        f.dataset.dim = `${Math.round(r.width)} × ${Math.round(r.height)}`;
      });
    mark();
    addEventListener("resize", mark);
    return () => removeEventListener("resize", mark);
  }, [tool, host]);

  const pos = (e: { clientX: number; clientY: number }): Pt => {
    const r = host!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (tool === "pen") {
      e.currentTarget.setPointerCapture(e.pointerId);
      drawing.current = true;
      setStrokes((s) => [...s, [pos(e)]]);
    }
  };
  // Notes are created on click, after the browser has finished moving focus, so the new note keeps it.
  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (tool !== "text" || e.target !== e.currentTarget) return;
    const [x, y] = pos(e);
    const id = nextId.current++;
    setNotes((n) => [...n, { id, x, y, text: "" }]);
    setFocusId(id);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drawing.current) return;
    const p = pos(e);
    setStrokes((s) => [...s.slice(0, -1), [...s[s.length - 1], p]]);
  };
  const onUp = () => { drawing.current = false; };

  const hasMarks = strokes.length > 0 || notes.length > 0;

  return (
    <>
      <div className="top__tools" role="toolbar" aria-label="Tools">
        {TOOLS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={tool === t.id ? "tool is-on" : "tool"}
            aria-pressed={tool === t.id}
            aria-label={`${t.label} tool. ${t.hint}`}
            title={`${t.label} (${t.key.toUpperCase()}): ${t.hint}`}
            onClick={() => setTool(t.id)}
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d={t.d} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" /></svg>
          </button>
        ))}
        {hasMarks && (
          <button type="button" className="tool tool--text" onClick={() => { setStrokes([]); setNotes([]); }}>
            Clear
          </button>
        )}
      </div>

      {host &&
        createPortal(
          <div className={`ov ov--${tool}`} onPointerDown={onDown} onClick={onClick} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
            <svg className="ov__svg" aria-hidden="true">
              {strokes.map((s, i) => (
                <path key={i} d={s.map(([x, y], k) => `${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")} />
              ))}
            </svg>
            {notes.map((n) => (
              <div
                key={n.id}
                className="note"
                style={{ left: n.x, top: n.y }}
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-label="Note"
                ref={(el) => {
                  if (el && focusId === n.id) { el.focus(); setFocusId(null); }
                }}
                onBlur={(e) => {
                  const text = e.currentTarget.textContent?.trim() ?? "";
                  setNotes((all) => (text ? all.map((x) => (x.id === n.id ? { ...x, text } : x)) : all.filter((x) => x.id !== n.id)));
                }}
              >
                {n.text}
              </div>
            ))}
          </div>,
          host
        )}
    </>
  );
}
