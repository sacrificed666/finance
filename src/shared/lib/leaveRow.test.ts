import { afterEach, describe, expect, it, vi } from "vitest";

import { rect } from "@/test/geometry";

import { bringBack, leaveRow, RETURN_MS, rowOf } from "./leaveRow";

describe("leaveRow", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("finds a form's row, sends it away by its height and brings it back if it stays", () => {
    vi.useFakeTimers();
    const list = document.createElement("ul");
    list.innerHTML = "<li><form></form></li>";
    const row = list.querySelector("li");
    const form = list.querySelector("form");
    if (!row || !form) throw new Error("no row");
    expect(rowOf(form)).toBe(row);
    vi.spyOn(row, "getBoundingClientRect").mockReturnValue(rect(0, 0, 100, 48));
    leaveRow(row);
    expect(row).toHaveAttribute("data-leaving");
    expect(row.style.getPropertyValue("--leave-h")).toBe("48px");
    bringBack(row);
    vi.advanceTimersByTime(RETURN_MS);
    expect(row).not.toHaveAttribute("data-leaving");
  });
});
