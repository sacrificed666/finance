import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { rect } from "@/test/geometry";

import TouchTips from "./TouchTips";

// A press, a move or a lift of a finger or a mouse at a point
const finger = (target: EventTarget, type: string, x = 10, y = 10, pointerType = "touch") =>
  target.dispatchEvent(new PointerEvent(type, { bubbles: true, clientX: x, clientY: y, pointerType }));

// Adds an icon button with a name and gives it back
const iconButton = (label = "Hide amounts", words = "") => {
  const button = document.createElement("button");
  button.setAttribute("aria-label", label);
  button.innerHTML = `<svg></svg>${words}`;
  document.body.append(button);
  vi.spyOn(button, "getBoundingClientRect").mockReturnValue(rect(100, 300, 40, 40));
  return button;
};

describe("TouchTips", () => {
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("shows an icon's name over it for a held finger and keeps the press from clicking", () => {
    vi.useFakeTimers();
    const { unmount } = render(<TouchTips />);
    const button = iconButton();
    finger(button, "pointerdown");
    vi.advanceTimersByTime(500);
    const tip = document.body.querySelector("[aria-hidden='true']");
    expect(tip).toHaveTextContent("Hide amounts");
    finger(document, "pointerup");
    expect(document.body.querySelector("[aria-hidden='true']")).not.toBeInTheDocument();
    const clicked = vi.fn<() => void>();
    button.addEventListener("click", clicked);
    button.click();
    expect(clicked).not.toHaveBeenCalled();
    vi.advanceTimersByTime(700);
    unmount();
  });

  it("lets a moving finger scroll and ignores mice and buttons with words", () => {
    vi.useFakeTimers();
    render(<TouchTips />);
    const button = iconButton();
    finger(button, "pointerdown");
    vi.advanceTimersByTime(500);
    finger(document, "pointermove", 60, 60);
    expect(document.body.querySelector("[aria-hidden='true']")).not.toBeInTheDocument();
    finger(button, "pointerdown", 10, 10, "mouse");
    finger(iconButton("Add", "Add"), "pointerdown");
    finger(document.body, "pointerdown");
    vi.advanceTimersByTime(500);
    expect(document.body.querySelector("[aria-hidden='true']")).not.toBeInTheDocument();
    finger(document, "pointercancel");
  });
});
