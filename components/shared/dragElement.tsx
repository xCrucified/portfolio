"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface Props {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const NOT_DRAGGABLE = "input, textarea, button, a, [data-drag='false']";
/** How much of the element has to stay on screen, in px. */
const KEEP_VISIBLE = 80;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/** Draggable on desktop (lg and up) only; on touch layouts it is a plain wrapper so scrolling works. */
function DraggableDiv({ children, className, style }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const position = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.button !== 0 || e.pointerType === "touch") return;
    if ((e.target as HTMLElement).closest(NOT_DRAGGABLE)) return;
    if (!window.matchMedia("(min-width: 64rem)").matches) return;

    const rect = el.getBoundingClientRect();
    const from = { x: e.clientX, y: e.clientY };
    const origin = { ...position.current };
    el.dataset.dragging = "true";

    const move = (ev: PointerEvent) => {
      const dx = clamp(ev.clientX - from.x, KEEP_VISIBLE - rect.right, window.innerWidth - KEEP_VISIBLE - rect.left);
      const dy = clamp(ev.clientY - from.y, -rect.top, window.innerHeight - KEEP_VISIBLE - rect.top);
      position.current = { x: origin.x + dx, y: origin.y + dy };
      el.style.setProperty("--drag-x", `${position.current.x}px`);
      el.style.setProperty("--drag-y", `${position.current.y}px`);
    };
    const stop = () => {
      delete el.dataset.dragging;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  };

  return (
    <div ref={ref} className={cn("draggable", className)} style={style} onPointerDown={handlePointerDown}>
      {children}
    </div>
  );
}

export default DraggableDiv;
