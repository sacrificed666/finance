"use client";

import { useEffect } from "react";

import { bringBack, leaveRow, rowOf } from "@/shared/lib/leaveRow";

import styles from "./PressLight.module.scss";

// What a press lights: a button or a link drawn as one
const PRESSABLE = "button, a[href], summary, [role='button']";

// Larger than this, a pressed thing is a tile or a card, which keeps still
const LARGEST = { width: 480, height: 120 };

// Whether a control is drawn as a button: a fill or an edge of its own
const drawn = (style: CSSStyleDeclaration) =>
  style.backgroundColor !== "rgba(0, 0, 0, 0)" || style.boxShadow !== "none";

// A colour token as the browser writes a computed colour
const computed = (token: string) => {
  const probe = document.createElement("span");
  probe.style.color = token;
  document.body.append(probe);
  const colour = getComputedStyle(probe).color;
  probe.remove();
  return colour;
};

// The ring's colour: red for a red step, ink on lime, else a readable lime
const toneOf = (style: CSSStyleDeclaration, root: CSSStyleDeclaration) => {
  const [red = 0, green = 0, blue = 0] = (style.color.match(/\d+/g) ?? []).map(Number);
  if (red > green + 60 && red > blue + 40) return style.color;
  const fill = computed(root.getPropertyValue("--color-accent-fill").trim());
  if (style.backgroundColor === fill) return "rgb(11 13 5)";
  return computed(root.getPropertyValue("--color-accent-bright").trim());
};

// A press sends a ring of light from the finger; a switch or a box answers too
const PressLight = () => {
  useEffect(() => {
    // The app now runs: what opens from here on may move as it comes
    document.documentElement.dataset.live = "";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Lights the pressed control from the point of the press, in a layer above it
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0 || !(event.target instanceof Element)) return;
      const control = event.target.closest<HTMLElement>(PRESSABLE);
      if (!control || control.matches(":disabled, [aria-disabled='true']")) return;
      const box = control.getBoundingClientRect();
      if (box.width > LARGEST.width || box.height > LARGEST.height) return;
      const style = getComputedStyle(control);
      if (!drawn(style)) return;
      const frame = document.createElement("span");
      frame.className = styles.frame ?? "";
      frame.style.cssText = `left:${String(box.left)}px;top:${String(box.top)}px;width:${String(box.width)}px;height:${String(box.height)}px;border-radius:${style.borderRadius};color:${toneOf(style, getComputedStyle(document.documentElement))}`;
      const ring = document.createElement("span");
      ring.className = styles.ring ?? "";
      ring.style.left = `${String(event.clientX - box.left)}px`;
      ring.style.top = `${String(event.clientY - box.top)}px`;
      frame.append(ring);
      document.body.append(frame);
      ring.addEventListener("animationend", () => frame.remove(), { once: true });
    };
    // A switch flipped or a box ticked by hand is marked for a moment for its motion
    const onChange = (event: Event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || input.type !== "checkbox") return;
      const mark = input.getAttribute("role") === "switch" || input.className.includes("switch") ? "flip" : "burst";
      if (mark === "flip") input.dataset.flip = input.checked ? "on" : "off";
      else if (input.checked) input.dataset.burst = "";
      window.setTimeout(() => {
        delete input.dataset.flip;
        delete input.dataset.burst;
      }, 600);
    };
    // A form marked to take its row away sends the row off as it is sent
    const onSubmit = (event: SubmitEvent) => {
      const form = event.target;
      if (event.defaultPrevented || !(form instanceof HTMLFormElement) || !form.hasAttribute("data-leave")) return;
      const row = rowOf(form);
      if (!row) return;
      leaveRow(row);
      bringBack(row);
    };
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("change", onChange);
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("change", onChange);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);
  return null;
};

export default PressLight;
