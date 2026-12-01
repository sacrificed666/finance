"use client";

import { useLayoutEffect, useRef, useState } from "react";

import { cx } from "@/shared/lib/cx";

import styles from "./GlidePill.module.scss";

// The four edges of a capsule inside its group
interface Place {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

// Where each group's capsule last stood, for the next page's group
const last = new Map<string, Place>();

// What counts as chosen: the open page, a pressed button or a ticked option
const CHOSEN = '[aria-current="page"], [aria-current="location"], [aria-pressed="true"], label:has(input:checked)';

// How far the leading edge may run ahead, in pixels, however long the way
const STRETCH = 2600;

// The trailing edge waits longer on a short way, so each glide stretches alike
const lagOf = (from: Place, to: Place) => {
  const way = Math.abs(to.top - from.top) + Math.abs(to.left - from.left);
  return Math.round(Math.min(60, Math.max(12, STRETCH / Math.max(1, way))));
};

// The same glide for a capsule entering a new page, played by the script
const GLIDE = { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };

// The edges ahead and behind on a glide forward, down or to the right
const AHEAD = ["right", "bottom"] as const;
const BEHIND = ["top", "left"] as const;

// How many frames a group waits for its page to show before it is placed at once
const SHOW_WAIT = 120;

// Whether the group is on the screen: a new page comes hidden until it is ready
const showing = (box: HTMLElement) =>
  box.clientWidth > 0 && (typeof box.checkVisibility !== "function" || box.checkVisibility());

interface GlidePillProps {
  // The group's name, kept across pages
  group: string;
  // The capsule's own look
  className?: string;
  // A list item when the group is a list, so the list holds only items
  as?: "span" | "li";
}

// Whether two places are the same to the pixel
const same = (a: Place, b: Place) =>
  Math.abs(a.top - b.top) < 0.5 &&
  Math.abs(a.left - b.left) < 0.5 &&
  Math.abs(a.right - b.right) < 0.5 &&
  Math.abs(a.bottom - b.bottom) < 0.5;

// A capsule under the chosen item that glides on, its leading edge first
const GlidePill = ({ group, className, as: Tag = "span" }: GlidePillProps) => {
  const pill = useRef<HTMLElement>(null);
  // Where the last page's group left its capsule, read once as this one is made
  const [from] = useState(() => last.get(group) ?? null);
  useLayoutEffect(() => {
    const element = pill.current;
    const box = element?.parentElement;
    if (!element || !box) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let at: Place | null = null;
    let frame = 0;
    let glides: Animation[] = [];
    // Where the chosen item stands inside the group, scrolled or not
    const measure = (): Place | null => {
      const chosen = box.querySelector<HTMLElement>(CHOSEN);
      if (!chosen) return null;
      const outer = box.getBoundingClientRect();
      const inner = chosen.getBoundingClientRect();
      const top = inner.top - outer.top - box.clientTop + box.scrollTop;
      const left = inner.left - outer.left - box.clientLeft + box.scrollLeft;
      return {
        top,
        left,
        bottom: box.clientHeight - top - inner.height,
        right: box.clientWidth - left - inner.width,
      };
    };
    // Sets the capsule at a place, gliding there or at once
    const apply = (place: Place, glide: boolean, forward: boolean) => {
      const lag = glide && at ? `${String(lagOf(at, place))}ms` : "0s";
      element.style.transition = glide ? "" : "none";
      element.style.setProperty("--glide-start", forward ? lag : "0s");
      element.style.setProperty("--glide-end", forward ? "0s" : lag);
      element.style.setProperty("--glide-top", `${String(place.top)}px`);
      element.style.setProperty("--glide-right", `${String(place.right)}px`);
      element.style.setProperty("--glide-bottom", `${String(place.bottom)}px`);
      element.style.setProperty("--glide-left", `${String(place.left)}px`);
      if (!glide) {
        element.getBoundingClientRect();
        element.style.transition = "";
      }
      element.dataset.placed = "";
      box.dataset.glide = "";
      at = place;
      last.set(group, place);
    };
    // First placing, once the group shows: it starts where the last page's ended
    let waited = 0;
    // Waits a frame at a time for the group to show, then places the capsule
    const enter = () => {
      if (!showing(box) && waited < SHOW_WAIT) {
        waited += 1;
        frame = requestAnimationFrame(enter);
        return;
      }
      const next = measure();
      if (!next) return;
      if (!from || same(from, next) || still) {
        apply(next, false, true);
        return;
      }
      // Set at its place, it glides there from the last page's, edge by edge
      apply(next, false, true);
      const forward = next.top + next.left > from.top + from.left;
      // A pair of frames for some edges: where they were and where they go
      const edges = (keys: readonly (keyof Place)[]) => [
        Object.fromEntries(keys.map((key) => [key, `${String(from[key])}px`])),
        Object.fromEntries(keys.map((key) => [key, `${String(next[key])}px`])),
      ];
      glides = [
        element.animate(edges(forward ? AHEAD : BEHIND), GLIDE),
        element.animate(edges(forward ? BEHIND : AHEAD), { ...GLIDE, delay: lagOf(from, next), fill: "backwards" }),
      ];
    };
    // Follows the chosen item once placed: glides on a change, jumps on a resize
    const update = (glide: boolean) => {
      if (!at) return;
      const next = measure();
      if (!next) {
        delete element.dataset.placed;
        delete box.dataset.glide;
        return;
      }
      if (same(at, next)) return;
      apply(next, glide && !still, next.top + next.left > at.top + at.left);
    };
    enter();
    const watch = new MutationObserver(() => update(true));
    watch.observe(box, { subtree: true, attributes: true, attributeFilter: ["aria-current", "aria-pressed", "class"] });
    // A ticked option glides the capsule as a link does
    const onChange = () => update(true);
    box.addEventListener("change", onChange);
    // A resize or a late font moves the capsule at once, where the browser tells
    const sizes = typeof ResizeObserver === "function" ? new ResizeObserver(() => update(false)) : null;
    sizes?.observe(box);
    if ("fonts" in document) void document.fonts.ready.then(() => update(false));
    return () => {
      cancelAnimationFrame(frame);
      for (const glide of glides) glide.cancel();
      watch.disconnect();
      sizes?.disconnect();
      box.removeEventListener("change", onChange);
      delete box.dataset.glide;
    };
  }, [group, from]);
  return (
    <Tag
      ref={(element: HTMLElement | null) => {
        pill.current = element;
      }}
      className={cx(styles.pill, className)}
      aria-hidden="true"
    />
  );
};

export default GlidePill;
