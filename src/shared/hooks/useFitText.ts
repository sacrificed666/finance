"use client";

import { useLayoutEffect, useRef } from "react";

// The smallest share of its own size a figure may shrink to
const SMALLEST = 0.55;

// Shrinks one line of text just enough to fit, as its box or words change
export const useFitText = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver !== "function") return;
    // Takes the size the styles give, then scales it down to the room if it overflows
    const fit = () => {
      element.style.fontSize = "";
      const room = element.clientWidth;
      const need = element.scrollWidth;
      if (room <= 0 || need <= room + 1) return;
      const size = Number.parseFloat(getComputedStyle(element).fontSize);
      element.style.fontSize = `${String(size * Math.max(SMALLEST, room / need))}px`;
    };
    const sizes = new ResizeObserver(fit);
    sizes.observe(element);
    const words = new MutationObserver(fit);
    words.observe(element, { subtree: true, characterData: true, childList: true });
    fit();
    return () => {
      sizes.disconnect();
      words.disconnect();
    };
  }, []);
  return ref;
};
