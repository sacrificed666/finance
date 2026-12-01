"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: number;
  format: (value: number) => string;
  durationMs?: number;
}

// Fast at first, settling at the end
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

// Whether the app was open before: the first page shows its figures at once
const opened = () =>
  typeof document !== "undefined" &&
  "entered" in document.documentElement.dataset &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A figure that counts up as its page opens and rolls to each new value
const CountUp = ({ value, format, durationMs = 720 }: CountUpProps) => {
  const [shown, setShown] = useState(() => (opened() ? 0 : value));
  const latest = useRef(shown);

  // Remembers the figure on screen, where the next roll starts
  useEffect(() => {
    latest.current = shown;
  });

  // Rolls the shown figure to the value, at once for reduced motion
  useEffect(() => {
    const from = latest.current;
    if (from === value) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let start: number | null = null;
    // One frame of the roll
    const step = (now: number) => {
      start ??= now;
      const progress = still ? 1 : Math.min(1, (now - start) / durationMs);
      setShown(from + (value - from) * easeOut(progress));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, durationMs]);

  return format(shown);
};

export default CountUp;
