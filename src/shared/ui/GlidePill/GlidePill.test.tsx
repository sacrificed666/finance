import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { rect } from "@/test/geometry";

import GlidePill from "./GlidePill";

// A group of two links that lays itself out like a browser would
const Group = ({ current, as, name = "test" }: { current: number; as?: "span" | "li"; name?: string }) => (
  <nav data-testid="group">
    <GlidePill group={name} as={as} />
    {[0, 1].map((index) => (
      <a key={index} href={`#${String(index)}`} aria-current={current === index ? "page" : undefined}>
        {`Link ${String(index)}`}
      </a>
    ))}
  </nav>
);

// Gives every element a box: the group at the top left, each link a row of it
const layOut = () => {
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(200);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(100);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    const text = this.textContent;
    if (this.tagName === "A") return rect(0, text.endsWith("1") ? 50 : 0, 200, 40);
    return rect(0, 0, 200, 100);
  });
};

describe("GlidePill", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame"] });
    layOut();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("stands under the chosen item and glides when another is chosen", async () => {
    const { getByTestId, rerender } = render(<Group current={0} />);
    const group = getByTestId("group");
    const pill = group.querySelector<HTMLElement>("[aria-hidden]");
    expect(pill?.tagName).toBe("SPAN");
    expect(pill).toHaveAttribute("data-placed");
    expect(group).toHaveAttribute("data-glide");
    expect(pill?.style.getPropertyValue("--glide-top")).toBe("0px");
    rerender(<Group current={1} />);
    await act(async () => {
      await Promise.resolve();
    });
    expect(pill?.style.getPropertyValue("--glide-top")).toBe("50px");
    expect(pill?.style.getPropertyValue("--glide-bottom")).toBe("10px");
  });

  it("starts where the last page's capsule stood and leaves no mark once nothing is chosen", async () => {
    const animate = vi.fn<() => { cancel: () => void }>(() => ({ cancel: () => {} }));
    Object.defineProperty(HTMLElement.prototype, "animate", { value: animate, configurable: true });
    render(<Group current={0} />).unmount();
    animate.mockClear();
    const { getByTestId, rerender } = render(<Group current={1} as="li" />);
    const group = getByTestId("group");
    expect(group.querySelector("li")).toBeInTheDocument();
    expect(animate).toHaveBeenCalledTimes(2);
    rerender(<Group current={-1} as="li" />);
    await act(async () => {
      await Promise.resolve();
    });
    expect(group).not.toHaveAttribute("data-glide");
    Reflect.deleteProperty(HTMLElement.prototype, "animate");
  });

  it("waits for a hidden group to show before it places the capsule", () => {
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(0);
    const { getByTestId } = render(<Group current={0} name="hidden" />);
    const pill = getByTestId("group").querySelector<HTMLElement>("[aria-hidden]");
    expect(pill).not.toHaveAttribute("data-placed");
    act(() => {
      vi.advanceTimersByTime(130 * 16);
    });
    expect(pill).toHaveAttribute("data-placed");
  });
});
