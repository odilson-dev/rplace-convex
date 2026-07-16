"use client";

import { useEffect, useRef } from "react";

const COLS = 28;
const ROWS = 18;

/** Soft sky / teal / mint palette — friendly, not neon */
const PALETTE = [
  "#7dd3fc",
  "#38bdf8",
  "#67e8f9",
  "#5eead4",
  "#2dd4bf",
  "#6ee7b7",
  "#a7f3d0",
  "#bae6fd",
  "#e0f2fe",
  "#fef08a",
  "#94a3b8",
  "#ffffff",
];

function seededColor(seed: number): string {
  const i = Math.abs((seed * 2654435761) >>> 0) % PALETTE.length;
  return PALETTE[i]!;
}

function buildGrid(): string[] {
  const cells: string[] = [];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      // Sparse pattern so the mosaic feels intentional, not noisy
      const place = (x * 7 + y * 13) % 5 !== 0;
      cells.push(place ? seededColor(x * 31 + y * 17) : "transparent");
    }
  }
  return cells;
}

export function PixelHero() {
  const gridRef = useRef<HTMLDivElement>(null);
  const cellsRef = useRef(buildGrid());

  useEffect(() => {
    const root = gridRef.current;
    if (!root) return;

    const cells = root.querySelectorAll<HTMLElement>("[data-pixel]");
    let frame = 0;
    let raf = 0;

    const tick = () => {
      frame += 1;
      // Repaint a few random pixels each frame for gentle life
      if (frame % 8 === 0) {
        for (let n = 0; n < 3; n++) {
          const i = Math.floor(Math.random() * cells.length);
          const el = cells[i];
          if (!el) continue;
          const next = seededColor(Date.now() + i * frame);
          el.style.backgroundColor = next;
          el.style.opacity = next === "transparent" ? "0" : "0.92";
          cellsRef.current[i] = next;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      ref={gridRef}
      className="pixel-hero-grid absolute inset-0 overflow-hidden"
      aria-hidden
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridTemplateRows: `repeat(${ROWS}, 1fr)`,
        gap: "2px",
        padding: "2px",
      }}
    >
      {cellsRef.current.map((color, i) => (
        <span
          key={i}
          data-pixel
          className="pixel-hero-cell"
          style={{
            backgroundColor: color === "transparent" ? "transparent" : color,
            opacity: color === "transparent" ? 0 : 0.85,
          }}
        />
      ))}
    </div>
  );
}
