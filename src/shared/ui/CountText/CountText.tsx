"use client";

import { useLayoutEffect, useRef } from "react";

// The numbers in a figure, with their decimals after a comma or a point
const NUMBER = /\d+(?:[.,]\d+)?/g;

// A clock's time counts nowhere, as no one reads 14:30 rising from nought
const CLOCK = /\d:\d/;

// How long a figure takes to arrive at its value
const DURATION = 720;

// How many frames a figure waits for its page to show before it gives up counting
const SHOW_WAIT = 90;

// Reads a number written with a comma or a point
const read = (text: string) => Number(text.replace(",", "."));

// Writes a number as the target wrote it: as many decimals, the same mark
const write = (value: number, like: string) => {
  const [, decimals = ""] = like.split(/[.,]/);
  const text = value.toFixed(decimals.length);
  return like.includes(",") ? text.replace(".", ",") : text;
};

// A written figure's numbers count up as its page opens, and from the old value
const CountText = ({ value }: { value: string }) => {
  const span = useRef<HTMLSpanElement>(null);
  // The value last shown in full, kept only once a count has arrived
  const shown = useRef<string | null>(null);
  useLayoutEffect(() => {
    const element = span.current;
    const node = element?.firstChild;
    const from = shown.current;
    // Keeps the value as shown, so the next change counts on from it
    const settle = () => {
      shown.current = value;
    };
    if (!element || !(node instanceof Text) || from === value || CLOCK.test(value)) return settle();
    // At rest the figure reads its new value, never the one before it
    node.nodeValue = value;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return settle();
    // The first page the browser draws shows its figures already: no count there
    if (from === null && !("entered" in document.documentElement.dataset)) return settle();
    if ((value.match(NUMBER) ?? []).length === 0) return settle();
    const starts = (from?.match(NUMBER) ?? []).map(read);
    let frame = 0;
    let begin = 0;
    // Draws the figure at a share of the way, eased to land softly
    const draw = (share: number) => {
      let index = 0;
      node.nodeValue = value.replaceAll(NUMBER, (target) => {
        const start = starts[index] ?? 0;
        index += 1;
        return write(start + (read(target) - start) * share, target);
      });
    };
    // One step a frame until the figure has arrived
    const step = (now: number) => {
      const time = Math.min(1, Math.max(0, (now - begin) / DURATION));
      draw(1 - (1 - time) ** 3);
      if (time < 1) frame = requestAnimationFrame(step);
      else settle();
    };
    let waited = 0;
    // Counts once the figure shows, never one out of view; a new page comes hidden
    const start = () => {
      const visible = typeof element.checkVisibility !== "function" || element.checkVisibility();
      const box = element.getBoundingClientRect();
      if ((!visible || box.width === 0) && waited < SHOW_WAIT) {
        waited += 1;
        frame = requestAnimationFrame(start);
        return;
      }
      if (from === null && (box.width === 0 || box.bottom <= 0 || box.top >= innerHeight)) {
        settle();
        return;
      }
      begin = performance.now();
      draw(0);
      frame = requestAnimationFrame(step);
    };
    start();
    return () => {
      cancelAnimationFrame(frame);
      node.nodeValue = value;
    };
  }, [value]);
  return <span ref={span}>{value}</span>;
};

export default CountText;
