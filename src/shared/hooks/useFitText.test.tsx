import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useFitText } from "./useFitText";

// A line of text that fits its box or does not, as measured
const Line = () => {
  const ref = useFitText<HTMLParagraphElement>();
  return <p ref={ref}>992,525,005 ₴</p>;
};

describe("useFitText", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("shrinks a line that overflows its box and leaves one that fits", () => {
    const watch = vi.fn<() => void>();
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe = watch;
        disconnect = vi.fn<() => void>();
      },
    );
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(200);
    const wide = vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(400);
    const sheet = document.createElement("style");
    sheet.textContent = "p { font-size: 40px; }";
    document.head.append(sheet);
    const { container, unmount } = render(<Line />);
    const line = container.querySelector("p");
    expect(watch).toHaveBeenCalled();
    expect(line?.style.fontSize).toBe("22px");
    wide.mockReturnValue(150);
    render(<Line />);
    expect(container.ownerDocument.querySelectorAll("p")[1]?.style.fontSize).toBe("");
    unmount();
    sheet.remove();
  });

  it("does nothing without a way to watch sizes", () => {
    vi.stubGlobal("ResizeObserver", null);
    const { container } = render(<Line />);
    expect(container.querySelector("p")?.style.fontSize).toBe("");
  });
});
