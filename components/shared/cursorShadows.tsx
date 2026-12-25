"use client";

import { useEffect, useRef } from "react";

/** Soft glow that follows the mouse. Writes to the DOM directly, so moving never re-renders React. */
export default function CursorShadow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        el.style.opacity = "1";
        el.style.transform = `translate3d(${e.clientX - 120}px, ${e.clientY - 120}px, 0)`;
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <div ref={ref} aria-hidden className="cursor-glow" />;
}
