import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/test/render";

import MonthSwitcher from "./MonthSwitcher";

describe("MonthSwitcher", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date("2026-10-17T12:00:00"), toFake: ["Date"] });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("names the month in a capsule and steps to the neighbours", async () => {
    const onChange = vi.fn<(month: string) => void>();
    const { user } = renderWithI18n(<MonthSwitcher month="2026-10" onChange={onChange} />);
    expect(screen.getByRole("navigation", { name: "Months" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "October 2026" })).toHaveAttribute("title", "Pick a month");
    expect(screen.queryByRole("button", { name: "This month" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Previous month" }));
    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(onChange.mock.calls).toEqual([["2026-09"], ["2026-11"]]);
  });

  it("lists a year back and the planned months ahead with their figures", async () => {
    const onChange = vi.fn<(month: string) => void>();
    const { user } = renderWithI18n(
      <MonthSwitcher month="2026-10" onChange={onChange} detail={(month) => `${month.slice(5)} spent`} />,
    );
    const months = screen
      .getAllByRole("button", { hidden: true })
      .filter((button) => button.hasAttribute("data-menu-item"));
    expect(months).toHaveLength(23);
    expect(months[0]).toHaveTextContent("September 2027");
    expect(months[0]).toHaveTextContent("planned");
    const chosen = months.find((button) => button.getAttribute("aria-current") === "true");
    expect(chosen).toHaveTextContent("October 2026this month10 spent");
    await user.click(screen.getByRole("button", { name: /March 2026/u, hidden: true }));
    expect(onChange).toHaveBeenCalledWith("2026-03");
  });

  it("returns to this month and stops where plans end", async () => {
    const onChange = vi.fn<(month: string) => void>();
    const { user } = renderWithI18n(<MonthSwitcher month="2027-09" onChange={onChange} />);
    expect(screen.getByRole("button", { name: "Next month" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "This month" }));
    expect(onChange).toHaveBeenCalledWith("2026-10");
  });
});
