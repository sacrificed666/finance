import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { rect } from "@/test/geometry";
import { mediaQuery } from "@/test/media";

import PointerGlow from "./PointerGlow";

// A mouse that may move, and the person's wish for less motion
const pointer = (fine: boolean, still = false) =>
  vi
    .spyOn(window, "matchMedia")
    .mockImplementation((query) => mediaQuery(query.includes("reduced-motion") ? still : fine, query));

describe("PointerGlow", () => {
  afterEach(() => {
    vi.useRealTimers();
    document.documentElement.removeAttribute("style");
  });

  it("tells the page and the control under a mouse where the pointer is, once a frame", () => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] });
    pointer(true);
    const button = document.createElement("button");
    document.body.append(button);
    vi.spyOn(button, "getBoundingClientRect").mockReturnValue(rect(10, 20, 100, 40));
    const { unmount } = render(<PointerGlow />);
    button.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: 40, clientY: 30 }));
    vi.advanceTimersByTime(20);
    const root = document.documentElement;
    expect(root.style.getPropertyValue("--pointer-x")).toBe("40px");
    expect(button.style.getPropertyValue("--lx")).toBe("30px");
    expect(button.style.getPropertyValue("--ly")).toBe("10px");
    root.dispatchEvent(new PointerEvent("pointerleave"));
    expect(root.style.getPropertyValue("--pointer-x")).toBe("");
    document.body.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: 1, clientY: 1 }));
    unmount();
    button.remove();
  });

  it("stays dark for touch and for reduced motion", () => {
    pointer(false);
    render(<PointerGlow />).unmount();
    vi.restoreAllMocks();
    pointer(true, true);
    render(<PointerGlow />);
    document.dispatchEvent(new PointerEvent("pointermove", { clientX: 5, clientY: 5 }));
    expect(document.documentElement.style.getPropertyValue("--pointer-x")).toBe("");
  });
});
