"use client";

import { useEffect } from "react";

// What a button's sheen follows: the control under the pointer
const CONTROL = "button, a[href], summary, [role='button']";

// Tells the page where the pointer is, so the glass lights up under it
const PointerGlow = () => {
  // Follows a mouse only, and not for people who ask for less motion
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;
    let control: HTMLElement | null = null;
    // One write a frame; the control under the pointer learns where on it it is
    const paint = () => {
      frame = 0;
      root.style.setProperty("--pointer-x", `${String(x)}px`);
      root.style.setProperty("--pointer-y", `${String(y)}px`);
      if (!control) return;
      const box = control.getBoundingClientRect();
      control.style.setProperty("--lx", `${String(Math.round(x - box.left))}px`);
      control.style.setProperty("--ly", `${String(Math.round(y - box.top))}px`);
    };
    // Remembers where the pointer is and over what, and asks for one paint
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      control = event.target instanceof Element ? event.target.closest<HTMLElement>(CONTROL) : null;
      if (frame === 0) frame = requestAnimationFrame(paint);
    };
    // The light goes out when the pointer leaves the window
    const onLeave = () => {
      root.style.removeProperty("--pointer-x");
      root.style.removeProperty("--pointer-y");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
};

export default PointerGlow;
