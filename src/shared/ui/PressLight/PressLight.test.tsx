import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { rect } from "@/test/geometry";
import { mediaQuery } from "@/test/media";

import PressLight from "./PressLight";

// Adds markup to the page and gives back its first element
const add = (html: string): HTMLElement => {
  const holder = document.createElement("div");
  holder.innerHTML = html;
  document.body.append(holder);
  const first = holder.firstElementChild;
  if (!(first instanceof HTMLElement)) throw new Error("no element");
  return first;
};

// Adds a box to the page and gives it back
const addBox = (html: string): HTMLInputElement => {
  const box = add(html);
  if (!(box instanceof HTMLInputElement)) throw new Error("no box");
  return box;
};

describe("PressLight", () => {
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
    delete document.documentElement.dataset.live;
  });

  it("sends a ring of light from a pressed button and clears it when it ends", () => {
    render(<PressLight />);
    expect(document.documentElement).toHaveAttribute("data-live");
    const button = add(
      '<button type="button" style="color: rgb(229, 83, 47); background-color: rgb(40, 40, 40)">Delete</button>',
    );
    vi.spyOn(button, "getBoundingClientRect").mockReturnValue(rect(0, 0, 120, 40));
    button.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, clientX: 10, clientY: 10 }));
    const ring = document.body.querySelector<HTMLElement>("span > span");
    expect(ring).toBeInTheDocument();
    expect(ring?.parentElement?.style.color).toBe("rgb(229, 83, 47)");
    ring?.dispatchEvent(new Event("animationend"));
    expect(document.body.querySelector("span > span")).not.toBeInTheDocument();
  });

  it("rings in ink on a lime button and in a readable lime elsewhere", () => {
    const root = document.documentElement;
    root.style.setProperty("--color-accent-fill", "rgb(198, 243, 94)");
    root.style.setProperty("--color-accent-bright", "rgb(124, 179, 16)");
    render(<PressLight />);
    const lime = add('<button type="button" style="background-color: rgb(198, 243, 94)">Save</button>');
    const quiet = add('<button type="button" style="background-color: rgb(40, 40, 40)">Cancel</button>');
    for (const button of [lime, quiet]) {
      vi.spyOn(button, "getBoundingClientRect").mockReturnValue(rect(0, 0, 80, 36));
      button.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0 }));
    }
    const colours = [...document.body.querySelectorAll<HTMLElement>("span:has(> span)")].map(
      (frame) => frame.style.color,
    );
    expect(colours).toEqual(["rgb(11, 13, 5)", "rgb(124, 179, 16)"]);
    root.removeAttribute("style");
  });

  it("leaves large tiles, closed controls and other buttons of the mouse alone", () => {
    render(<PressLight />);
    const tile = add('<a href="/x">A tile</a>');
    vi.spyOn(tile, "getBoundingClientRect").mockReturnValue(rect(0, 0, 600, 300));
    tile.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0 }));
    const closed = add('<button type="button" disabled>No</button>');
    closed.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0 }));
    const plain = add('<button type="button">Plain</button>');
    plain.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 2 }));
    expect(document.body.querySelector("span > span")).not.toBeInTheDocument();
  });

  it("marks a flipped switch and a ticked box for a moment", () => {
    vi.useFakeTimers();
    render(<PressLight />);
    const box = addBox('<input type="checkbox" />');
    box.checked = true;
    box.dispatchEvent(new Event("change", { bubbles: true }));
    expect(box).toHaveAttribute("data-burst");
    const toggle = addBox('<input type="checkbox" role="switch" />');
    toggle.dispatchEvent(new Event("change", { bubbles: true }));
    expect(toggle.dataset.flip).toBe("off");
    vi.advanceTimersByTime(700);
    expect(box).not.toHaveAttribute("data-burst");
    expect(toggle).not.toHaveAttribute("data-flip");
    addBox('<input type="text" />').dispatchEvent(new Event("change", { bubbles: true }));
  });

  it("sends the row of a leaving form away as it is sent", () => {
    render(<PressLight />);
    const list = add('<ul><li><form data-leave=""></form></li></ul>');
    const form = list.querySelector("form");
    form?.dispatchEvent(new SubmitEvent("submit", { bubbles: true }));
    expect(list.querySelector("li")).toHaveAttribute("data-leaving");
    const loose = add('<form data-leave=""></form>');
    loose.dispatchEvent(new SubmitEvent("submit", { bubbles: true }));
  });

  it("only marks the app live for reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query) => mediaQuery(true, query));
    render(<PressLight />);
    const button = add('<button type="button">Go</button>');
    button.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0 }));
    expect(document.documentElement).toHaveAttribute("data-live");
    expect(document.body.querySelector("span > span")).not.toBeInTheDocument();
  });
});
