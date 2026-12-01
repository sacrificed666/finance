import { afterEach, describe, expect, it, vi } from "vitest";

import { mediaQuery } from "@/test/media";

import { themeSpread } from "./themeSpread";

// Makes the browser answer the reduced motion question
const stillness = (reduce: boolean) =>
  vi.spyOn(window, "matchMedia").mockImplementation((query) => mediaQuery(reduce, query));

// A view transition that applies its change at once and is ready straight away
const transitions = () => {
  const start = vi.fn<(change: () => void) => { ready: Promise<void> }>((change) => {
    change();
    return { ready: Promise.resolve() };
  });
  Object.defineProperty(document, "startViewTransition", { value: start, configurable: true });
  return start;
};

describe("themeSpread", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    Reflect.deleteProperty(document, "startViewTransition");
  });

  it("spreads the new theme as a circle from the focused control", async () => {
    stillness(false);
    const start = transitions();
    const animate = vi.fn<(keyframes: Keyframe[] | PropertyIndexedKeyframes) => void>();
    Object.defineProperty(document.documentElement, "animate", { value: animate, configurable: true });
    const button = document.createElement("button");
    document.body.append(button);
    button.focus();
    vi.spyOn(button, "getBoundingClientRect").mockReturnValue(
      DOMRect.fromRect({ x: 90, y: 40, width: 20, height: 20 }),
    );
    const change = vi.fn<() => void>();
    themeSpread(change);
    await Promise.resolve();
    expect(start).toHaveBeenCalledWith(change);
    expect(change).toHaveBeenCalledOnce();
    expect(JSON.stringify(animate.mock.calls[0]?.[0])).toContain("circle(0px at 100px 50px)");
    button.remove();
    Reflect.deleteProperty(document.documentElement, "animate");
  });

  it("changes it at once for reduced motion or without view transitions", () => {
    stillness(true);
    const start = transitions();
    const change = vi.fn<() => void>();
    themeSpread(change);
    Reflect.deleteProperty(document, "startViewTransition");
    vi.restoreAllMocks();
    stillness(false);
    themeSpread(change);
    expect(start).not.toHaveBeenCalled();
    expect(change).toHaveBeenCalledTimes(2);
  });
});
