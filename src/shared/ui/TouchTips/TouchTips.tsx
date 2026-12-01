"use client";

import { useEffect } from "react";

import styles from "./TouchTips.module.scss";

// How long a finger holds an icon before its name shows, and how far it may wander
const HOLD_MS = 450;
const SLOP = 10;

// The name of a button or link with an icon alone; null for one with words
const iconName = (element: HTMLElement) => {
  const name = element.getAttribute("aria-label") ?? element.getAttribute("title") ?? "";
  if (name.trim() === "" || !element.querySelector("svg")) return null;
  const words = [...element.childNodes].some(
    (node) =>
      (node.nodeType === Node.TEXT_NODE && (node.textContent ?? "").trim() !== "") ||
      (node instanceof HTMLElement && !node.classList.contains("visually-hidden") && node.innerText.trim() !== ""),
  );
  return words ? null : name.trim();
};

// Keeps from the page the click of the press that showed a tip
const swallow = (event: MouseEvent) => {
  event.preventDefault();
  event.stopPropagation();
};

// Shows a button's name over it for a held finger, as a mouse's tip does
const TouchTips = () => {
  useEffect(() => {
    let timer = 0;
    let tip: HTMLDivElement | null = null;
    let start = { x: 0, y: 0 };
    // Takes the tip away; the press that showed one does not count as a tap
    const hide = () => {
      clearTimeout(timer);
      if (!tip) return;
      tip.remove();
      tip = null;
      document.addEventListener("click", swallow, { capture: true, once: true });
      setTimeout(() => document.removeEventListener("click", swallow, { capture: true }), 600);
    };
    // Shows the tip just over the button, kept inside the window
    const show = (target: HTMLElement, name: string) => {
      tip = document.createElement("div");
      tip.className = styles.tip ?? "";
      tip.textContent = name;
      tip.setAttribute("aria-hidden", "true");
      document.body.append(tip);
      const box = target.getBoundingClientRect();
      const width = tip.offsetWidth;
      const left = Math.max(8, Math.min(box.left + box.width / 2 - width / 2, innerWidth - width - 8));
      const top = box.top - tip.offsetHeight - 8;
      tip.style.left = `${String(Math.round(left))}px`;
      tip.style.top = `${String(Math.round(top < 8 ? box.bottom + 8 : top))}px`;
    };
    // A finger resting on an icon button waits a moment, then shows its name
    const down = (event: PointerEvent) => {
      if (event.pointerType !== "touch" || !(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>("button, a");
      const name = target ? iconName(target) : null;
      if (!target || !name) return;
      start = { x: event.clientX, y: event.clientY };
      timer = window.setTimeout(() => show(target, name), HOLD_MS);
    };
    // A finger that moves is scrolling, not holding
    const move = (event: PointerEvent) => {
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > SLOP) {
        clearTimeout(timer);
        if (tip) {
          tip.remove();
          tip = null;
        }
      }
    };
    document.addEventListener("pointerdown", down, { passive: true });
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerup", hide);
    document.addEventListener("pointercancel", hide);
    return () => {
      clearTimeout(timer);
      tip?.remove();
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", hide);
      document.removeEventListener("pointercancel", hide);
    };
  }, []);
  return null;
};

export default TouchTips;
