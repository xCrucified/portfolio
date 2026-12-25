"use client";

import { useEffect, useState } from "react";

const format = (now: Date) => {
  const day = now.toLocaleString("en-US", { weekday: "short" });
  const month = now.toLocaleString("en-US", { month: "short" });
  const time = now.toLocaleString("en-US", { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  return `${day}, ${month}, ${time}`;
};

export default function Clock() {
  // Empty on the server: the visitor's time zone is only known in the browser.
  const [label, setLabel] = useState("");

  useEffect(() => {
    const tick = () => setLabel(format(new Date()));
    tick();
    const timer = setInterval(tick, 10_000);
    return () => clearInterval(timer);
  }, []);

  return <time className="min-w-[8.5rem] text-lg font-light tabular-nums">{label}</time>;
}
