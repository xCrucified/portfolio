"use client";

import React, { useEffect, useRef } from "react";
import DraggableDiv from "./dragElement";
import { cn } from "@/lib/utils";

/** Matches the window-out / sheet-out duration in globals.css. */
const CLOSE_MS = 180;

interface Props {
  title: string;
  isLeft: boolean;
  /** Cascade position among the windows on the same side. */
  order: number;
  zIndex: number;
  closing: boolean;
  onClose: () => void;
  onClosed: () => void;
  onFocus: () => void;
  children: React.ReactNode;
}

/** Phone: bottom sheet. Tablet: centred dialog. Desktop: floating window that can be dragged. */
export const Window: React.FC<Props> = ({
  title, isLeft, order, zIndex, closing, onClose, onClosed, onFocus, children,
}) => {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panel.current?.focus({ preventScroll: true });
    return () => previous?.focus({ preventScroll: true });
  }, []);

  // A timer rather than animationend, which browsers may hold back while a tab is not painting.
  const closed = useRef(onClosed);
  useEffect(() => {
    closed.current = onClosed;
  });
  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(() => closed.current(), CLOSE_MS);
    return () => clearTimeout(timer);
  }, [closing]);

  return (
    <div
      data-closing={closing || undefined}
      className="window-layer fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-8 lg:pointer-events-none lg:absolute lg:block lg:p-0 short:p-2"
      style={{ zIndex: 50 + zIndex }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <DraggableDiv
        className={cn(
          "flex max-h-[85dvh] w-full md:max-w-2xl lg:pointer-events-auto lg:absolute lg:top-[var(--top)] lg:max-h-[calc(100%-var(--top))] lg:w-[clamp(24rem,36vw,38rem)]",
          isLeft ? "lg:left-0" : "lg:right-0",
        )}
        style={{ "--top": `${order * 36}px` } as React.CSSProperties}
      >
        <div
          ref={panel}
          role="dialog"
          aria-label={title}
          tabIndex={-1}
          onPointerDownCapture={onFocus}
          className="window-panel flex min-h-0 w-full outline-none"
        >
          {children}
        </div>
      </DraggableDiv>
    </div>
  );
};

export default Window;
